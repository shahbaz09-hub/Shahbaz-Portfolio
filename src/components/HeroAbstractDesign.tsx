import React from 'react';
import { motion } from 'motion/react';

export const HeroAbstractDesign: React.FC = () => {
  return (
    <div className="absolute inset-y-0 left-0 w-full lg:w-1/2 overflow-hidden pointer-events-none z-0">
      {/* Container for all abstract elements */}
      <div className="relative w-full h-full min-h-screen">
        
        {/* Layer 1: Soft Light Blue Background Glow, larger and positioned around the center-left */}
        <motion.div 
          className="absolute top-[10%] -left-[10%] w-[45rem] h-[45rem] rounded-full mix-blend-multiply filter blur-3xl opacity-40"
          style={{ backgroundColor: '#E6F0FF' }}
          animate={{
            scale: [1, 1.1, 1],
            x: [0, 40, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
        
        {/* Layer 2: Main Blue Diamond (Larger, more off-center) */}
        <motion.div
          className="absolute top-[15%] left-[5%] w-64 h-64 border-[16px] opacity-70 backdrop-blur-sm shadow-2xl"
          style={{ borderColor: '#1E90FF', borderRadius: '24px' }}
          initial={{ rotate: 15 }}
          animate={{ 
            rotate: [15, 45, 15],
            y: [0, -40, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Layer 3: Large Accent Yellow Geometric Shape (Rotated Square) */}
        <motion.div
          className="absolute top-[65%] -left-[5%] w-48 h-48 opacity-90 shadow-2xl"
          style={{ backgroundColor: '#FFC107', borderRadius: '16px' }}
          initial={{ rotate: 30 }}
          animate={{ 
            rotate: [30, 120, 30],
            y: [0, 30, 0],
            x: [0, 20, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />

        {/* Layer 4: Deep Royal Blue Hexagon (Positioned High and off-center) */}
        <motion.div
          className="absolute top-[5%] left-[45%] w-32 h-32 opacity-80"
          style={{ 
            backgroundColor: '#1034A6',
            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
          }}
          animate={{ 
            rotate: [0, 60, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />

        {/* Layer 5: Bright Blue Hexagon (Floating middle-right of the left container) */}
        <motion.div
          className="absolute top-[45%] left-[60%] w-24 h-24 opacity-80"
          style={{ 
            backgroundColor: '#1E90FF',
            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
          }}
          animate={{ 
            rotate: [0, -45, 0],
            y: [0, -25, 0]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        />

        {/* Small floating elements (Squares & Dots spread widely) */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`dot-${i}`}
            className={`absolute ${i % 2 === 0 ? 'rounded-full' : 'rounded-sm rotate-45'}`}
            style={{ 
              width: `${(i % 3) * 6 + 10}px`, 
              height: `${(i % 3) * 6 + 10}px`, 
              backgroundColor: i % 3 === 0 ? '#1E90FF' : i % 3 === 1 ? '#FFC107' : '#1034A6',
              top: `${10 + (i * 12)}%`,
              left: `${5 + (i * 10) % 70}%`
            }}
            animate={{ 
              y: [0, -30 - i * 5, 0],
              x: [0, (i % 2 === 0 ? 15 : -15), 0],
              opacity: [0.3, 0.8, 0.3],
              rotate: i % 2 !== 0 ? [45, 90, 45] : 0
            }}
            transition={{ 
              duration: 6 + i, 
              repeat: Infinity, 
              ease: 'easeInOut', 
              delay: i * 0.5 
            }}
          />
        ))}

        {/* Thin Diagonal Lines forming a subtle, larger geometric pattern */}
        <div className="absolute top-[25%] left-[10%] opacity-20 transform -rotate-[35deg]">
          {[...Array(7)].map((_, i) => (
            <motion.div 
              key={`line-${i}`} 
              className="h-[2px] w-72 mb-8 rounded-full"
              style={{ backgroundColor: '#1034A6' }}
              animate={{
                x: [0, 20, 0],
                opacity: [0.1, 0.3, 0.1]
              }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
            />
          ))}
        </div>

        {/* Thin Grid Lines (Spread widely across the bottom) */}
        <div className="absolute top-[75%] left-[5%] opacity-15">
          {[...Array(6)].map((_, i) => (
            <motion.div 
              key={`grid-line-h-${i}`} 
              className="h-[1px] w-64 mb-6 rounded-full transform -rotate-12"
              style={{ backgroundColor: '#1E90FF' }}
              animate={{
                opacity: [0.2, 0.6, 0.2],
                x: [0, -10, 0]
              }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
            />
          ))}
        </div>
        
        {/* Extra Decorative Element: Hollow outlined square */}
        <motion.div
          className="absolute top-[50%] -left-[10%] w-56 h-56 border-[8px] opacity-40"
          style={{ borderColor: '#FFC107', borderRadius: '12px' }}
          initial={{ rotate: -15 }}
          animate={{ 
            rotate: [-15, 15, -15],
            y: [0, 40, 0]
          }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </div>
  );
};
