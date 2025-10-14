"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const floatingBadges = [
  { id: 1, text: "🏆 Excellence", position: { top: "15%", left: "10%" }, color: "bg-[#4c020f]" },
  { id: 2, text: "✨ Recognition", position: { top: "25%", right: "12%" }, color: "bg-[#D4AF37]" },
  { id: 3, text: "🌟 Achievement", position: { bottom: "30%", left: "8%" }, color: "bg-purple-600" },
  { id: 4, text: "💫 Impact", position: { bottom: "35%", right: "15%" }, color: "bg-blue-600" },
];

export default function AwardsHero() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, margin: "-50px" });

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FDF8F0] via-[#F8F3E8] to-[#FDF8F0] overflow-hidden pt-20 md:pt-24"
    >
      {/* Elegant Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" 
             style={{
               backgroundImage: `radial-gradient(circle at 30% 20%, #4c020f 1px, transparent 1px),
                                radial-gradient(circle at 70% 60%, #D4AF37 1px, transparent 1px),
                                radial-gradient(circle at 20% 80%, #4c020f 1px, transparent 1px)`,
               backgroundSize: '100px 100px, 150px 150px, 80px 80px'
             }}
        />
      </div>

      {/* Floating Achievement Badges - Katara Style */}
      {floatingBadges.map((badge, index) => (
        <motion.div
          key={badge.id}
          className={`absolute ${badge.color} text-white px-6 py-3 rounded-2xl text-sm font-medium shadow-2xl z-20 hidden lg:block backdrop-blur-sm border border-white/20`}
          style={badge.position}
          initial={{ opacity: 0, scale: 0, rotate: -180 }}
          animate={isInView ? { opacity: 1, scale: 1, rotate: 0, y: [0, -15, 0] } : {}}
          transition={{
            opacity: { duration: 0.8, delay: 0.8 + index * 0.2 },
            scale: { duration: 0.8, delay: 0.8 + index * 0.2, type: "spring", bounce: 0.4 },
            rotate: { duration: 1, delay: 0.8 + index * 0.2 },
            y: { duration: 4 + index * 0.5, repeat: Infinity, ease: "easeInOut", delay: index * 0.3 }
          }}
        >
          <div className="flex items-center gap-2">
            <span className="text-xl">{badge.text.split(' ')[0]}</span>
            <span className="font-semibold">{badge.text.split(' ').slice(1).join(' ')}</span>
          </div>
        </motion.div>
      ))}

      {/* Subtle Decorative Elements */}
      <motion.div
        className="absolute top-[15%] right-[8%] text-8xl opacity-5 z-5"
        animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      >
        🏆
      </motion.div>

      <motion.div
        className="absolute bottom-[20%] left-[5%] text-7xl opacity-5 z-5"
        animate={{ rotate: [0, -5, 5, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        ✨
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <div className="text-center max-w-6xl mx-auto">
          {/* Katara-style Header Section */}
          <motion.div
            className="mb-16 sm:mb-20"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
          >
            {/* Subtitle */}
            <motion.div
              className="mb-6"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <span className="text-sm font-medium tracking-[0.2em] text-[#4c020f]/70 uppercase">
                Celebrating Excellence
              </span>
            </motion.div>

            {/* Main Heading - Katara Style */}
            <motion.h1 
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light mb-8 tracking-tight leading-none"
              style={{ fontFamily: 'var(--font-playfair)' }}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <span className="text-[#2d2d2d] block mb-2">Awards &</span>
              <span className="text-[#4c020f] block font-normal">Recognition</span>
            </motion.h1>

            {/* Elegant Divider */}
            <motion.div
              className="flex items-center justify-center gap-4 mb-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-[#4c020f]" />
              <div className="w-2 h-2 rounded-full bg-[#D4AF37]" />
              <div className="w-32 h-[1px] bg-gradient-to-r from-[#4c020f] to-[#D4AF37]" />
              <div className="w-2 h-2 rounded-full bg-[#4c020f]" />
              <div className="w-16 h-[1px] bg-gradient-to-r from-[#D4AF37] to-transparent" />
            </motion.div>

            {/* Description */}
            <motion.p
              className="text-lg sm:text-xl text-[#2d2d2d]/80 max-w-4xl mx-auto leading-relaxed font-light"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              A distinguished collection of international honors recognizing excellence in
              <br className="hidden sm:block" />
              art, entrepreneurship, and cultural leadership across the globe.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
