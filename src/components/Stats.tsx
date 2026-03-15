import React, { useEffect, useState } from 'react';
import { motion, useInView, useSpring, useMotionValue } from 'motion/react';
import { Code2, Award, Users, Coffee } from 'lucide-react';

interface StatItem {
  icon: React.ElementType;
  value: number;
  label: string;
  suffix?: string;
}

export const Stats: React.FC = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  const stats: StatItem[] = [
    { icon: Code2, value: 25, label: 'Projects Completed', suffix: '+' },
    { icon: Award, value: 12, label: 'Certifications', suffix: '+' },
    { icon: Users, value: 15, label: 'Happy Clients', suffix: '+' },
    { icon: Coffee, value: 500, label: 'Cups of Coffee', suffix: '+' }
  ];

  return (
    <section
      className="py-16 px-4 relative overflow-hidden"
      ref={ref}
      style={{
        background: 'linear-gradient(135deg, #0f766e 0%, #0d9488 30%, #0e7490 70%, #155e75 100%)',
      }}
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 100 + i * 40,
              height: 100 + i * 40,
              background: 'rgba(255,255,255,0.03)',
              left: `${15 + i * 15}%`,
              top: `${-20 + i * 10}%`,
            }}
            animate={{
              y: [0, 30, 0],
              x: [0, 10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5, y: 30 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{
                type: 'spring',
                stiffness: 100,
                damping: 15,
                delay: index * 0.15,
              }}
              className="text-center"
            >
              <motion.div
                className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.15)',
                }}
                whileHover={{
                  scale: 1.15,
                  rotate: 5,
                  background: 'rgba(255,255,255,0.2)',
                }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                <stat.icon className="w-7 h-7 text-white" />
              </motion.div>

              <div className="text-4xl md:text-5xl text-white mb-2 font-bold">
                <SpringCounter target={stat.value} isInView={isInView} suffix={stat.suffix} />
              </div>

              <p className="text-white/80 text-sm font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Spring-physics counter that overshoots and settles
const SpringCounter: React.FC<{ target: number; isInView: boolean; suffix?: string }> = ({
  target,
  isInView,
  suffix = '',
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return <span>{count}{suffix}</span>;
};
