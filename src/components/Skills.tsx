import React from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { SectionHeading, StaggerContainer, StaggerItem, CircularProgress } from './AnimationUtils';

export const Skills: React.FC = () => {
  const skillCategories = {
    'AI & Machine Learning': [
      { name: 'OpenAI GPT APIs', level: 90 },
      { name: 'LangChain', level: 85 },
      { name: 'Prompt Engineering', level: 88 },
      { name: 'AI Integration', level: 87 }
    ],
    'Backend Development': [
      { name: 'Java', level: 90 },
      { name: 'Spring Boot', level: 88 },
      { name: 'RESTful APIs', level: 92 },
      { name: 'MySQL', level: 85 }
    ],
    'Frontend Development': [
      { name: 'React.js', level: 85 },
      { name: 'JavaScript/TypeScript', level: 87 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'HTML/CSS', level: 92 }
    ],
    'Tools & Others': [
      { name: 'Git & GitHub', level: 88 },
      { name: 'Postman', level: 85 },
      { name: 'Docker', level: 75 },
      { name: 'Agile/Scrum', level: 80 }
    ]
  };

  const categoryGradients: Record<string, string> = {
    'AI & Machine Learning': 'from-purple-500 to-pink-500',
    'Backend Development': 'from-teal-500 to-cyan-500',
    'Frontend Development': 'from-blue-500 to-indigo-500',
    'Tools & Others': 'from-orange-500 to-amber-500',
  };

  return (
    <section className="py-20 px-4 bg-slate-50/50 relative" id="skills">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="My"
          highlight="Skills"
          subtitle="Technologies and tools I work with"
        />

        <StaggerContainer className="grid md:grid-cols-2 gap-8" staggerDelay={0.15}>
          {Object.entries(skillCategories).map(([category, skills], categoryIndex) => (
            <StaggerItem key={category}>
              <Card className="p-8 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-500 premium-card border-0 shadow-md">
                <div className="flex items-center gap-3 mb-8">
                  <motion.div
                    className={`w-1.5 h-8 rounded-full bg-gradient-to-b ${categoryGradients[category] || 'from-teal-500 to-cyan-500'}`}
                    initial={{ height: 0 }}
                    whileInView={{ height: 32 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                  />
                  <h3 className="text-xl font-semibold text-slate-800">{category}</h3>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  {skills.map((skill, index) => (
                    <CircularProgress
                      key={index}
                      value={skill.level}
                      label={skill.name}
                      size={90}
                      strokeWidth={5}
                    />
                  ))}
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
