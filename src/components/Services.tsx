import React from 'react';
import { motion } from 'motion/react';
import { Code2, Brain, Server, Smartphone, Database, Palette } from 'lucide-react';
import { Card } from './ui/card';
import { SectionHeading, TiltCard, StaggerContainer, StaggerItem } from './AnimationUtils';

interface Service {
  icon: React.ElementType;
  title: string;
  description: string;
  gradient: string;
  shadowColor: string;
}

export const Services: React.FC = () => {
  const services: Service[] = [
    {
      icon: Brain,
      title: 'AI Integration',
      description: 'Integrate cutting-edge AI models and GPT APIs into your applications for intelligent features.',
      gradient: 'from-purple-500 to-pink-500',
      shadowColor: 'rgba(168,85,247,0.25)',
    },
    {
      icon: Server,
      title: 'Backend Development',
      description: 'Build robust, scalable backend systems using Spring Boot, Java, and modern architectures.',
      gradient: 'from-teal-500 to-cyan-500',
      shadowColor: 'rgba(20,184,166,0.25)',
    },
    {
      icon: Code2,
      title: 'Full Stack Development',
      description: 'Create complete web applications from database to UI using React, Spring Boot, and MySQL.',
      gradient: 'from-blue-500 to-indigo-500',
      shadowColor: 'rgba(59,130,246,0.25)',
    },
    {
      icon: Database,
      title: 'Database Design',
      description: 'Design efficient database schemas and optimize queries for high-performance applications.',
      gradient: 'from-green-500 to-emerald-500',
      shadowColor: 'rgba(34,197,94,0.25)',
    },
    {
      icon: Smartphone,
      title: 'API Development',
      description: 'Develop RESTful APIs with comprehensive documentation and security best practices.',
      gradient: 'from-orange-500 to-red-500',
      shadowColor: 'rgba(249,115,22,0.25)',
    },
    {
      icon: Palette,
      title: 'UI/UX Implementation',
      description: 'Transform designs into pixel-perfect, responsive interfaces with smooth animations.',
      gradient: 'from-yellow-500 to-amber-500',
      shadowColor: 'rgba(234,179,8,0.25)',
    }
  ];

  return (
    <section className="py-20 px-4 relative" id="services">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="What I"
          highlight="Offer"
          subtitle="Services to help bring your ideas to life"
        />

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.1}>
          {services.map((service, index) => (
            <StaggerItem key={index}>
              <TiltCard maxTilt={8} className="h-full">
                <Card
                  className="p-6 h-full bg-white/80 backdrop-blur-sm border border-slate-100 hover:border-transparent transition-all duration-500 group premium-card"
                  style={{
                    ['--shadow-color' as string]: service.shadowColor,
                  }}
                >
                  {/* Gradient border on hover */}
                  <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
                    style={{
                      background: `linear-gradient(135deg, ${service.shadowColor}, transparent)`,
                      filter: 'blur(20px)',
                    }}
                  />

                  <motion.div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 shadow-lg`}
                    style={{ boxShadow: `0 8px 24px ${service.shadowColor}` }}
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: index * 0.5 }}
                    whileHover={{ scale: 1.15, rotate: 8 }}
                  >
                    <service.icon className="w-7 h-7 text-white" />
                  </motion.div>

                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-slate-500 leading-relaxed mb-6">{service.description}</p>

                  <motion.div
                    className="flex items-center gap-2 text-teal-600 cursor-pointer font-medium text-sm"
                    whileHover={{ x: 8 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    <span>Learn more</span>
                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </motion.div>
                </Card>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
