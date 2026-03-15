import React from 'react';

interface FloatingSkill {
  name: string;
  emoji: string;
  orbitRadius: number;
  orbitDuration: number;
  startAngle: number;
  size: number;
  opacity: number;
  centerX: number;
  centerY: number;
}

const skills: FloatingSkill[] = [
  // Outer ring
  { name: 'Java', emoji: '☕', orbitRadius: 280, orbitDuration: 35, startAngle: 0, size: 42, opacity: 0.25, centerX: 50, centerY: 50 },
  { name: 'React', emoji: '⚛️', orbitRadius: 280, orbitDuration: 35, startAngle: 60, size: 40, opacity: 0.22, centerX: 50, centerY: 50 },
  { name: 'Spring', emoji: '🌱', orbitRadius: 280, orbitDuration: 35, startAngle: 120, size: 38, opacity: 0.24, centerX: 50, centerY: 50 },
  { name: 'Docker', emoji: '🐋', orbitRadius: 280, orbitDuration: 35, startAngle: 180, size: 40, opacity: 0.22, centerX: 50, centerY: 50 },
  { name: 'Kubernetes', emoji: '☸️', orbitRadius: 280, orbitDuration: 35, startAngle: 240, size: 38, opacity: 0.23, centerX: 50, centerY: 50 },
  { name: 'GitHub', emoji: '🐙', orbitRadius: 280, orbitDuration: 35, startAngle: 300, size: 38, opacity: 0.2, centerX: 50, centerY: 50 },

  // Middle ring
  { name: 'Python', emoji: '🐍', orbitRadius: 180, orbitDuration: 28, startAngle: 0, size: 36, opacity: 0.22, centerX: 50, centerY: 50 },
  { name: 'MySQL', emoji: '🐬', orbitRadius: 180, orbitDuration: 28, startAngle: 72, size: 36, opacity: 0.2, centerX: 50, centerY: 50 },
  { name: 'TypeScript', emoji: '📘', orbitRadius: 180, orbitDuration: 28, startAngle: 144, size: 34, opacity: 0.22, centerX: 50, centerY: 50 },
  { name: 'C++', emoji: '⚙️', orbitRadius: 180, orbitDuration: 28, startAngle: 216, size: 36, opacity: 0.2, centerX: 50, centerY: 50 },
  { name: 'PostgreSQL', emoji: '🐘', orbitRadius: 180, orbitDuration: 28, startAngle: 288, size: 34, opacity: 0.2, centerX: 50, centerY: 50 },

  // Inner ring (reverse)
  { name: 'JavaScript', emoji: '🟨', orbitRadius: 100, orbitDuration: 22, startAngle: 0, size: 30, opacity: 0.2, centerX: 50, centerY: 50 },
  { name: 'Git', emoji: '🔀', orbitRadius: 100, orbitDuration: 22, startAngle: 90, size: 30, opacity: 0.18, centerX: 50, centerY: 50 },
  { name: 'TailwindCSS', emoji: '💨', orbitRadius: 100, orbitDuration: 22, startAngle: 180, size: 30, opacity: 0.2, centerX: 50, centerY: 50 },
  { name: 'HTML5', emoji: '🟧', orbitRadius: 100, orbitDuration: 22, startAngle: 270, size: 30, opacity: 0.18, centerX: 50, centerY: 50 },

  // Scattered orbits
  { name: 'CSS3', emoji: '🟦', orbitRadius: 140, orbitDuration: 40, startAngle: 45, size: 30, opacity: 0.15, centerX: 20, centerY: 30 },
  { name: 'NodeJS', emoji: '🟩', orbitRadius: 120, orbitDuration: 32, startAngle: 90, size: 32, opacity: 0.15, centerX: 80, centerY: 25 },
  { name: 'MongoDB', emoji: '🍃', orbitRadius: 130, orbitDuration: 36, startAngle: 180, size: 30, opacity: 0.14, centerX: 15, centerY: 75 },
  { name: 'VS Code', emoji: '🔹', orbitRadius: 140, orbitDuration: 38, startAngle: 270, size: 28, opacity: 0.14, centerX: 85, centerY: 70 },
  { name: 'Linux', emoji: '🐧', orbitRadius: 110, orbitDuration: 30, startAngle: 135, size: 30, opacity: 0.13, centerX: 50, centerY: 85 },
];

export const FloatingSkills: React.FC = () => {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden"
      style={{ zIndex: 0 }}
    >
      {skills.map((skill, index) => {
        const reverse = skill.orbitRadius <= 100;
        const animName = `orbit-${index}`;

        return (
          <div
            key={skill.name}
            className="absolute"
            style={{
              left: `${skill.centerX}%`,
              top: `${skill.centerY}%`,
              width: 0,
              height: 0,
            }}
          >
            <div
              style={{
                position: 'absolute',
                opacity: skill.opacity,
                animation: `${animName} ${skill.orbitDuration}s linear infinite ${reverse ? 'reverse' : 'normal'}`,
                willChange: 'transform',
              }}
            >
              <div
                title={skill.name}
                className="flex items-center justify-center max-w-none text-center cursor-default"
                style={{
                  fontSize: `${skill.size}px`,
                  lineHeight: 1,
                  filter: 'drop-shadow(0 0 8px rgba(20, 184, 166, 0.3))',
                }}
              >
                {skill.emoji}
              </div>
            </div>

            <style>{`
              @keyframes ${animName} {
                0% {
                  transform: rotate(${skill.startAngle}deg) translateX(${skill.orbitRadius}px) rotate(-${skill.startAngle}deg);
                }
                100% {
                  transform: rotate(${skill.startAngle + 360}deg) translateX(${skill.orbitRadius}px) rotate(-${skill.startAngle + 360}deg);
                }
              }
            `}</style>
          </div>
        );
      })}
    </div>
  );
};
