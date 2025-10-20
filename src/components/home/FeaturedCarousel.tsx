'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Link from 'next/link';

/**
 * FeaturedCarousel Component
 * 
 * Showcases major achievements in a rotating carousel format:
 * - Left side: Animated text sequence ("Gateway to artist people")
 * - Right side: Interactive achievement cards with metrics and details
 * - Auto-rotates every 5 seconds through 3 key achievements
 * - Rich decorative background elements for visual interest
 * 
 * Design inspired by Apple's product showcase style
 */

// Featured achievements displayed in the carousel
// Each achievement has unique color, metric, and call-to-action
const achievements = [
  {
    id: 1,
    title: 'Qatar International Art Festival',
    subtitle: 'Founder & Curator',
    metric: '300+',
    metricLabel: 'Artists',
    detail: '65+ Countries',
    color: '#301822',
    link: '/portfolio/qiaf',
  },
  {
    id: 2,
    title: 'Royal Commission',
    subtitle: 'HH Sheikha Moza bint Nasser',
    metric: '2019',
    metricLabel: 'Qatar Sports Day',
    detail: 'Custom Abbaya Design',
    color: '#9B59B6',
    link: '/portfolio/royal-projects',
  },
  {
    id: 3,
    title: 'Best NRI Entrepreneur',
    subtitle: 'International Recognition',
    metric: '2019',
    metricLabel: 'Award Winner',
    detail: 'Women Excellence',
    color: '#F39C12',
    link: '/recognition',
  },
];

export default function FeaturedCarousel() {
  // Animation stage controls the sequential text fade effect (0-8 stages, 600ms each)
  // Creates the "Gateway to artist people" word-by-word animation
  const [animationStage, setAnimationStage] = useState(0);
  
  // Currently displayed achievement index (cycles 0-2)
  const [currentAchievement, setCurrentAchievement] = useState(0);

  // Text animation sequence: cycles through 9 stages every 600ms
  // Stage progression creates fade in/out effect for each word
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationStage((prev) => (prev + 1) % 9); // 9 stages total
    }, 600); // 600ms per stage

    return () => clearInterval(interval);
  }, []);

  // Achievement carousel: auto-rotates every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAchievement((prev) => (prev + 1) % achievements.length);
    }, 5000); // 5 seconds per achievement

    return () => clearInterval(interval);
  }, []);

  const currentData = achievements[currentAchievement];

  return (
    <section className="relative h-screen py-12 px-4 md:px-8 bg-[#301822] flex items-center justify-center overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-[#db2579]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#301822]/5 rounded-full blur-3xl" />

      {/* Star decoration - top right */}
      <motion.div
        className="absolute top-16 right-[15%] w-24 h-24 opacity-20"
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
        <svg viewBox="0 0 100 100" fill="#db2579">
          <path d="M50 10 L61 35 L88 35 L67 52 L77 77 L50 60 L23 77 L33 52 L12 35 L39 35 Z" />
        </svg>
      </motion.div>

      {/* Paintbrush illustration - top left */}
      <motion.div
        className="absolute top-24 left-[10%] w-20 h-20 opacity-25"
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
        <svg viewBox="0 0 100 100" fill="none" stroke="#db2579" strokeWidth="2">
          <path d="M20 80 L35 65 L45 75 L30 90 Z" fill="#db2579" opacity="0.7" />
          <line x1="45" y1="75" x2="80" y2="40" strokeWidth="3" />
          <circle cx="80" cy="40" r="8" fill="#ffffff" />
        </svg>
      </motion.div>

      {/* Sparkles - scattered */}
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
        <svg viewBox="0 0 20 20" fill="#FF6B9D">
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
        <svg viewBox="0 0 20 20" fill="#9B59B6">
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
        <svg viewBox="0 0 20 20" fill="#F39C12">
          <path d="M10 0 L11 9 L20 10 L11 11 L10 20 L9 11 L0 10 L9 9 Z" />
        </svg>
      </motion.div>

      {/* Hand-drawn circle doodles */}
      <motion.div
        className="absolute bottom-[25%] left-[12%] w-16 h-16 opacity-30"
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        <svg viewBox="0 0 100 100" fill="none" stroke="#ffffff" strokeWidth="2">
          <circle cx="50" cy="50" r="40" strokeDasharray="5,5" />
          <circle cx="50" cy="50" r="30" strokeDasharray="3,3" opacity="0.6" />
        </svg>
      </motion.div>

      {/* Abstract swirl - bottom right */}
      <motion.div
        className="absolute bottom-20 right-[15%] w-20 h-20 opacity-25"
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
        <svg viewBox="0 0 100 100" fill="none" stroke="#9B59B6" strokeWidth="2.5">
          <path d="M50 10 Q70 30 50 50 Q30 70 50 90" strokeLinecap="round" />
          <path d="M50 10 Q30 30 50 50 Q70 70 50 90" strokeLinecap="round" opacity="0.6" />
        </svg>
      </motion.div>

      {/* Lotus/flower doodle - top center */}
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
          <ellipse cx="50" cy="60" rx="12" ry="20" fill="#9B59B6" opacity="0.3" />
          <ellipse cx="50" cy="60" rx="12" ry="20" fill="#9B59B6" opacity="0.3" transform="rotate(60 50 60)" />
          <ellipse cx="50" cy="60" rx="12" ry="20" fill="#9B59B6" opacity="0.3" transform="rotate(120 50 60)" />
          <ellipse cx="50" cy="60" rx="12" ry="20" fill="#FF6B9D" opacity="0.4" transform="rotate(30 50 60)" />
          <ellipse cx="50" cy="60" rx="12" ry="20" fill="#FF6B9D" opacity="0.4" transform="rotate(90 50 60)" />
          <ellipse cx="50" cy="60" rx="12" ry="20" fill="#FF6B9D" opacity="0.4" transform="rotate(150 50 60)" />
          <circle cx="50" cy="60" r="5" fill="#db2579" opacity="0.6" />
        </svg>
      </motion.div>

      {/* Decorative dots pattern */}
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
          <circle cx="10" cy="10" r="3" fill="#F39C12" />
          <circle cx="30" cy="10" r="3" fill="#301822" />
          <circle cx="20" cy="25" r="3" fill="#9B59B6" />
          <circle cx="10" cy="40" r="3" fill="#FF6B9D" />
          <circle cx="30" cy="40" r="3" fill="#db2579" />
          <circle cx="20" cy="55" r="3" fill="#301822" />
        </svg>
      </motion.div>

      {/* Animated butterfly decoration */}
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
          <ellipse cx="50" cy="30" rx="15" ry="20" fill="#FF6B9D" opacity="0.6" />
          <ellipse cx="50" cy="70" rx="15" ry="20" fill="#FF6B9D" opacity="0.6" />
          <ellipse cx="30" cy="30" rx="20" ry="25" fill="#9B59B6" opacity="0.5" />
          <ellipse cx="70" cy="30" rx="20" ry="25" fill="#9B59B6" opacity="0.5" />
          <line x1="50" y1="10" x2="50" y2="90" stroke="#301822" strokeWidth="3" />
          <circle cx="50" cy="50" r="4" fill="#db2579" />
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
          <ellipse cx="50" cy="30" rx="12" ry="16" fill="#F39C12" opacity="0.6" />
          <ellipse cx="50" cy="70" rx="12" ry="16" fill="#F39C12" opacity="0.6" />
          <ellipse cx="32" cy="30" rx="16" ry="20" fill="#3498DB" opacity="0.5" />
          <ellipse cx="68" cy="30" rx="16" ry="20" fill="#3498DB" opacity="0.5" />
          <line x1="50" y1="15" x2="50" y2="85" stroke="#301822" strokeWidth="2.5" />
        </svg>
      </motion.div>

      {/* Needle and thread illustration */}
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
        <svg viewBox="0 0 100 100" fill="none" stroke="#FF6B9D" strokeWidth="2">
          <line x1="20" y1="80" x2="60" y2="40" strokeWidth="1.5" strokeDasharray="2,2" />
          <path d="M60 40 L70 30 L75 35 L65 45 Z" fill="#ffffff" opacity="0.6" />
          <circle cx="72.5" cy="32.5" r="1.5" fill="#db2579" />
        </svg>
      </motion.div>

      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Animated Text */}
          <div className="relative">
            {/* Small Label */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <span className="text-sm font-medium tracking-[0.3em] text-white/60 uppercase">
                Class by Rashmi Agarwal
              </span>
            </motion.div>

            {/* Main Animated Text */}
            <div className="space-y-1">
              {/* Gateway */}
              <motion.div
                animate={{
                  opacity: animationStage >= 8 ? 0 : animationStage >= 1 ? 1 : 0.2,
                  y: animationStage >= 8 ? -20 : 0,
                }}
                transition={{ duration: 0.5 }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight"
                style={{
                  fontFamily: 'var(--font-sans)',
                  color: animationStage === 1 ? '#ffffff' : '#e5e5e5',
                }}
              >
                Gateway
              </motion.div>

              {/* to */}
              <motion.div
                animate={{
                  opacity: animationStage >= 7 ? 0 : animationStage >= 2 ? 1 : 0.3,
                  y: animationStage >= 7 ? -20 : 0,
                }}
                transition={{ duration: 0.5 }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight"
                style={{
                  fontFamily: 'var(--font-sans)',
                  color: animationStage === 2 ? '#d4d4d4' : '#a0a0a0',
                }}
              >
                to
              </motion.div>

              {/* artist */}
              <motion.div
                animate={{
                  opacity: animationStage >= 6 ? 0 : animationStage >= 3 ? 1 : 0.3,
                  y: animationStage >= 6 ? -20 : 0,
                }}
                transition={{ duration: 0.5 }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight"
                style={{
                  fontFamily: 'var(--font-sans)',
                  color: animationStage === 3 ? '#ffffff' : '#a0a0a0',
                }}
              >
                artist
              </motion.div>

              {/* people. */}
              <motion.div
                animate={{
                  opacity: animationStage >= 5 ? 0 : animationStage >= 4 ? 1 : 0.3,
                  y: animationStage >= 5 ? -20 : 0,
                }}
                transition={{ duration: 0.5 }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight"
                style={{
                  fontFamily: 'var(--font-sans)',
                  color: animationStage === 4 ? '#d4d4d4' : '#909090',
                }}
              >
                people.
              </motion.div>
            </div>

            {/* Watch Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-6"
            >
              <Link
                href="#achievements"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#fae6e6] text-[#301822] rounded-full font-medium hover:bg-[#E8DFC0] transition-colors duration-300 shadow-lg"
              >
                Explore
              </Link>
            </motion.div>

            {/* Floating Badge */}
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [-2, 2, -2],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 right-0 lg:right-[-50px] bg-[#fae6e6] text-[#301822] px-6 py-3 rounded-full text-sm font-medium shadow-lg"
            >
              @rashmi
            </motion.div>
          </div>

          {/* Right Side - Achievement Card */}
          <motion.div
            key={currentAchievement}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <motion.div
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="relative bg-gradient-to-br from-white to-[#fae6e6] rounded-[40px] overflow-hidden shadow-2xl p-8 border border-[#2d2d2d]/5"
            >
              {/* Background Image Placeholder */}
              <div 
                className="absolute inset-0 opacity-10"
                style={{
                  background: `linear-gradient(135deg, ${currentData.color}20, ${currentData.color}05)`,
                }}
              />

              {/* Content */}
              <div className="relative z-10">
                {/* Metric Circle */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", duration: 0.8 }}
                  className="mb-6"
                >
                  <div 
                    className="inline-flex items-center justify-center w-24 h-24 rounded-full"
                    style={{
                      background: `linear-gradient(135deg, ${currentData.color}, ${currentData.color}dd)`,
                    }}
                  >
                    <div className="text-center text-white">
                      <div className="text-2xl font-bold">{currentData.metric}</div>
                      <div className="text-[10px] opacity-90">{currentData.metricLabel}</div>
                    </div>
                  </div>
                </motion.div>

                {/* Title */}
                <motion.h3
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-2xl md:text-3xl font-serif text-[#2d2d2d] mb-2 leading-tight"
                >
                  {currentData.title}
                </motion.h3>

                {/* Subtitle */}
                <motion.p
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-base text-[#2d2d2d]/70 mb-1"
                >
                  {currentData.subtitle}
                </motion.p>

                {/* Detail */}
                <motion.p
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-sm text-[#2d2d2d]/60 mb-6"
                >
                  {currentData.detail}
                </motion.p>

                {/* Learn More Button */}
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <Link
                    href={currentData.link}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 group"
                    style={{
                      backgroundColor: currentData.color,
                      color: 'white',
                    }}
                  >
                    Learn More
                    <motion.svg
                      width="16"
                      height="16"
                      viewBox="0 0 20 20"
                      fill="none"
                      className="group-hover:translate-x-1 transition-transform"
                    >
                      <path
                        d="M4 10H16M16 10L11 5M16 10L11 15"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </motion.svg>
                  </Link>
                </motion.div>
              </div>

              {/* Decorative Corner Doodle */}
              <div className="absolute bottom-6 right-6 opacity-10">
                <svg width="60" height="60" viewBox="0 0 100 100" fill="none">
                  <path
                    d="M50 10C50 10 80 25 80 50C80 75 50 90 50 90C50 90 20 75 20 50C20 25 50 10 50 10Z"
                    stroke={currentData.color}
                    strokeWidth="2"
                    strokeDasharray="5 5"
                  />
                </svg>
              </div>

              {/* Color Dots Indicator (matching reference) */}
              <div className="absolute top-6 left-6 flex gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-md" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500 shadow-md" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-md" />
              </div>
            </motion.div>

            {/* Navigation Dots */}
            <div className="flex justify-center gap-3 mt-6">
              {achievements.map((achievement, index) => (
                <button
                  key={achievement.id}
                  onClick={() => setCurrentAchievement(index)}
                  className="relative group"
                  aria-label={`View ${achievement.title}`}
                >
                  <motion.div
                    whileHover={{ scale: 1.3 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      currentAchievement === index ? 'opacity-100' : 'opacity-30'
                    }`}
                    style={{
                      backgroundColor: achievement.color,
                    }}
                  />
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Floating Cards Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-12 flex justify-center gap-3 flex-wrap"
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              whileHover={{ y: -5 }}
              onClick={() => setCurrentAchievement(index)}
              className="cursor-pointer px-4 py-2 rounded-full text-xs font-medium transition-all duration-300"
              style={{
                backgroundColor: currentAchievement === index ? achievement.color : '#fae6e6',
                color: currentAchievement === index ? 'white' : achievement.color,
                border: `2px solid ${achievement.color}`,
              }}
            >
              {achievement.subtitle}
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Additional Floating Element */}
      <motion.div
        className="absolute top-[40%] right-[8%] hidden xl:block"
        animate={{
          y: [0, 20, 0],
          rotate: [0, 5, -5, 0],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="bg-yellow-400 rounded-xl p-3 shadow-xl transform rotate-6">
          <div className="w-20 h-24 bg-orange-200 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <div className="text-xl font-bold text-orange-800">Art</div>
              <div className="text-[10px] text-orange-600">Gallery</div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
