import React from 'react';
import { motion } from 'motion/react';
import { Award, ExternalLink } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { SectionHeading, StaggerContainer, StaggerItem, TiltCard } from './AnimationUtils';

interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  link?: string;
  skills: string[];
}

export const Certifications: React.FC = () => {
  const certifications: Certification[] = [
    {
      title: 'Generative AI with Large Language Models',
      issuer: 'DeepLearning.AI & AWS',
      date: '2024',
      credentialId: 'CERT-123456',
      link: '#',
      skills: ['GPT', 'LangChain', 'Prompt Engineering']
    },
    {
      title: 'Spring Boot Microservices',
      issuer: 'Udemy',
      date: '2024',
      credentialId: 'UC-789012',
      link: '#',
      skills: ['Spring Boot', 'Microservices', 'REST APIs']
    },
    {
      title: 'React - The Complete Guide',
      issuer: 'Udemy',
      date: '2023',
      credentialId: 'UC-345678',
      link: '#',
      skills: ['React', 'Redux', 'Hooks']
    },
    {
      title: 'Java Programming Masterclass',
      issuer: 'Udemy',
      date: '2023',
      credentialId: 'UC-901234',
      link: '#',
      skills: ['Java', 'OOP', 'Data Structures']
    },
    {
      title: 'MySQL Database Administration',
      issuer: 'LinkedIn Learning',
      date: '2023',
      link: '#',
      skills: ['MySQL', 'Database Design', 'SQL']
    },
    {
      title: 'Git & GitHub Essentials',
      issuer: 'Coursera',
      date: '2023',
      link: '#',
      skills: ['Git', 'GitHub', 'Version Control']
    }
  ];

  return (
    <section className="py-20 px-4 relative" id="certifications">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Certifications &"
          highlight="Courses"
          subtitle="Professional development and continuous learning"
        />

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
          {certifications.map((cert, index) => (
            <StaggerItem key={index}>
              <TiltCard maxTilt={5} className="h-full">
                <Card className="p-6 h-full bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-500 border-l-4 border-teal-500 flex flex-col premium-card group">
                  <div className="flex items-start justify-between mb-4">
                    <motion.div
                      className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center flex-shrink-0 shadow-lg"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    >
                      <Award className="w-6 h-6 text-white" />
                    </motion.div>
                    {cert.link && (
                      <motion.a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-teal-600 transition-colors p-1"
                        whileHover={{ scale: 1.2, rotate: 15 }}
                      >
                        <ExternalLink className="w-5 h-5" />
                      </motion.a>
                    )}
                  </div>

                  <h3 className="text-lg font-semibold mb-2">{cert.title}</h3>
                  <p className="text-teal-600 text-sm font-medium mb-1">{cert.issuer}</p>
                  <p className="text-sm text-slate-400 mb-4">{cert.date}</p>

                  {cert.credentialId && (
                    <p className="text-xs text-slate-400 mb-4 font-mono">
                      ID: {cert.credentialId}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-2 mt-auto">
                    {cert.skills.map((skill, i) => (
                      <Badge key={i} variant="secondary" className="bg-teal-50 text-teal-700 text-xs font-medium">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
