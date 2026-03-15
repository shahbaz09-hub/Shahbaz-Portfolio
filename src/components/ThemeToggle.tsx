import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sun, Moon, Zap } from 'lucide-react';

type ThemeMode = 'light' | 'dark' | 'neon';

interface ThemeToggleProps {
  onThemeChange: (theme: ThemeMode) => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ onThemeChange }) => {
  const [currentTheme, setCurrentTheme] = useState<ThemeMode>('light');

  const themes: { mode: ThemeMode; icon: React.ElementType; label: string }[] = [
    { mode: 'light', icon: Sun, label: 'Light' },
    { mode: 'dark', icon: Moon, label: 'Dark' },
    { mode: 'neon', icon: Zap, label: 'Neon' }
  ];

  const handleThemeChange = (theme: ThemeMode) => {
    setCurrentTheme(theme);
    onThemeChange(theme);

    // Update document classes
    document.documentElement.classList.remove('light', 'dark', 'neon');
    document.documentElement.classList.add(theme);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5 }}
      className="fixed top-24 right-6 z-40 bg-white rounded-full shadow-lg p-2 flex flex-col gap-2"
    >
      {themes.map((theme) => (
        <motion.button
          key={theme.mode}
          onClick={() => handleThemeChange(theme.mode)}
          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${currentTheme === theme.mode
              ? 'bg-teal-600 text-white shadow-md'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          title={theme.label}
        >
          <theme.icon className="w-5 h-5" />
        </motion.button>
      ))}
    </motion.div>
  );
};
