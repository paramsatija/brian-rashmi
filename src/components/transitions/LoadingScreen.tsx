'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

/**
 * LoadingScreen Component - Curtain Effect
 * 
 * Theatrical page transition with burgundy curtain that slides across screen
 * Displays "RASHMI AGARWAL" + current page name with gold accent
 * 
 * Animation flow:
 * 1. Curtain slides in from left (0.4s)
 * 2. Text fades in (0.3s)
 * 3. Gold line animates (0.3s)
 * 4. Hold for moment (0.2s)
 * 5. Curtain slides out to right (0.4s)
 * Total: ~1.2s
 */

interface LoadingScreenProps {
  isLoading: boolean;
  pageName: string;
}

export default function LoadingScreen({ isLoading, pageName }: LoadingScreenProps) {
  const [stage, setStage] = useState<'entering' | 'showing' | 'exiting'>('entering');

  useEffect(() => {
    if (isLoading) {
      setStage('entering');
      
      // After curtain enters and text shows, start exit
      const timer = setTimeout(() => {
        setStage('exiting');
      }, 800); // Hold for 0.8s before exiting

      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Burgundy Curtain - Left Panel */}
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2 bg-[#301822] origin-left"
            initial={{ x: '-100%' }}
            animate={{ 
              x: stage === 'exiting' ? '100%' : '0%',
            }}
            transition={{ 
              duration: 0.6, 
              ease: [0.43, 0.13, 0.23, 0.96] // Custom easing for smooth curtain
            }}
          />

          {/* Burgundy Curtain - Right Panel */}
          <motion.div
            className="absolute inset-y-0 right-0 w-1/2 bg-[#301822] origin-right"
            initial={{ x: '100%' }}
            animate={{ 
              x: stage === 'exiting' ? '-100%' : '0%',
            }}
            transition={{ 
              duration: 0.6, 
              ease: [0.43, 0.13, 0.23, 0.96]
            }}
          />

          {/* Center Content */}
          <motion.div
            className="relative z-10 text-center px-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ 
              opacity: stage === 'exiting' ? 0 : 1,
              scale: stage === 'exiting' ? 0.9 : 1,
            }}
            transition={{ 
              delay: 0.3, 
              duration: 0.4,
              ease: [0.43, 0.13, 0.23, 0.96]
            }}
          >
            {/* "RASHMI AGARWAL" */}
            <motion.h1
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#fae6e6] mb-2 tracking-wide"
              style={{ fontFamily: 'var(--font-outfit)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.3 }}
            >
              RASHMI AGARWAL
            </motion.h1>

            {/* Gold Decorative Line */}
            <motion.div
              className="h-[2px] bg-[#db2579] mx-auto mb-3"
              initial={{ width: 0 }}
              animate={{ width: '120px' }}
              transition={{ delay: 0.7, duration: 0.4, ease: 'easeOut' }}
            />

            {/* Page Name */}
            <motion.p
              className="text-lg md:text-xl text-[#fae6e6]/80 uppercase tracking-[0.3em] font-light"
              style={{ fontFamily: 'var(--font-outfit)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.3 }}
            >
              {pageName}
            </motion.p>
          </motion.div>

          {/* Decorative Corner Flourishes */}
          <motion.div
            className="absolute top-8 left-8 w-16 h-16 opacity-20"
            initial={{ opacity: 0, rotate: -45 }}
            animate={{ opacity: 0.2, rotate: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <svg viewBox="0 0 100 100" fill="none" stroke="#db2579" strokeWidth="2">
              <path d="M10 10 L30 10 L30 30" strokeLinecap="round" />
              <path d="M10 10 L10 30 L30 30" strokeLinecap="round" />
            </svg>
          </motion.div>

          <motion.div
            className="absolute bottom-8 right-8 w-16 h-16 opacity-20"
            initial={{ opacity: 0, rotate: 45 }}
            animate={{ opacity: 0.2, rotate: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <svg viewBox="0 0 100 100" fill="none" stroke="#db2579" strokeWidth="2">
              <path d="M90 90 L70 90 L70 70" strokeLinecap="round" />
              <path d="M90 90 L90 70 L70 70" strokeLinecap="round" />
            </svg>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

