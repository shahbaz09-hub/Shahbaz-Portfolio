import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useInView } from 'motion/react';

// ===== STAGGER CONTAINER =====
// Children animate in sequence on scroll
interface StaggerContainerProps {
    children: React.ReactNode;
    className?: string;
    staggerDelay?: number;
    once?: boolean;
}

export const StaggerContainer: React.FC<StaggerContainerProps> = ({
    children,
    className = '',
    staggerDelay = 0.1,
    once = true,
}) => {
    return (
        <motion.div
            className={className}
            initial="hidden"
            whileInView="visible"
            viewport={{ once, margin: '-50px' }}
            variants={{
                hidden: {},
                visible: {
                    transition: {
                        staggerChildren: staggerDelay,
                        delayChildren: 0.1,
                    },
                },
            }}
        >
            {children}
        </motion.div>
    );
};

// Stagger item to use as children of StaggerContainer
interface StaggerItemProps {
    children: React.ReactNode;
    className?: string;
}

export const StaggerItem: React.FC<StaggerItemProps> = ({ children, className = '' }) => {
    return (
        <motion.div
            className={className}
            variants={{
                hidden: { opacity: 0, y: 30, filter: 'blur(4px)' },
                visible: {
                    opacity: 1,
                    y: 0,
                    filter: 'blur(0px)',
                    transition: {
                        type: 'spring',
                        stiffness: 100,
                        damping: 15,
                        mass: 0.5,
                    },
                },
            }}
        >
            {children}
        </motion.div>
    );
};

// ===== TEXT REVEAL =====
// Word-by-word or letter-by-letter text animation
interface TextRevealProps {
    text: string;
    className?: string;
    mode?: 'word' | 'letter';
    delay?: number;
    once?: boolean;
}

export const TextReveal: React.FC<TextRevealProps> = ({
    text,
    className = '',
    mode = 'word',
    delay = 0,
    once = true,
}) => {
    const elements = mode === 'word' ? text.split(' ') : text.split('');

    return (
        <motion.span
            className={`inline-flex flex-wrap ${className}`}
            initial="hidden"
            whileInView="visible"
            viewport={{ once }}
            variants={{
                hidden: {},
                visible: {
                    transition: {
                        staggerChildren: mode === 'word' ? 0.08 : 0.03,
                        delayChildren: delay,
                    },
                },
            }}
        >
            {elements.map((element, i) => (
                <motion.span
                    key={i}
                    className="inline-block"
                    style={{ marginRight: mode === 'word' ? '0.3em' : undefined }}
                    variants={{
                        hidden: {
                            opacity: 0,
                            y: 20,
                            rotateX: -40,
                            filter: 'blur(6px)',
                        },
                        visible: {
                            opacity: 1,
                            y: 0,
                            rotateX: 0,
                            filter: 'blur(0px)',
                            transition: {
                                type: 'spring',
                                stiffness: 150,
                                damping: 12,
                            },
                        },
                    }}
                >
                    {element}
                </motion.span>
            ))}
        </motion.span>
    );
};

// ===== 3D TILT CARD =====
// Card tilts based on mouse position
interface TiltCardProps {
    children: React.ReactNode;
    className?: string;
    maxTilt?: number;
    glareEnabled?: boolean;
}

export const TiltCard: React.FC<TiltCardProps> = ({
    children,
    className = '',
    maxTilt = 8,
    glareEnabled = true,
}) => {
    const ref = useRef<HTMLDivElement>(null);
    const rotateX = useMotionValue(0);
    const rotateY = useMotionValue(0);
    const glareX = useMotionValue(50);
    const glareY = useMotionValue(50);
    const glareOpacity = useMotionValue(0);

    const springRotateX = useSpring(rotateX, { stiffness: 300, damping: 30 });
    const springRotateY = useSpring(rotateY, { stiffness: 300, damping: 30 });

    const handleMouseMove = useCallback((e: React.MouseEvent) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;

        rotateX.set((-mouseY / (rect.height / 2)) * maxTilt);
        rotateY.set((mouseX / (rect.width / 2)) * maxTilt);

        if (glareEnabled) {
            const gx = ((e.clientX - rect.left) / rect.width) * 100;
            const gy = ((e.clientY - rect.top) / rect.height) * 100;
            glareX.set(gx);
            glareY.set(gy);
            glareOpacity.set(0.15);
        }
    }, [maxTilt, glareEnabled, rotateX, rotateY, glareX, glareY, glareOpacity]);

    const handleMouseLeave = useCallback(() => {
        rotateX.set(0);
        rotateY.set(0);
        glareOpacity.set(0);
    }, [rotateX, rotateY, glareOpacity]);

    return (
        <motion.div
            ref={ref}
            className={`relative ${className}`}
            style={{
                perspective: 1000,
                transformStyle: 'preserve-3d',
                rotateX: springRotateX,
                rotateY: springRotateY,
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {children}
            {glareEnabled && (
                <motion.div
                    className="absolute inset-0 rounded-inherit pointer-events-none"
                    style={{
                        borderRadius: 'inherit',
                        background: `radial-gradient(circle at ${glareX.get()}% ${glareY.get()}%, rgba(255,255,255,0.25), transparent 60%)`,
                        opacity: glareOpacity,
                    }}
                />
            )}
        </motion.div>
    );
};

// ===== MAGNETIC HOVER =====
// Element follows cursor slightly within its bounds
interface MagneticHoverProps {
    children: React.ReactNode;
    className?: string;
    strength?: number;
}

export const MagneticHover: React.FC<MagneticHoverProps> = ({
    children,
    className = '',
    strength = 0.3,
}) => {
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, { stiffness: 300, damping: 20 });
    const springY = useSpring(y, { stiffness: 300, damping: 20 });

    const handleMouseMove = useCallback((e: React.MouseEvent) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set((e.clientX - centerX) * strength);
        y.set((e.clientY - centerY) * strength);
    }, [strength, x, y]);

    const handleMouseLeave = useCallback(() => {
        x.set(0);
        y.set(0);
    }, [x, y]);

    return (
        <motion.div
            ref={ref}
            className={className}
            style={{ x: springX, y: springY }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {children}
        </motion.div>
    );
};

// ===== SCROLL PROGRESS BAR =====
export const ScrollProgress: React.FC = () => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    return (
        <motion.div
            className="scroll-progress-bar"
            style={{ scaleX }}
        />
    );
};

// ===== PAGE LOADER =====
export const PageLoader: React.FC = () => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(false), 1400);
        return () => clearTimeout(timer);
    }, []);

    if (!isVisible) return null;

    return <div className="page-loader" />;
};

// ===== PARALLAX SECTION =====
interface ParallaxSectionProps {
    children: React.ReactNode;
    className?: string;
    speed?: number;
}

export const ParallaxSection: React.FC<ParallaxSectionProps> = ({
    children,
    className = '',
    speed = 0.3,
}) => {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    });
    const y = useTransform(scrollYProgress, [0, 1], [speed * 100, -speed * 100]);

    return (
        <div ref={ref} className={`relative overflow-hidden ${className}`}>
            <motion.div style={{ y }}>
                {children}
            </motion.div>
        </div>
    );
};

// ===== ANIMATED SECTION HEADING =====
interface SectionHeadingProps {
    title: string;
    highlight: string;
    subtitle: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({ title, highlight, subtitle }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-16"
        >
            <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: 60 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="h-1 bg-gradient-to-r from-teal-500 to-cyan-500 mx-auto mb-6 rounded-full"
            />
            <h2 className="text-4xl md:text-5xl mb-4">
                {title}{' '}
                <span className="gradient-text">{highlight}</span>
            </h2>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto">{subtitle}</p>
        </motion.div>
    );
};

// ===== CIRCULAR PROGRESS RING =====
interface CircularProgressProps {
    value: number;
    size?: number;
    strokeWidth?: number;
    label: string;
}

export const CircularProgress: React.FC<CircularProgressProps> = ({
    value,
    size = 100,
    strokeWidth = 6,
    label,
}) => {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true });
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (value / 100) * circumference;

    return (
        <div ref={ref} className="flex flex-col items-center gap-2">
            <div className="relative" style={{ width: size, height: size }}>
                <svg width={size} height={size} className="transform -rotate-90">
                    {/* Background circle */}
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        stroke="rgba(20, 184, 166, 0.1)"
                        strokeWidth={strokeWidth}
                        fill="none"
                    />
                    {/* Progress circle */}
                    <motion.circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        stroke="url(#progressGradient)"
                        strokeWidth={strokeWidth}
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={isInView ? { strokeDashoffset: offset } : {}}
                        transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
                    />
                    <defs>
                        <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#14b8a6" />
                            <stop offset="100%" stopColor="#06b6d4" />
                        </linearGradient>
                    </defs>
                </svg>
                {/* Center value */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-semibold text-slate-700">{value}%</span>
                </div>
            </div>
            <span className="text-sm text-slate-600 text-center">{label}</span>
        </div>
    );
};

// ===== SECTION DIVIDER =====
interface SectionDividerProps {
    variant?: 'wave' | 'slant' | 'curve';
    fillColor?: string;
    className?: string;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({
    variant = 'wave',
    fillColor = '#f8fafc',
    className = '',
}) => {
    const paths = {
        wave: `M0,40 C360,100 720,0 1080,60 C1260,80 1380,50 1440,40 L1440,100 L0,100 Z`,
        slant: `M0,100 L1440,0 L1440,100 Z`,
        curve: `M0,100 Q720,0 1440,100 L1440,100 L0,100 Z`,
    };

    return (
        <div className={`absolute bottom-0 left-0 w-full overflow-hidden leading-none ${className}`}>
            <svg
                viewBox="0 0 1440 100"
                preserveAspectRatio="none"
                className="w-full h-16 md:h-20"
            >
                <path fill={fillColor} d={paths[variant]} />
            </svg>
        </div>
    );
};
