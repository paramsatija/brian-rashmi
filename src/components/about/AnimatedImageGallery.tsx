"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";

const imageCards = [
  {
    id: 1,
    title: "Rashmi Painting",
    image: "/images/rashmi-painting.jpg",
    bgColor: "#301822",
    emoji: "🎨",
  },
  {
    id: 2,
    title: "QIAF Event",
    image: "/images/qiaf-event.jpg",
    bgColor: "#9B59B6",
    emoji: "🌟",
  },
  {
    id: 3,
    title: "Silk Art",
    image: "/images/silk-art.jpg",
    bgColor: "#3498DB",
    emoji: "👑",
  },
  {
    id: 4,
    title: "Award Ceremony",
    image: "/images/award-ceremony.jpg",
    bgColor: "#FF6B9D",
    emoji: "🏆",
  },
  {
    id: 5,
    title: "Royal Abbaya",
    image: "/images/royal-abbaya.jpg",
    bgColor: "#F39C12",
    emoji: "✨",
  },
  {
    id: 6,
    title: "Art Exhibition",
    image: "/images/exhibition.jpg",
    bgColor: "#16A085",
    emoji: "🎪",
  },
  {
    id: 7,
    title: "Designer Collection",
    image: "/images/designer.jpg",
    bgColor: "#E74C3C",
    emoji: "💎",
  },
];

const floatingBadges = [
  { id: 1, text: "@artist", position: { top: "12%", left: "8%" }, color: "bg-blue-500" },
  { id: 2, text: "@entrepreneur", position: { top: "18%", right: "10%" }, color: "bg-purple-500" },
  { id: 3, text: "@designer", position: { bottom: "25%", left: "12%" }, color: "bg-teal-500" },
  { id: 4, text: "@curator", position: { bottom: "20%", right: "15%" }, color: "bg-rose-500" },
];

export default function AnimatedImageGallery() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, margin: "-150px" });
  const [cardSpacing, setCardSpacing] = useState(160);
  
  // Generate dot positions ONLY on client side to avoid hydration mismatch
  const [dotPositions, setDotPositions] = useState<Array<{ top: string; left: string }>>([]);

  useEffect(() => {
    // Generate random positions for decorative dots (client-side only)
    const positions = Array.from({ length: 12 }, () => ({
      top: `${Math.random() * 80 + 10}%`,
      left: `${Math.random() * 90 + 5}%`,
    }));
    setDotPositions(positions);
  }, []);

  useEffect(() => {
    // Handle responsive card spacing
    const updateSpacing = () => {
      if (window.innerWidth < 640) {
        setCardSpacing(80); // Mobile
      } else if (window.innerWidth < 768) {
        setCardSpacing(110); // Tablet
      } else if (window.innerWidth < 1024) {
        setCardSpacing(140); // Medium screens
      } else {
        setCardSpacing(160); // Desktop
      }
    };

    updateSpacing();
    window.addEventListener('resize', updateSpacing);
    return () => window.removeEventListener('resize', updateSpacing);
  }, []);

  return (
    <section ref={containerRef} className="relative py-16 sm:py-20 md:py-24 bg-[#301822] overflow-hidden" style={{ position: 'relative' }}>
      {/* Floating Username Badges */}
      {floatingBadges.map((badge, index) => (
        <motion.div
          key={badge.id}
          className={`absolute ${badge.color} text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg z-20`}
          style={badge.position}
          initial={{ opacity: 0, scale: 0, rotate: -180 }}
          animate={isInView ? { opacity: 1, scale: 1, rotate: 0, y: [0, -12, 0] } : {}}
          transition={{
            opacity: { duration: 0.6, delay: 0.8 + index * 0.2 },
            scale: { duration: 0.6, delay: 0.8 + index * 0.2, type: "spring", bounce: 0.5 },
            rotate: { duration: 0.8, delay: 0.8 + index * 0.2 },
            y: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: index * 0.3 }
          }}
        >
          {badge.text}
        </motion.div>
      ))}

      {/* Decorative Elements */}
      <motion.div
        className="absolute top-20 right-20 w-24 h-24 opacity-10"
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
        <svg viewBox="0 0 100 100" fill="#301822">
          <path d="M50 10 L61 35 L88 35 L67 52 L77 77 L50 60 L23 77 L33 52 L12 35 L39 35 Z" />
        </svg>
      </motion.div>

      <motion.div
        className="absolute bottom-32 left-24 w-20 h-20 rounded-full bg-[#301822] opacity-5"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        {/* Animated Headline */}
        <motion.div className="text-center mb-12 sm:mb-16 max-w-4xl mx-auto">
          <motion.h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6">
            <motion.span
              className="inline-block text-white mr-3 sm:mr-4"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              A
            </motion.span>
            <motion.span
              className="inline-block text-white mr-3 sm:mr-4"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              Journey
            </motion.span>
            <motion.span
              className="inline-block text-white mr-3 sm:mr-4"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              Through
            </motion.span>
            <motion.span
              className="inline-block text-[#db2579]"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              Art
            </motion.span>
          </motion.h2>
          <motion.p
            className="text-base sm:text-lg text-white/80"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            Celebrating moments of creativity, recognition, and cultural impact
          </motion.p>
        </motion.div>

        {/* Fanned Out Image Cards */}
        <div className="relative h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] flex items-center justify-center">
          <div className="relative w-full max-w-6xl">
            {imageCards.map((card, index) => {
              const totalCards = imageCards.length;
              const middleIndex = (totalCards - 1) / 2;
              const offset = index - middleIndex;
              
              // Calculate rotation and position for fan effect
              const rotation = offset * 6; // Degrees of rotation (reduced for more cards)
              const translateX = offset * cardSpacing; // Responsive horizontal spacing
              const translateY = Math.abs(offset) * 25; // Slight vertical curve
              const scale = 1 - Math.abs(offset) * 0.04; // Slight scale variation
              const zIndex = totalCards - Math.abs(offset); // Center cards on top

              return (
                <motion.div
                  key={card.id}
                  className="absolute left-1/2 top-1/2 w-[140px] h-[200px] sm:w-[180px] sm:h-[260px] md:w-[220px] md:h-[300px] lg:w-[240px] lg:h-[340px] rounded-2xl shadow-2xl overflow-hidden cursor-pointer"
                  style={{
                    backgroundColor: card.bgColor,
                    zIndex,
                    originX: 0.5,
                    originY: 1,
                  }}
                  initial={{
                    x: '-50%',
                    y: '-50%',
                    rotate: 0,
                    scale: 0.8,
                    opacity: 0,
                  }}
                  animate={{
                    x: `calc(-50% + ${translateX}px)`,
                    y: `calc(-50% + ${translateY}px)`,
                    rotate: rotation,
                    scale: scale,
                    opacity: 1,
                  }}
                  whileHover={{
                    scale: 1.15,
                    rotate: 0,
                    y: '-60%',
                    zIndex: 100,
                    transition: { duration: 0.3 },
                  }}
                  transition={{
                    duration: 0.8,
                    delay: 0.9 + index * 0.1,
                    ease: [0.43, 0.13, 0.23, 0.96],
                  }}
                >
                  {/* Card content - placeholder with gradient and emoji */}
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-white/10 to-transparent p-3 sm:p-4 md:p-6">
                    <div className="w-full h-full bg-white/20 rounded-xl flex flex-col items-center justify-center">
                      <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white/90 mb-2 sm:mb-3 md:mb-4">
                        {card.emoji}
                      </div>
                      <div className="text-white/70 text-[10px] sm:text-xs uppercase tracking-wider mb-1">
                        Moments
                      </div>
                      <p className="text-white font-medium text-xs sm:text-sm text-center px-2">
                        {card.title}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Small decorative dots - rendered only after client mount to avoid hydration mismatch */}
        {dotPositions.length > 0 && (
          <div className="absolute inset-0 pointer-events-none">
            {dotPositions.map((position, i) => (
              <motion.div
                key={`dot-${i}`}
                className="absolute w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-[#301822]/20"
                style={position}
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.2, 0.5, 0.2],
                }}
                transition={{
                  duration: 3 + i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Bottom decorative wave */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 opacity-5"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.05 } : {}}
      >
        <svg viewBox="0 0 1200 120" className="w-full h-full" preserveAspectRatio="none">
          <path d="M0,50 Q300,100 600,50 T1200,50 L1200,120 L0,120 Z" fill="currentColor" className="text-[#301822]" />
        </svg>
      </motion.div>
    </section>
  );
}
