import React from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Mail, Download, MapPin, Briefcase } from 'lucide-react';
import { Button } from './ui/button';
import profileImage from 'figma:asset/15a2f70dba7850cd149f9d03155d93e174e826b6.png';
import { CentipedeCursorBackground } from './CentipedeCursor';
import { TextReveal, MagneticHover, StaggerContainer, StaggerItem } from './AnimationUtils';
import { HeroAbstractDesign } from './HeroAbstractDesign';

export const Hero: React.FC = () => {
  const socialLinks = [
    { icon: Github, href: 'https://github.com/shahbaz09-hub', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/md-shahbaz-imam-242520332', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:mdshahbazimam14@gmail.com', label: 'Email' }
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-4 overflow-hidden">
      <CentipedeCursorBackground />

      {/* Animated gradient mesh background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(20,184,166,0.12) 0%, transparent 70%)',
          }}
          animate={{
            x: [0, 80, -40, 0],
            y: [0, -60, 40, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute bottom-10 right-10 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(6,182,212,0.1) 0%, transparent 70%)',
          }}
          animate={{
            x: [0, -60, 40, 0],
            y: [0, 50, -30, 0],
            scale: [1, 0.9, 1.15, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute top-1/2 left-1/3 w-[400px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)',
          }}
          animate={{
            x: [0, 50, -50, 0],
            y: [0, -40, 60, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      <HeroAbstractDesign />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:justify-end order-2 lg:order-1"
          >
            <div className="relative">
              {/* Animated decorative borders */}
              <motion.div
                className="absolute -top-4 -left-4 w-24 h-24 border-4 border-teal-500 rounded-tl-3xl"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7, type: 'spring', stiffness: 200 }}
              />
              <motion.div
                className="absolute -bottom-4 -right-4 w-24 h-24 border-4 border-cyan-400 rounded-br-3xl"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9, type: 'spring', stiffness: 200 }}
              />

              {/* Glowing ring behind image */}
              <motion.div
                className="absolute -inset-3 rounded-2xl"
                style={{
                  background: 'linear-gradient(135deg, rgba(20,184,166,0.3), rgba(6,182,212,0.2), rgba(139,92,246,0.15))',
                  filter: 'blur(20px)',
                }}
                animate={{
                  opacity: [0.5, 0.8, 0.5],
                  scale: [0.98, 1.02, 0.98],
                }}
                transition={{ duration: 4, repeat: Infinity }}
              />

              {/* Profile image with floating effect */}
              <motion.div
                className="relative w-80 h-80 md:w-96 md:h-96 rounded-2xl overflow-hidden shadow-2xl"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <img
                  src={profileImage}
                  alt="Md Shahbaz Imam"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-900/40 via-transparent to-transparent" />
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <p className="text-teal-600 mb-2 flex items-center gap-2">
                <motion.span
                  className="h-0.5 bg-gradient-to-r from-teal-600 to-cyan-500"
                  initial={{ width: 0 }}
                  animate={{ width: 48 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                />
                Hello, I'm
              </p>
            </motion.div>

            {/* Animated name with text reveal */}
            <div className="text-5xl md:text-7xl mb-4">
              <TextReveal text="Md Shahbaz Imam" mode="word" delay={0.4} />
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="text-2xl md:text-3xl text-slate-500 mb-6"
            >
              Generative AI Developer &{' '}
              <span className="gradient-text font-semibold">Software Development Trainee</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-3 text-slate-500 mb-8"
            >
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-teal-500" />
                <span>India</span>
              </div>
              <div className="flex items-center gap-2">
                <motion.div
                  className="w-2 h-2 bg-emerald-400 rounded-full"
                  animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <Briefcase className="w-5 h-5 text-teal-500" />
                <span>Open to opportunities</span>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="text-lg text-slate-500 mb-8 leading-relaxed max-w-xl"
            >
              Passionate about building intelligent applications using AI and modern web technologies.
              Specializing in GenAI, Spring Boot, and creating solutions that make a difference.
            </motion.p>

            {/* CTA Buttons with magnetic effect */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="flex flex-wrap gap-4 mb-8"
            >
              <MagneticHover strength={0.2}>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white px-8 shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 transition-all duration-300"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Hire Me
                </Button>
              </MagneticHover>
              <MagneticHover strength={0.2}>
                <a href="/Md_Shahbaz_Imam_CV.pdf" download="Md_Shahbaz_Imam_CV.pdf">
                  <Button
                    size="lg"
                     variant="outline"
                    className="border-2 border-teal-500 text-teal-600 hover:bg-teal-50 px-8 glow-teal-hover transition-all duration-300"
                  >
                    <Download className="mr-2 h-5 w-5" />
                    Download CV
                  </Button>
                </a>
              </MagneticHover>
            </motion.div>
            {/* Social Links with stagger */}
            <StaggerContainer className="flex gap-4" staggerDelay={0.1}>
              {socialLinks.map((link) => (
                <StaggerItem key={link.label}>
                  <motion.a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full border-2 border-slate-200 flex items-center justify-center hover:border-teal-500 hover:bg-teal-50 hover:shadow-lg hover:shadow-teal-500/10 transition-all duration-300"
                    whileHover={{ scale: 1.15, y: -4 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <link.icon className="h-5 w-5 text-slate-600" />
                  </motion.a>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
