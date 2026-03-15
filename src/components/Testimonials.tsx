import React from 'react';
import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { SectionHeading, StaggerContainer, StaggerItem, TiltCard } from './AnimationUtils';

interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar: string;
}

export const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      name: 'Rahul Sharma',
      role: 'Tech Lead',
      company: 'InnovateTech Solutions',
      content: 'Shahbaz is an exceptional developer with a keen eye for detail. His work on our AI chatbot integration was outstanding. He delivered quality code and creative solutions.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop'
    },
    {
      name: 'Priya Desai',
      role: 'Product Manager',
      company: 'Digital Ventures',
      content: 'Working with Shahbaz was a pleasure. His understanding of both backend systems and AI integration helped us launch our MVP ahead of schedule. Highly recommended!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop'
    },
    {
      name: 'Amit Kumar',
      role: 'Senior Developer',
      company: 'CodeCraft Studios',
      content: 'Shahbaz brings fresh perspectives to problem-solving. His expertise in Spring Boot and GenAI made our project implementation smooth and efficient.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop'
    }
  ];

  return (
    <section className="py-20 px-4 bg-slate-50/50 relative" id="testimonials">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Client"
          highlight="Testimonials"
          subtitle="What people say about my work"
        />

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.12}>
          {testimonials.map((testimonial, index) => (
            <StaggerItem key={index}>
              <TiltCard maxTilt={5} className="h-full">
                <Card className="p-6 h-full bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-500 relative premium-card overflow-hidden group">
                  {/* Gradient quote mark */}
                  <div className="absolute top-6 right-6">
                    <Quote className="w-12 h-12 text-teal-100 group-hover:text-teal-200 transition-colors duration-500" />
                  </div>

                  <div className="flex items-center gap-4 mb-4 relative z-10">
                    <motion.div
                      className="w-16 h-16 rounded-full overflow-hidden ring-4 ring-teal-100 group-hover:ring-teal-200 transition-all duration-500"
                      whileHover={{ scale: 1.1 }}
                    >
                      <ImageWithFallback
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    <div>
                      <h4 className="text-lg font-semibold">{testimonial.name}</h4>
                      <p className="text-sm text-slate-500">{testimonial.role}</p>
                      <p className="text-sm text-teal-600 font-medium">{testimonial.company}</p>
                    </div>
                  </div>

                  {/* Animated stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0, rotate: -180 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: 0.3 + i * 0.1,
                          type: 'spring',
                          stiffness: 300,
                        }}
                      >
                        <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                      </motion.div>
                    ))}
                  </div>

                  <p className="text-slate-500 leading-relaxed italic text-sm">
                    "{testimonial.content}"
                  </p>
                </Card>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
