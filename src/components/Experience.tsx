import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar } from 'lucide-react';
import { SectionHeading, StaggerContainer, StaggerItem } from './AnimationUtils';

interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  location: string;
  description: string[];
  current?: boolean;
}

export const Experience: React.FC = () => {
  const experiences: ExperienceItem[] = [
    {
      title: 'Software Development Trainee',
      company: 'Thinknext Technologies Pvt. Ltd.',
      period: 'June 2025 - Present',
      location: 'Remote',
      description: [
        'Developing full-stack applications using Spring Boot and React.js',
        'Implementing AI-powered features using OpenAI GPT APIs',
        'Building RESTful APIs and microservices architecture',
        'Collaborating on team projects using Git and Agile methodologies'
      ],
      current: true
    },
    {
      title: 'Generative AI Intern',
      company: 'AI Solutions Lab',
      period: 'Jun 2023 - Dec 2023',
      location: 'Remote',
      description: [
        'Worked on prompt engineering and LLM integration projects',
        'Developed chatbots using LangChain and GPT-3.5/4',
        'Created AI-powered tools for content generation',
        'Optimized API calls for cost-effective AI solutions'
      ],
      current: false
    },
    {
      title: 'Backend Developer Intern',
      company: 'StartUp Innovations',
      period: 'Jan 2023 - May 2023',
      location: 'Hybrid',
      description: [
        'Built RESTful APIs using Java Spring Boot',
        'Designed and implemented MySQL database schemas',
        'Integrated third-party services and payment gateways',
        'Participated in code reviews and testing procedures'
      ],
      current: false
    }
  ];

  return (
    <section className="py-20 px-4 bg-slate-50/50 relative" id="experience">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Work"
          highlight="Experience"
          subtitle="My professional journey and growth"
        />

        <div className="relative">
          {/* Animated timeline line */}
          <motion.div
            className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5"
            style={{
              background: 'linear-gradient(to bottom, #14b8a6, #06b6d4, #8b5cf6)',
            }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          />

          <StaggerContainer staggerDelay={0.2}>
            {experiences.map((exp, index) => (
              <StaggerItem key={index}>
                <div
                  className={`relative mb-12 ${index % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 md:ml-auto'
                    }`}
                >
                  {/* Timeline dot with glow */}
                  <div className={`absolute left-8 md:left-1/2 w-4 h-4 rounded-full transform -translate-x-1/2 ${exp.current ? 'bg-amber-500' : 'bg-teal-600'
                    }`}>
                    {exp.current && (
                      <motion.div
                        className="absolute inset-0 rounded-full bg-amber-400"
                        animate={{
                          scale: [1, 2, 1],
                          opacity: [1, 0, 1],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    )}
                    {/* Glow effect */}
                    <motion.div
                      className="absolute inset-0 rounded-full"
                      style={{
                        boxShadow: exp.current
                          ? '0 0 20px rgba(245, 158, 11, 0.5)'
                          : '0 0 15px rgba(20, 184, 166, 0.4)',
                      }}
                      animate={{
                        opacity: [0.5, 1, 0.5],
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                  </div>

                  {/* Content card */}
                  <div className={`ml-16 md:ml-0 ${index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'}`}>
                    <motion.div
                      whileHover={{ scale: 1.02, y: -5 }}
                      className="bg-white/80 backdrop-blur-sm rounded-xl shadow-md hover:shadow-xl p-6 border-l-4 border-teal-500 transition-all duration-500 premium-card"
                    >
                      <div className="flex items-center gap-2 text-sm text-teal-600 mb-2">
                        <Calendar className="w-4 h-4" />
                        <span className="font-medium">{exp.period}</span>
                        {exp.current && (
                          <motion.span
                            className="ml-2 px-3 py-1 bg-gradient-to-r from-amber-100 to-orange-100 text-amber-700 rounded-full text-xs font-semibold"
                            animate={{ scale: [1, 1.05, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            Current
                          </motion.span>
                        )}
                      </div>

                      <h3 className="text-xl font-semibold mb-1">{exp.title}</h3>

                      <div className="flex items-center gap-2 text-slate-500 mb-4 text-sm">
                        <Briefcase className="w-4 h-4" />
                        <span>{exp.company}</span>
                        <span>•</span>
                        <span>{exp.location}</span>
                      </div>

                      <ul className="space-y-2">
                        {exp.description.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-slate-500 text-sm">
                            <span className="text-teal-500 mt-0.5 font-bold">▹</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
};
