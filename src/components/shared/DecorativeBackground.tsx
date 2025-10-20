'use client';

import { motion } from 'framer-motion';

/**
 * DecorativeBackground Component
 * 
 * Reusable decorative SVG elements for background visual interest
 * Used across multiple pages to maintain consistent design language
 * 
 * @param variant - Style variant ('light' for cream bg, 'dark' for burgundy bg)
 * @param elements - Array of element types to display
 */

interface DecorativeBackgroundProps {
  variant?: 'light' | 'dark';
  elements?: Array<'star' | 'paintbrush' | 'sparkles' | 'circles' | 'swirl' | 'lotus' | 'dots' | 'butterfly' | 'needle'>;
}

export default function DecorativeBackground({ 
  variant = 'light',
  elements = ['star', 'sparkles', 'circles', 'butterfly']
}: DecorativeBackgroundProps) {
  // Color scheme based on variant
  const colors = variant === 'light' 
    ? {
        primary: '#301822',
        accent: '#db2579',
        secondary: '#FF6B9D',
        tertiary: '#9B59B6',
        quaternary: '#F39C12',
      }
    : {
        primary: '#ffffff',
        accent: '#db2579',
        secondary: '#FF6B9D',
        tertiary: '#9B59B6',
        quaternary: '#F39C12',
      };

  return (
    <>
      {/* Star decoration - top right */}
      {elements.includes('star') && (
        <motion.div
          className="absolute top-20 right-20 w-24 h-24 opacity-10 md:opacity-20"
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <svg viewBox="0 0 100 100" fill={colors.primary}>
            <path d="M50 10 L61 35 L88 35 L67 52 L77 77 L50 60 L23 77 L33 52 L12 35 L39 35 Z" />
          </svg>
        </motion.div>
      )}

      {/* Paintbrush illustration - top left */}
      {elements.includes('paintbrush') && (
        <motion.div
          className="absolute top-24 left-[10%] w-20 h-20 opacity-15 md:opacity-25"
          animate={{
            rotate: [-5, 5, -5],
            y: [0, -10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg viewBox="0 0 100 100" fill="none" stroke={colors.accent} strokeWidth="2">
            <path d="M20 80 L35 65 L45 75 L30 90 Z" fill={colors.accent} opacity="0.7" />
            <line x1="45" y1="75" x2="80" y2="40" strokeWidth="3" />
            <circle cx="80" cy="40" r="8" fill={variant === 'light' ? colors.primary : colors.primary} />
          </svg>
        </motion.div>
      )}

      {/* Sparkles - scattered (3 sparkles) */}
      {elements.includes('sparkles') && (
        <>
          <motion.div
            className="absolute top-[15%] right-[30%] w-8 h-8"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <svg viewBox="0 0 20 20" fill={colors.secondary}>
              <path d="M10 0 L11 9 L20 10 L11 11 L10 20 L9 11 L0 10 L9 9 Z" />
            </svg>
          </motion.div>

          <motion.div
            className="absolute top-[25%] left-[20%] w-6 h-6"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.4, 0.7, 0.4],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.5,
            }}
          >
            <svg viewBox="0 0 20 20" fill={colors.tertiary}>
              <path d="M10 0 L11 9 L20 10 L11 11 L10 20 L9 11 L0 10 L9 9 Z" />
            </svg>
          </motion.div>

          <motion.div
            className="absolute bottom-[30%] right-[25%] w-7 h-7"
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1,
            }}
          >
            <svg viewBox="0 0 20 20" fill={colors.quaternary}>
              <path d="M10 0 L11 9 L20 10 L11 11 L10 20 L9 11 L0 10 L9 9 Z" />
            </svg>
          </motion.div>
        </>
      )}

      {/* Hand-drawn circle doodles */}
      {elements.includes('circles') && (
        <motion.div
          className="absolute bottom-[25%] left-[12%] w-16 h-16 opacity-20 md:opacity-30"
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <svg viewBox="0 0 100 100" fill="none" stroke={variant === 'light' ? colors.primary : colors.primary} strokeWidth="2">
            <circle cx="50" cy="50" r="40" strokeDasharray="5,5" />
            <circle cx="50" cy="50" r="30" strokeDasharray="3,3" opacity="0.6" />
          </svg>
        </motion.div>
      )}

      {/* Abstract swirl - bottom right */}
      {elements.includes('swirl') && (
        <motion.div
          className="absolute bottom-20 right-[15%] w-20 h-20 opacity-15 md:opacity-25"
          animate={{
            rotate: [0, -360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <svg viewBox="0 0 100 100" fill="none" stroke={colors.tertiary} strokeWidth="2.5">
            <path d="M50 10 Q70 30 50 50 Q30 70 50 90" strokeLinecap="round" />
            <path d="M50 10 Q30 30 50 50 Q70 70 50 90" strokeLinecap="round" opacity="0.6" />
          </svg>
        </motion.div>
      )}

      {/* Lotus/flower doodle - top center */}
      {elements.includes('lotus') && (
        <motion.div
          className="absolute top-[12%] left-[45%] w-16 h-16 opacity-12"
          animate={{
            scale: [1, 1.15, 1],
            rotate: [0, 5, 0, -5, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg viewBox="0 0 100 100" fill="none">
            <ellipse cx="50" cy="60" rx="12" ry="20" fill={colors.tertiary} opacity="0.3" />
            <ellipse cx="50" cy="60" rx="12" ry="20" fill={colors.tertiary} opacity="0.3" transform="rotate(60 50 60)" />
            <ellipse cx="50" cy="60" rx="12" ry="20" fill={colors.tertiary} opacity="0.3" transform="rotate(120 50 60)" />
            <ellipse cx="50" cy="60" rx="12" ry="20" fill={colors.secondary} opacity="0.4" transform="rotate(30 50 60)" />
            <ellipse cx="50" cy="60" rx="12" ry="20" fill={colors.secondary} opacity="0.4" transform="rotate(90 50 60)" />
            <ellipse cx="50" cy="60" rx="12" ry="20" fill={colors.secondary} opacity="0.4" transform="rotate(150 50 60)" />
            <circle cx="50" cy="60" r="5" fill={colors.accent} opacity="0.6" />
          </svg>
        </motion.div>
      )}

      {/* Decorative dots pattern */}
      {elements.includes('dots') && (
        <motion.div
          className="absolute top-[55%] right-[10%] opacity-20"
          animate={{
            y: [0, -15, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg width="40" height="60" viewBox="0 0 40 60">
            <circle cx="10" cy="10" r="3" fill={colors.quaternary} />
            <circle cx="30" cy="10" r="3" fill={colors.primary} />
            <circle cx="20" cy="25" r="3" fill={colors.tertiary} />
            <circle cx="10" cy="40" r="3" fill={colors.secondary} />
            <circle cx="30" cy="40" r="3" fill={colors.accent} />
            <circle cx="20" cy="55" r="3" fill={colors.primary} />
          </svg>
        </motion.div>
      )}

      {/* Animated butterfly decoration */}
      {elements.includes('butterfly') && (
        <>
          <motion.div
            className="absolute bottom-[15%] left-[8%] w-20 h-20 opacity-25"
            animate={{
              x: [0, 100, 200, 100, 0],
              y: [0, -50, -30, -60, 0],
              rotate: [0, 90, 180, 270, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <svg viewBox="0 0 100 100" fill="none">
              <ellipse cx="50" cy="30" rx="15" ry="20" fill={colors.secondary} opacity="0.6" />
              <ellipse cx="50" cy="70" rx="15" ry="20" fill={colors.secondary} opacity="0.6" />
              <ellipse cx="30" cy="30" rx="20" ry="25" fill={colors.tertiary} opacity="0.5" />
              <ellipse cx="70" cy="30" rx="20" ry="25" fill={colors.tertiary} opacity="0.5" />
              <line x1="50" y1="10" x2="50" y2="90" stroke={colors.primary} strokeWidth="3" />
              <circle cx="50" cy="50" r="4" fill={colors.accent} />
            </svg>
          </motion.div>

          {/* Additional floating butterfly */}
          <motion.div
            className="absolute top-[35%] right-[5%] w-16 h-16 opacity-20"
            animate={{
              x: [0, -80, -40, -100, 0],
              y: [0, 40, 20, 50, 0],
              rotate: [0, -90, -180, -270, -360],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 2,
            }}
          >
            <svg viewBox="0 0 100 100" fill="none">
              <ellipse cx="50" cy="30" rx="12" ry="16" fill={colors.quaternary} opacity="0.6" />
              <ellipse cx="50" cy="70" rx="12" ry="16" fill={colors.quaternary} opacity="0.6" />
              <ellipse cx="32" cy="30" rx="16" ry="20" fill="#3498DB" opacity="0.5" />
              <ellipse cx="68" cy="30" rx="16" ry="20" fill="#3498DB" opacity="0.5" />
              <line x1="50" y1="15" x2="50" y2="85" stroke={colors.primary} strokeWidth="2.5" />
            </svg>
          </motion.div>
        </>
      )}

      {/* Needle and thread illustration */}
      {elements.includes('needle') && (
        <motion.div
          className="absolute top-[60%] left-[6%] w-20 h-20 opacity-20"
          animate={{
            x: [0, 5, 0],
            y: [0, -5, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg viewBox="0 0 100 100" fill="none" stroke={colors.secondary} strokeWidth="2">
            <line x1="20" y1="80" x2="60" y2="40" strokeWidth="1.5" strokeDasharray="2,2" />
            <path d="M60 40 L70 30 L75 35 L65 45 Z" fill={variant === 'light' ? colors.primary : '#ffffff'} opacity="0.6" />
            <circle cx="72.5" cy="32.5" r="1.5" fill={colors.accent} />
          </svg>
        </motion.div>
      )}
    </>
  );
}

