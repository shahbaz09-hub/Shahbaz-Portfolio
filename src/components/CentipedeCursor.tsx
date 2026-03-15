import React, { useEffect, useMemo, useRef, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, SoftShadows } from '@react-three/drei';
import * as THREE from 'three';

// ─── Configuration ───────────────────────────────────────────────────────────
const SEGMENT_COUNT = 28;
const SEGMENT_SPACING = 0.32;
const HEAD_LERP = 0.1;
const BODY_FOLLOW = 0.55;
const LEG_PAIRS = 20; // first 20 segments get legs
const ANTENNA_SEGMENTS = 6;
const PARTICLE_COUNT = 40;

// Color palette — teal head fading to deep ocean blue tail
const HEAD_COLOR = new THREE.Color('#2dd4bf');
const TAIL_COLOR = new THREE.Color('#1e3a5f');
const EYE_COLOR = new THREE.Color('#ff3333');
const ANTENNA_COLOR = new THREE.Color('#5eead4');
const LEG_COLOR = new THREE.Color('#0d9488');

type PointerState = { x: number; y: number };

// ─── Shared Geometries & Materials (created once) ────────────────────────────

function useSharedResources() {
  return useMemo(() => {
    // Body segments — capsule geometry
    const segmentGeo = new THREE.CapsuleGeometry(1, 0.6, 8, 16);
    // Leg geometry — thin cylinder
    const legGeo = new THREE.CylinderGeometry(0.025, 0.015, 0.35, 6);
    // Eye geometry
    const eyeGeo = new THREE.SphereGeometry(0.08, 12, 12);
    // Antenna bead
    const antennaGeo = new THREE.SphereGeometry(0.04, 8, 8);
    // Particle
    const particleGeo = new THREE.SphereGeometry(0.035, 6, 6);
    // Head geometry
    const headGeo = new THREE.IcosahedronGeometry(1, 2);

    // Materials per segment are created inline for gradient, but we cache a few
    const eyeMat = new THREE.MeshStandardMaterial({
      color: EYE_COLOR,
      emissive: EYE_COLOR,
      emissiveIntensity: 2.5,
      metalness: 0.1,
      roughness: 0.2,
    });

    const antennaMat = new THREE.MeshStandardMaterial({
      color: ANTENNA_COLOR,
      emissive: ANTENNA_COLOR,
      emissiveIntensity: 0.8,
      metalness: 0.2,
      roughness: 0.4,
    });

    const legMat = new THREE.MeshStandardMaterial({
      color: LEG_COLOR,
      metalness: 0.2,
      roughness: 0.5,
    });

    const particleMat = new THREE.MeshStandardMaterial({
      color: '#5eead4',
      emissive: '#5eead4',
      emissiveIntensity: 1.5,
      transparent: true,
      opacity: 0.6,
    });

    return { segmentGeo, legGeo, eyeGeo, antennaGeo, particleGeo, headGeo, eyeMat, antennaMat, legMat, particleMat };
  }, []);
}

// ─── Segment Materials (gradient along body) ─────────────────────────────────

function useSegmentMaterials() {
  return useMemo(() => {
    const headMat = new THREE.MeshStandardMaterial({
      color: HEAD_COLOR.clone(),
      metalness: 0.4,
      roughness: 0.25,
      emissive: new THREE.Color('#0f3d3d'),
      emissiveIntensity: 0.9,
    });

    const bodyMats: THREE.MeshStandardMaterial[] = [];
    for (let i = 0; i < SEGMENT_COUNT; i++) {
      const t = i / (SEGMENT_COUNT - 1);
      const col = HEAD_COLOR.clone().lerp(TAIL_COLOR, t);
      bodyMats.push(
        new THREE.MeshStandardMaterial({
          color: col,
          metalness: 0.3 + t * 0.15,
          roughness: 0.28 + t * 0.15,
          emissive: col.clone().multiplyScalar(0.15),
          emissiveIntensity: 0.7 - t * 0.3,
        })
      );
    }
    return { headMat, bodyMats };
  }, []);
}

// ─── Segment scale along body (taper) ────────────────────────────────────────

function segmentScale(index: number): number {
  const t = index / (SEGMENT_COUNT - 1);
  // Head has scale ~0.45, tail tapers to ~0.14
  return 0.28 - t * 0.12;
}

// ─── CentipedeScene ──────────────────────────────────────────────────────────

interface CentipedeSceneProps {
  pointerRef: React.MutableRefObject<PointerState>;
}

const CentipedeScene: React.FC<CentipedeSceneProps> = ({ pointerRef }) => {
  const { viewport } = useThree();
  const res = useSharedResources();
  const mats = useSegmentMaterials();

  // Refs
  const groupRef = useRef<THREE.Group | null>(null);
  const headRef = useRef<THREE.Mesh | null>(null);
  const segmentRefs = useRef<THREE.Mesh[]>([]);
  const leftLegRefs = useRef<THREE.Mesh[]>([]);
  const rightLegRefs = useRef<THREE.Mesh[]>([]);
  const leftAntennaRefs = useRef<THREE.Mesh[]>([]);
  const rightAntennaRefs = useRef<THREE.Mesh[]>([]);
  const leftEyeRef = useRef<THREE.Mesh | null>(null);
  const rightEyeRef = useRef<THREE.Mesh | null>(null);
  const particleRefs = useRef<THREE.Mesh[]>([]);
  const headLightRef = useRef<THREE.PointLight | null>(null);

  // State
  const headPos = useRef(new THREE.Vector3(0, 0, 0));
  const prevHeadPos = useRef(new THREE.Vector3(0, 0, 0));
  const velocity = useRef(0);
  const segPositions = useRef<THREE.Vector3[]>(
    Array.from({ length: SEGMENT_COUNT }, (_, i) => new THREE.Vector3(0, -i * SEGMENT_SPACING, 0))
  );
  const scrollTilt = useRef(0);
  const scrollPulse = useRef(0);
  const particles = useRef<{ pos: THREE.Vector3; life: number; vel: THREE.Vector3 }[]>(
    Array.from({ length: PARTICLE_COUNT }, () => ({
      pos: new THREE.Vector3(0, 0, 0),
      life: 0,
      vel: new THREE.Vector3(
        (Math.random() - 0.5) * 0.02,
        (Math.random() - 0.5) * 0.02,
        (Math.random() - 0.5) * 0.02
      ),
    }))
  );
  const particleIdx = useRef(0);

  const tmp = useMemo(() => new THREE.Vector3(), []);
  const tmp2 = useMemo(() => new THREE.Vector3(), []);

  // ── Scroll handler ──
  useEffect(() => {
    let lastScroll = window.scrollY;
    const handleScroll = () => {
      const maxTilt = 0.4;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight || 1;
      const progress = window.scrollY / scrollHeight;
      scrollTilt.current = (progress - 0.5) * 2 * maxTilt;
      // Pulse on scroll delta
      const delta = Math.abs(window.scrollY - lastScroll);
      scrollPulse.current = Math.min(scrollPulse.current + delta * 0.005, 1.0);
      lastScroll = window.scrollY;
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ── Main animation loop ──
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    // --- Head follows mouse ---
    const targetX = pointerRef.current.x * (viewport.width * 0.48);
    const targetY = pointerRef.current.y * (viewport.height * 0.38);
    tmp.set(targetX, targetY, 0);
    headPos.current.lerp(tmp, HEAD_LERP);

    // Velocity
    tmp2.subVectors(headPos.current, prevHeadPos.current);
    velocity.current = THREE.MathUtils.lerp(velocity.current, tmp2.length() * 60, 0.15);
    prevHeadPos.current.copy(headPos.current);

    const speedFactor = Math.min(velocity.current * 3, 3);
    const waveSpeed = 2.5 + speedFactor * 1.5;
    const waveAmp = 0.12 + speedFactor * 0.04;
    const legSpeed = 4 + speedFactor * 4;

    // Decay scroll pulse
    scrollPulse.current *= 0.96;

    // --- Body segments chain-follow ---
    const positions = segPositions.current;
    for (let i = 0; i < positions.length; i++) {
      const current = positions[i];
      const leader = i === 0 ? headPos.current : positions[i - 1];

      tmp.subVectors(leader, current);
      const dist = tmp.length();
      if (dist > SEGMENT_SPACING) {
        tmp.normalize().multiplyScalar((dist - SEGMENT_SPACING) * BODY_FOLLOW);
        current.add(tmp);
      }

      // Multi-axis wave
      const segT = i / (SEGMENT_COUNT - 1);
      const lateralWave = Math.sin(t * waveSpeed + i * 0.55) * waveAmp * (1 + scrollPulse.current * 0.5);
      const verticalBob = Math.cos(t * (waveSpeed * 0.7) + i * 0.4) * 0.04;
      current.z = lateralWave;
      current.y += verticalBob * 0.3;

      // Idle breathing
      const breathe = Math.sin(t * 1.2) * 0.008;
      current.y += breathe;
    }

    // --- Update head mesh ---
    if (headRef.current) {
      headRef.current.position.copy(headPos.current);
      // Face movement direction
      const dx = headPos.current.x - (positions[0]?.x ?? 0);
      const dy = headPos.current.y - (positions[0]?.y ?? 0);
      const angle = Math.atan2(dy, dx);
      headRef.current.rotation.z = THREE.MathUtils.lerp(
        headRef.current.rotation.z,
        angle - Math.PI / 2,
        0.1
      );
      headRef.current.rotation.y = Math.sin(t * 2) * 0.15 + scrollTilt.current * 0.3;
      // Idle head bob
      headRef.current.position.y += Math.sin(t * 1.8) * 0.015;
    }

    // --- Eyes follow head ---
    if (leftEyeRef.current && headRef.current) {
      leftEyeRef.current.position.set(
        headPos.current.x - 0.15,
        headPos.current.y + 0.18,
        headPos.current.z + 0.35
      );
      // Pulsing glow
      const eyePulse = 2.0 + Math.sin(t * 3) * 0.8;
      (leftEyeRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = eyePulse;
    }
    if (rightEyeRef.current && headRef.current) {
      rightEyeRef.current.position.set(
        headPos.current.x + 0.15,
        headPos.current.y + 0.18,
        headPos.current.z + 0.35
      );
      const eyePulse = 2.0 + Math.sin(t * 3 + 0.5) * 0.8;
      (rightEyeRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = eyePulse;
    }

    // --- Antennae ---
    for (let a = 0; a < ANTENNA_SEGMENTS; a++) {
      const leftAnt = leftAntennaRefs.current[a];
      const rightAnt = rightAntennaRefs.current[a];
      if (!leftAnt || !rightAnt) continue;
      const frac = (a + 1) / ANTENNA_SEGMENTS;
      const spread = 0.15 + frac * 0.35;
      const forward = 0.2 + frac * 0.5;
      const antWave = Math.sin(t * 4 + a * 0.8) * 0.06 * frac;
      const antWaveY = Math.cos(t * 3.5 + a * 0.6) * 0.04 * frac;

      leftAnt.position.set(
        headPos.current.x - spread + antWave,
        headPos.current.y + forward + antWaveY,
        headPos.current.z + 0.2
      );
      rightAnt.position.set(
        headPos.current.x + spread - antWave,
        headPos.current.y + forward - antWaveY,
        headPos.current.z + 0.2
      );
    }

    // --- Segment meshes ---
    segmentRefs.current.forEach((mesh, i) => {
      const pos = positions[i];
      if (!mesh || !pos) return;
      mesh.position.copy(pos);

      // Face next segment
      const next = i > 0 ? positions[i - 1] : headPos.current;
      const dx = next.x - pos.x;
      const dy = next.y - pos.y;
      mesh.rotation.z = Math.atan2(dy, dx) - Math.PI / 2;
      mesh.rotation.x = Math.sin(t * waveSpeed + i * 0.5) * 0.12;

      // Scale tapering
      const s = segmentScale(i);
      // Scroll contraction
      const contraction = 1.0 - scrollPulse.current * 0.15;
      mesh.scale.setScalar(s * contraction);
    });

    // --- Legs ---
    for (let i = 0; i < LEG_PAIRS; i++) {
      const left = leftLegRefs.current[i];
      const right = rightLegRefs.current[i];
      const pos = positions[i];
      if (!left || !right || !pos) continue;

      const legAngle = Math.sin(t * legSpeed + i * 0.7) * 0.5;
      const s = segmentScale(i);
      const extend = s * 1.8;

      // Left leg
      left.position.set(pos.x - extend * 0.7, pos.y, pos.z + 0.05);
      left.rotation.z = 0.8 + legAngle;
      left.scale.setScalar(s * 2.5);

      // Right leg
      right.position.set(pos.x + extend * 0.7, pos.y, pos.z + 0.05);
      right.rotation.z = -0.8 - legAngle;
      right.scale.setScalar(s * 2.5);
    }

    // --- Particle trail ---
    const tailPos = positions[positions.length - 1];
    if (tailPos && velocity.current > 0.3) {
      // Spawn particles from tail
      const p = particles.current[particleIdx.current % PARTICLE_COUNT];
      p.pos.copy(tailPos);
      p.pos.x += (Math.random() - 0.5) * 0.1;
      p.pos.y += (Math.random() - 0.5) * 0.1;
      p.pos.z += (Math.random() - 0.5) * 0.05;
      p.life = 1.0;
      p.vel.set(
        (Math.random() - 0.5) * 0.015,
        (Math.random() - 0.5) * 0.015,
        (Math.random() - 0.5) * 0.01
      );
      particleIdx.current++;
    }

    particles.current.forEach((p, i) => {
      if (p.life <= 0) {
        if (particleRefs.current[i]) particleRefs.current[i].visible = false;
        return;
      }
      p.life -= 0.018;
      p.pos.add(p.vel);
      const mesh = particleRefs.current[i];
      if (mesh) {
        mesh.visible = true;
        mesh.position.copy(p.pos);
        mesh.scale.setScalar(p.life * 0.8);
        (mesh.material as THREE.MeshStandardMaterial).opacity = p.life * 0.5;
      }
    });

    // --- Head light ---
    if (headLightRef.current) {
      headLightRef.current.position.copy(headPos.current);
      headLightRef.current.position.z += 0.5;
      headLightRef.current.intensity = 1.2 + Math.sin(t * 2) * 0.4 + velocity.current * 0.3;
    }

    // --- Group tilt ---
    if (groupRef.current) {
      groupRef.current.rotation.z = scrollTilt.current * 0.5 + Math.sin(t * 0.4) * 0.04;
      groupRef.current.rotation.x = Math.cos(t * 0.3) * 0.05 - scrollPulse.current * 0.1;
    }
  });

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[5, 8, 12]}
        intensity={1.4}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={0.1}
        shadow-camera-far={50}
      />
      <directionalLight position={[-3, -4, 5]} intensity={0.3} color="#38bdf8" />
      <SoftShadows size={15} samples={12} focus={0.8} />

      {/* Bioluminescent head glow */}
      <pointLight
        ref={headLightRef}
        color="#5eead4"
        intensity={1.5}
        distance={6}
        decay={2}
      />

      <group ref={groupRef}>
        {/* ── Head ── */}
        <mesh ref={headRef} castShadow receiveShadow material={mats.headMat}>
          <icosahedronGeometry args={[0.38, 2]} />
        </mesh>

        {/* ── Eyes ── */}
        <mesh ref={leftEyeRef} material={res.eyeMat}>
          <sphereGeometry args={[0.07, 12, 12]} />
        </mesh>
        <mesh ref={rightEyeRef} material={res.eyeMat}>
          <sphereGeometry args={[0.07, 12, 12]} />
        </mesh>

        {/* ── Antennae ── */}
        {Array.from({ length: ANTENNA_SEGMENTS }).map((_, i) => (
          <React.Fragment key={`ant-${i}`}>
            <mesh
              ref={(ref) => { if (ref) leftAntennaRefs.current[i] = ref; }}
              material={res.antennaMat}
            >
              <sphereGeometry args={[0.035 - i * 0.003, 8, 8]} />
            </mesh>
            <mesh
              ref={(ref) => { if (ref) rightAntennaRefs.current[i] = ref; }}
              material={res.antennaMat}
            >
              <sphereGeometry args={[0.035 - i * 0.003, 8, 8]} />
            </mesh>
          </React.Fragment>
        ))}

        {/* ── Body Segments ── */}
        {Array.from({ length: SEGMENT_COUNT }).map((_, i) => (
          <mesh
            key={`seg-${i}`}
            ref={(ref) => { if (ref) segmentRefs.current[i] = ref; }}
            castShadow
            receiveShadow
            material={mats.bodyMats[i]}
          >
            <capsuleGeometry args={[1, 0.6, 6, 12]} />
          </mesh>
        ))}

        {/* ── Legs ── */}
        {Array.from({ length: LEG_PAIRS }).map((_, i) => (
          <React.Fragment key={`leg-${i}`}>
            <mesh
              ref={(ref) => { if (ref) leftLegRefs.current[i] = ref; }}
              material={res.legMat}
            >
              <cylinderGeometry args={[0.02, 0.012, 0.3, 5]} />
            </mesh>
            <mesh
              ref={(ref) => { if (ref) rightLegRefs.current[i] = ref; }}
              material={res.legMat}
            >
              <cylinderGeometry args={[0.02, 0.012, 0.3, 5]} />
            </mesh>
          </React.Fragment>
        ))}

        {/* ── Particle trail ── */}
        {Array.from({ length: PARTICLE_COUNT }).map((_, i) => (
          <mesh
            key={`p-${i}`}
            ref={(ref) => { if (ref) particleRefs.current[i] = ref; }}
            visible={false}
            material={res.particleMat}
          >
            <sphereGeometry args={[0.03, 6, 6]} />
          </mesh>
        ))}
      </group>

      <Environment preset="city" />
    </>
  );
};

// ─── Main Export (Canvas wrapper) ────────────────────────────────────────────

export const CentipedeCursorBackground: React.FC = () => {
  const pointerRef = useRef<PointerState>({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const { innerWidth, innerHeight } = window;
      pointerRef.current.x = (event.clientX / innerWidth) * 2 - 1;
      pointerRef.current.y = -(event.clientY / innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', handlePointerMove);
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 -z-10">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 10], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
        performance={{ min: 0.5 }}
      >
        <CentipedeScene pointerRef={pointerRef} />
      </Canvas>
    </div>
  );
};
