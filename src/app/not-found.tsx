'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

/**
 * Custom 404 Not Found Page
 * 
 * Displayed when users navigate to non-existent routes
 * Features elegant design with helpful navigation options
 */

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#fae6e6] flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        {/* Animated 404 Text */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-9xl md:text-[12rem] font-bold text-[#301822] leading-none mb-4">
            404
          </h1>
        </motion.div>

        {/* Decorative Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="h-1 w-32 bg-[#db2579] mx-auto mb-8"
        />

        {/* Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#2d2d2d] mb-4">
            Page Not Found
          </h2>
          <p className="text-lg text-[#2d2d2d]/70 mb-8 max-w-md mx-auto">
            The page you're looking for doesn't exist or has been moved. 
            Let's get you back on track.
          </p>
        </motion.div>

        {/* Navigation Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link href="/">
            <button className="px-8 py-3 bg-[#301822] text-white rounded-full font-medium hover:bg-[#6d0315] transition-colors duration-300 text-sm">
              Go Home
            </button>
          </Link>
          <Link href="/about">
            <button className="px-8 py-3 bg-transparent text-[#2d2d2d] border-2 border-[#2d2d2d]/20 rounded-full font-medium hover:border-[#301822] hover:text-[#301822] transition-all duration-300 text-sm">
              About Rashmi
            </button>
          </Link>
          <Link href="/contact">
            <button className="px-8 py-3 bg-transparent text-[#2d2d2d] border-2 border-[#2d2d2d]/20 rounded-full font-medium hover:border-[#301822] hover:text-[#301822] transition-all duration-300 text-sm">
              Contact
            </button>
          </Link>
        </motion.div>

        {/* Decorative Element */}
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-20 right-20 w-24 h-24 opacity-10 pointer-events-none"
        >
          <svg viewBox="0 0 100 100" fill="#301822">
            <path d="M50 10 L61 35 L88 35 L67 52 L77 77 L50 60 L23 77 L33 52 L12 35 L39 35 Z" />
          </svg>
        </motion.div>

        {/* Another Decorative Element */}
        <motion.div
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-20 left-20 w-20 h-20 opacity-8 pointer-events-none"
        >
          <svg viewBox="0 0 100 100" fill="none" stroke="#db2579" strokeWidth="2">
            <circle cx="50" cy="50" r="40" strokeDasharray="5,5" />
          </svg>
        </motion.div>
      </div>
    </div>
  );
}

