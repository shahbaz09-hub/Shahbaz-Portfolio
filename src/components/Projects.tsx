import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { SectionHeading, TiltCard, StaggerContainer, StaggerItem } from './AnimationUtils';

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveLink?: string;
  githubLink?: string;
  featured?: boolean;
}

export const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      title: 'AI-Powered Chatbot',
      description: 'Intelligent chatbot using OpenAI GPT-4 API with context-aware responses, conversation memory, and natural language understanding.',
      image: 'https://images.unsplash.com/photo-1757310998437-b2e8a7bd2e97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaSUyMGNoYXRib3QlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzYyMjYzMTY1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['React', 'OpenAI', 'LangChain', 'Spring Boot'],
      liveLink: '#',
      githubLink: 'https://github.com/shahbaz09-hub',
      featured: true
    },
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with product catalog, shopping cart, payment integration, and admin dashboard.',
      image: 'https://images.unsplash.com/flagged/photo-1596559880461-bfbef645963f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjBzaG9wcGluZyUyMHdlYnNpdGV8ZW58MXx8fHwxNzYyMjc3OTk5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Spring Boot', 'React', 'MySQL', 'Stripe API'],
      liveLink: '#',
      githubLink: 'https://github.com/shahbaz09-hub',
      featured: true
    },
    {
      title: 'Task Management System',
      description: 'Collaborative task manager with real-time updates, team collaboration features, and analytics dashboard.',
      image: 'https://images.unsplash.com/photo-1758521961744-939de61d5cb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXNrJTIwbWFuYWdlbWVudCUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NjIzMzg2NDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
      liveLink: '#',
      githubLink: 'https://github.com/shahbaz09-hub'
    },
    {
      title: 'Weather Forecast App',
      description: 'Beautiful weather application with 7-day forecasts, location-based data, and interactive weather maps.',
      image: 'https://images.unsplash.com/photo-1759488820765-5cf0755965ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWF0aGVyJTIwYXBwJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc2MjMzODY0NHww&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['React', 'Weather API', 'Tailwind CSS'],
      liveLink: '#',
      githubLink: 'https://github.com/shahbaz09-hub'
    },
    {
      title: 'Blog Platform with CMS',
      description: 'Content management system for blogging with markdown support, SEO optimization, and comment system.',
      image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80',
      tags: ['Spring Boot', 'React', 'PostgreSQL'],
      liveLink: '#',
      githubLink: 'https://github.com/shahbaz09-hub'
    },
    {
      title: 'Portfolio Generator',
      description: 'AI-powered portfolio website generator that creates personalized portfolios based on user input.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      tags: ['OpenAI', 'React', 'TailwindCSS'],
      liveLink: '#',
      githubLink: 'https://github.com/shahbaz09-hub'
    }
  ];

  return (
    <section className="py-20 px-4 relative" id="projects">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Featured"
          highlight="Projects"
          subtitle="Recent work that I'm proud of"
        />

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.1}>
          {projects.map((project, index) => (
            <StaggerItem key={index}>
              <TiltCard maxTilt={6} className="h-full">
                <Card className="overflow-hidden bg-white/80 backdrop-blur-sm hover:shadow-2xl transition-all duration-500 h-full flex flex-col premium-card group border-0 shadow-md">
                  {/* Project Image with overlay */}
                  <div className="relative h-48 overflow-hidden bg-slate-100">
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {project.featured && (
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-none shadow-lg shimmer">
                          ⭐ Featured
                        </Badge>
                      </div>
                    )}

                    {/* Hover overlay buttons */}
                    <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      {project.liveLink && (
                        <motion.a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <ExternalLink className="w-5 h-5 text-teal-600" />
                        </motion.a>
                      )}
                      {project.githubLink && (
                        <motion.a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Github className="w-5 h-5 text-slate-700" />
                        </motion.a>
                      )}
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
                    <p className="text-slate-500 mb-4 flex-grow text-sm leading-relaxed">{project.description}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag, i) => (
                        <Badge
                          key={i}
                          variant="outline"
                          className="border-teal-200 text-teal-700 bg-teal-50/50 text-xs font-medium"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-3">
                      {project.liveLink && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 border-teal-500 text-teal-600 hover:bg-teal-50 hover:shadow-md transition-all duration-300"
                          asChild
                        >
                          <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Live
                          </a>
                        </Button>
                      )}
                      {project.githubLink && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 border-slate-200 hover:bg-slate-50 hover:shadow-md transition-all duration-300"
                          asChild
                        >
                          <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                            <Github className="w-4 h-4 mr-2" />
                            Code
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-12"
        >
          <Button
            size="lg"
            className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white shadow-lg shadow-teal-500/20 hover:shadow-teal-500/30 transition-all duration-300"
            asChild
          >
            <a href="https://github.com/shahbaz09-hub" target="_blank" rel="noopener noreferrer">
              View All Projects on GitHub
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
