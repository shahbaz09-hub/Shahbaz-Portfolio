import React, { useState, useEffect } from 'react';
import { Toaster as Sonner } from 'sonner@2.0.3';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Services } from './components/Services';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Certifications } from './components/Certifications';
import { Testimonials } from './components/Testimonials';
import { Stats } from './components/Stats';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ThemeToggle } from './components/ThemeToggle';
import { ChatAssistant } from './components/ChatAssistant';
import { FloatingSkills } from './components/FloatingSkills';
import { ScrollProgress, PageLoader } from './components/AnimationUtils';

type ThemeMode = 'light' | 'dark' | 'neon';

export default function App() {
  const [currentTheme, setCurrentTheme] = useState<ThemeMode>('light');

  useEffect(() => {
    document.documentElement.classList.remove('dark');
    document.documentElement.classList.add('light');
  }, []);

  const getBackgroundClass = () => {
    switch (currentTheme) {
      case 'dark':
        return 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white';
      case 'neon':
        return 'bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 text-white';
      default:
        return 'bg-white text-slate-900';
    }
  };

  return (
    <div className={`min-h-screen transition-all duration-700 ${getBackgroundClass()}`}>
      {/* Page loader curtain animation */}
      <PageLoader />

      {/* Scroll progress bar at top */}
      <ScrollProgress />

      {/* Floating skill icons in the background */}
      <FloatingSkills />

      {/* Theme Toggle */}
      <ThemeToggle onThemeChange={setCurrentTheme} />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main>
        <Hero />
        <About />
        <Stats />
        <Experience />
        <Services />
        <Skills />
        <Projects />
        <Certifications />
        <Testimonials />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* AI Chat Assistant */}
      <ChatAssistant
        persona="Md Shahbaz Imam"
        context="Aspiring Software Developer specializing in Generative AI and backend (Spring Boot, Java, OpenAI GPT)."
      />

      {/* Toast Notifications */}
      <Sonner
        position="bottom-right"
        theme={currentTheme === 'light' ? 'light' : 'dark'}
        toastOptions={{
          style: {
            background: currentTheme === 'light' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(0, 0, 0, 0.8)',
            backdropFilter: 'blur(10px)',
            border: currentTheme === 'light' ? '1px solid rgba(82, 171, 152, 0.2)' : '1px solid rgba(82, 171, 152, 0.3)',
            color: currentTheme === 'light' ? '#2b6777' : 'white',
          },
        }}
      />
    </div>
  );
}
