import React from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { GraduationCap, Heart, Target } from 'lucide-react';
import { SectionHeading, StaggerContainer, StaggerItem, TiltCard } from './AnimationUtils';

export const About: React.FC = () => {
  const highlights = [
    {
      icon: Target,
      title: 'Mission',
      description: 'To leverage AI and modern technologies to build innovative solutions that solve real-world problems.',
      gradient: 'from-teal-500 to-emerald-500',
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Deeply passionate about Generative AI, backend development, and creating seamless user experiences.',
      gradient: 'from-pink-500 to-rose-500',
    },
    {
      icon: GraduationCap,
      title: 'Learning',
      description: 'Continuously learning and adapting to new technologies, frameworks, and best practices in software development.',
      gradient: 'from-blue-500 to-indigo-500',
    }
  ];

  return (
    <section className="py-20 px-4 relative" id="about">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="About"
          highlight="Me"
          subtitle="A passionate developer focused on creating innovative AI-powered solutions"
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Main Description */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="space-y-6">
              <p className="text-lg text-slate-600 leading-relaxed">
                I'm <span className="gradient-text font-semibold">Md Shahbaz Imam</span>, a Software Development Trainee
                specializing in Generative AI and backend development. My journey in tech is driven by
                curiosity and a desire to build intelligent applications that make a difference.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                With expertise in <span className="text-teal-600 font-medium">Java Spring Boot</span>,
                <span className="text-teal-600 font-medium"> React.js</span>, and
                <span className="text-teal-600 font-medium"> AI integration</span>, I bring ideas to life through
                clean code and thoughtful design. I believe in the power of AI to transform how we
                interact with technology.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                When I'm not coding, you'll find me exploring the latest AI developments, contributing
                to open-source projects, or learning new technologies to stay ahead in this ever-evolving field.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <motion.div
                  className="flex items-center gap-2"
                  whileHover={{ x: 5 }}
                >
                  <motion.div
                    className="w-3 h-3 bg-emerald-500 rounded-full"
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <span className="text-slate-600">Available for freelance</span>
                </motion.div>
                <motion.div
                  className="flex items-center gap-2"
                  whileHover={{ x: 5 }}
                >
                  <motion.div
                    className="w-3 h-3 bg-amber-500 rounded-full"
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  />
                  <span className="text-slate-600">Open to opportunities</span>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Right: Highlights */}
          <StaggerContainer className="space-y-6" staggerDelay={0.15}>
            {highlights.map((item, index) => (
              <StaggerItem key={index}>
                <TiltCard maxTilt={5}>
                  <Card className="p-6 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-500 border-l-4 border-teal-500 premium-card glow-teal-hover">
                    <div className="flex items-start gap-4">
                      <motion.div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center flex-shrink-0 shadow-lg`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: 'spring', stiffness: 400 }}
                      >
                        <item.icon className="w-6 h-6 text-white" />
                      </motion.div>
                      <div>
                        <h3 className="text-xl mb-2 font-semibold">{item.title}</h3>
                        <p className="text-slate-500 leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  </Card>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
};
