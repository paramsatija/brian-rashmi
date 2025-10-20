'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';

const featuredWorks = [
  {
    id: 1,
    title: 'Royal Abbaya for HH Sheikha Moza',
    image: '/images/qiaf2021/qiaf2021-rashmi-live-painting.jpg',
    bgColor: '#301822',
    rotation: -15,
  },
  {
    id: 2,
    title: 'QIAF 2023',
    image: '/images/feature-photo-4.jpg',
    bgColor: '#db2579',
    rotation: -7.5,
  },
  {
    id: 3,
    title: 'Designer Silk Collection',
    image: '/images/qiaf2019/qiaf2019-live-painting-rashmi.jpg',
    bgColor: '#9B59B6',
    rotation: 0,
  },
  {
    id: 4,
    title: 'Art & Meditation',
    image: '/images/qiaf2024/qiaf2024-panel-discussion-awarding.jpg',
    bgColor: '#3498DB',
    rotation: 7.5,
  },

];

export default function QuickIntroduction() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const [cardSpacing, setCardSpacing] = useState(100);

  useEffect(() => {
    // Handle responsive card spacing
    const updateSpacing = () => {
      if (typeof window !== 'undefined') {
        if (window.innerWidth < 640) {
          setCardSpacing(50); // Mobile - tighter spacing
        } else if (window.innerWidth < 768) {
          setCardSpacing(70); // Tablet
        } else if (window.innerWidth < 1024) {
          setCardSpacing(85); // Small desktop
        } else {
          setCardSpacing(100); // Large desktop
        }
      }
    };

    updateSpacing();
    window.addEventListener('resize', updateSpacing);
    return () => window.removeEventListener('resize', updateSpacing);
  }, []);

  return (
    <section
      ref={ref}
      className="relative py-20 md:py-32 bg-[#fae6e6] overflow-hidden"
    >
      {/* Background decorative elements */}
      <motion.div
        className="absolute top-20 right-10 w-24 h-24 opacity-5"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        <svg viewBox="0 0 100 100" fill="#301822">
          <circle cx="50" cy="50" r="40" />
          <circle cx="50" cy="50" r="25" fill="white" />
        </svg>
      </motion.div>

      <motion.div
        className="absolute bottom-32 left-10 w-20 h-20 opacity-8"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <svg viewBox="0 0 100 100" fill="none" stroke="#db2579" strokeWidth="2">
          <path d="M50 10 L90 90 L10 90 Z" />
        </svg>
      </motion.div>

      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <motion.div
              className="inline-block mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="text-xs uppercase tracking-wider text-[#2d2d2d]/60 font-medium">
                A Journey of Passion & Excellence
              </span>
            </motion.div>

            <motion.h2
              className="text-4xl md:text-5xl lg:text-6xl  text-[#2d2d2d] mb-6 leading-tight"
              style={{ fontFamily: 'var(--font-outfit)' }}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                An Artist,
              </motion.span>
              <motion.span
                className="block text-[#301822]"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                Entrepreneur,
              </motion.span>
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                & Philanthropist
              </motion.span>
            </motion.h2>

            <motion.p
              className="text-[#2d2d2d]/70 text-base md:text-lg leading-relaxed mb-8 max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              Rashmi Agarwal, an Indian expatriate based in Qatar since 2005, is a celebrated 
              entrepreneur, artist, and designer. She is the Founder and Chairperson of MAPS 
              International WLL and has made a remarkable impact on the worlds of business, art, 
              and philanthropy.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <a 
                href="/about"
                className="px-8 py-3 bg-[#301822] text-white rounded-full font-medium hover:bg-[#6d0314] transition-all duration-300 text-sm text-center"
              >
                Explore My Journey
              </a>
              <a 
                href="/portfolio"
                className="px-8 py-3 bg-transparent text-[#2d2d2d] rounded-full font-medium border-2 border-[#2d2d2d]/20 hover:border-[#301822] hover:text-[#301822] transition-all duration-300 text-sm text-center"
              >
                View Portfolio
              </a>
            </motion.div>

            {/* Bottom tagline */}
            <motion.div
              className="mt-12"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <p className="text-sm italic text-[#2d2d2d]/60 " style={{ fontFamily: 'var(--font-outfit)' }}>
                "Give the world the best you have, and the best will come to you."
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column - Cascading Artwork Cards */}
          <motion.div
            className="relative h-[400px] sm:h-[500px] md:h-[600px] order-1 lg:order-2"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative w-full h-full flex items-center justify-center">
              {featuredWorks.map((work, index) => {
                const totalCards = featuredWorks.length;
                const centerOffset = (index - (totalCards - 1) / 2) * cardSpacing; // Dynamic horizontal spread
                const depth = index * 30; // Depth/stacking effect
                const scale = 1 - index * 0.03; // Slight scale reduction for depth
                
                return (
                  <motion.div
                    key={work.id}
                    className="absolute w-[180px] h-[260px] sm:w-[220px] sm:h-[320px] md:w-[280px] md:h-[380px] rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden cursor-pointer"
                    style={{
                      backgroundColor: work.bgColor,
                      zIndex: totalCards - index,
                    }}
                    initial={{
                      x: 0,
                      y: 0,
                      rotate: 0,
                      scale: 0.5,
                      opacity: 0,
                    }}
                    animate={
                      isInView
                        ? {
                            x: centerOffset,
                            y: depth,
                            rotate: work.rotation,
                            scale: scale,
                            opacity: 1,
                          }
                        : {}
                    }
                    whileHover={{
                      scale: 1.05,
                      rotate: 0,
                      y: depth - 30,
                      zIndex: 100,
                      transition: { duration: 0.3 },
                    }}
                    transition={{
                      duration: 0.8,
                      delay: 0.5 + index * 0.15,
                      ease: [0.43, 0.13, 0.23, 0.96],
                    }}
                  >
                    {/* Card content with proper padding */}
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-white/20 to-transparent p-3 sm:p-4 md:p-6">
                      <div className="relative w-full h-full bg-white/20 rounded-xl sm:rounded-2xl overflow-hidden">
                        {/* Image respects the container padding */}
                        <Image
                          src={work.image}
                          alt={work.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 180px, (max-width: 768px) 220px, 280px"
                        />
                        {/* Subtle gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/30" />
                      </div>
                    </div>

                    {/* Floating label above first card */}
                    {index === 0 && (
                      <motion.div
                        className="absolute -top-8 sm:-top-10 md:-top-12 left-1/2 transform -translate-x-1/2 bg-[#301822] text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[10px] sm:text-xs font-medium shadow-lg whitespace-nowrap"
                        initial={{ opacity: 0, y: 10 }}
                        animate={isInView ? { opacity: 1, y: [0, -5, 0] } : {}}
                        transition={{
                          opacity: { duration: 0.6, delay: 1.2 },
                          y: {
                            duration: 2,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: 1.2,
                          },
                        }}
                      >
                        Featured Work
                      </motion.div>
                    )}

                    {/* Floating label below last card */}
                    {index === totalCards - 1 && (
                      <motion.div
                        className="absolute -bottom-8 sm:-bottom-10 md:-bottom-12 right-2 sm:right-4 bg-[#db2579] text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[10px] sm:text-xs font-medium shadow-lg"
                        initial={{ opacity: 0, y: -10 }}
                        animate={isInView ? { opacity: 1, y: [0, 5, 0] } : {}}
                        transition={{
                          opacity: { duration: 0.6, delay: 1.4 },
                          y: {
                            duration: 2,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: 1.4,
                          },
                        }}
                      >
                        2005 - Present
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom decorative line */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#db2579] to-transparent"
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 1, delay: 0.5 }}
      />
    </section>
  );
}
