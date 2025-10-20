"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const philosophyPoints = [
  {
    id: 1,
    icon: "🧘‍♀️",
    title: "Art as Meditation",
    description: "Creativity and painting represent meditation and are very near to God and Nature. Through art, I find peace and connect with the divine.",
    gradient: "from-[#301822] to-[#db2579]",
  },
  {
    id: 2,
    icon: "🌟",
    title: "Overcoming Challenges",
    description: "I believe that difficulties are steppingstones towards something greater. Every challenge is an opportunity for growth and transformation.",
    gradient: "from-[#db2579] to-[#301822]",
  },
  {
    id: 3,
    icon: "💫",
    title: "Spreading Joy",
    description: "My distinctive personal style emanates joy and peace. I strive to create art that uplifts and inspires everyone who encounters it.",
    gradient: "from-[#301822] to-[#db2579]",
  },
  {
    id: 4,
    icon: "🌍",
    title: "Cultural Bridge",
    description: "Art transcends boundaries and languages. Through my work, I aim to bridge cultures and bring people together in celebration of creativity.",
    gradient: "from-[#db2579] to-[#301822]",
  },
];

export default function Philosophy() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, margin: "-100px" });

  return (
    <section className="relative py-16 sm:py-20 md:py-24 bg-[#fae6e6] overflow-hidden" style={{ position: 'relative' }}>
      {/* Floating Icon Badges */}
      <motion.div
        className="absolute top-[15%] right-[12%] text-5xl z-10"
        initial={{ opacity: 0, scale: 0, rotate: -180 }}
        animate={{ opacity: 1, scale: 1, rotate: 0, y: [0, -15, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 1.2 },
          scale: { duration: 0.6, delay: 1.2, type: "spring" },
          rotate: { duration: 0.8, delay: 1.2 },
          y: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }
        }}
      >
        🧘‍♀️
      </motion.div>

      <motion.div
        className="absolute top-[35%] left-[10%] text-5xl z-10"
        initial={{ opacity: 0, scale: 0, rotate: 180 }}
        animate={{ opacity: 1, scale: 1, rotate: 0, y: [0, -12, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 1.5 },
          scale: { duration: 0.6, delay: 1.5, type: "spring" },
          rotate: { duration: 0.8, delay: 1.5 },
          y: { duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1.8 }
        }}
      >
        🌟
      </motion.div>

      <motion.div
        className="absolute bottom-[20%] right-[8%] text-5xl z-10"
        initial={{ opacity: 0, scale: 0, rotate: -180 }}
        animate={{ opacity: 1, scale: 1, rotate: 0, y: [0, 12, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 1.8 },
          scale: { duration: 0.6, delay: 1.8, type: "spring" },
          rotate: { duration: 0.8, delay: 1.8 },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }
        }}
      >
        💫
      </motion.div>

      {/* Animated Mandala Background */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 sm:w-[500px] sm:h-[500px] md:w-[600px] md:h-[600px] opacity-3 pointer-events-none"
        animate={{ rotate: 360, scale: [1, 1.05, 1] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 200 200" className="w-full h-full text-gray-300">
          {/* Mandala Pattern */}
          <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="100" cy="100" r="50" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="100" cy="100" r="30" fill="none" stroke="currentColor" strokeWidth="1" />
          {[...Array(12)].map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            // Round to 2 decimal places to prevent hydration mismatch
            const x1 = Math.round((100 + 30 * Math.cos(angle)) * 100) / 100;
            const y1 = Math.round((100 + 30 * Math.sin(angle)) * 100) / 100;
            const x2 = Math.round((100 + 90 * Math.cos(angle)) * 100) / 100;
            const y2 = Math.round((100 + 90 * Math.sin(angle)) * 100) / 100;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1" />;
          })}
        </svg>
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10" ref={containerRef}>
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 sm:mb-16 md:mb-20 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6">
            <span className="text-gray-900">My </span>
            <motion.span
              className="text-[#301822]"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Philosophy
            </motion.span>
          </h2>
          <motion.div
            className="w-20 sm:w-24 h-1 bg-gradient-to-r from-gray-300 via-gray-400 to-gray-300 mx-auto mb-4 sm:mb-6 opacity-50"
            initial={{ width: 0 }}
            animate={isInView ? { width: "6rem" } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
          <p className="text-base sm:text-lg text-[#2d2d2d] italic">
            "Give the world the best you have, and the best will come to you."
          </p>
        </motion.div>

        {/* Philosophy Cards Grid */}
        <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 md:gap-10 max-w-6xl mx-auto">
          {philosophyPoints.map((point, index) => (
            <motion.div
              key={point.id}
              className="group relative"
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15, type: "spring" }}
            >
              <motion.div
                className="relative bg-[#301822] rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* Subtle gradient background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                <div className="relative z-10">
                  {/* Icon with Animation */}
                  <motion.div
                    className="text-5xl sm:text-6xl md:text-7xl mb-4 sm:mb-6"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={isInView ? { scale: 1, rotate: 0 } : {}}
                    transition={{ duration: 0.8, delay: index * 0.15 + 0.3, type: "spring", bounce: 0.6 }}
                    whileHover={{ scale: 1.2, rotate: 10 }}
                  >
                    {point.icon}
                  </motion.div>

                  {/* Title */}
                  <h3
                    className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4"
                    
                  >
                    {point.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                    {point.description}
                  </p>

                  {/* Decorative Corner Element */}
                  <div className="absolute top-4 right-4 w-8 h-8 sm:w-10 sm:h-10 border-2 border-white/20 rounded-full opacity-20 group-hover:opacity-50 transition-opacity group-hover:scale-110 duration-300" />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Quote Section */}
        <motion.div
          className="mt-16 sm:mt-20 md:mt-24 text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <motion.div 
            className="relative bg-gradient-to-br from-slate-700 via-slate-600 to-slate-700 p-8 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            {/* Animated background pattern */}
            <motion.div
              className="absolute inset-0 opacity-10"
              animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              style={{
                backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
                backgroundSize: "30px 30px"
              }}
            />

            {/* Decorative Quote Marks */}
            <motion.div
              className="absolute top-4 left-4 sm:top-6 sm:left-6 text-white/20 text-6xl sm:text-8xl font-serif"
              initial={{ scale: 0, rotate: -45 }}
              animate={isInView ? { scale: 1, rotate: 0 } : {}}
              transition={{ duration: 0.6, delay: 1, type: "spring" }}
            >
              "
            </motion.div>

            <motion.p 
              className="text-lg sm:text-xl md:text-2xl text-white font-medium leading-relaxed relative z-10 italic"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              Art is not just what I do—it's who I am. Through every brushstroke, every design, and every creation, I aim to touch hearts, inspire minds, and celebrate the beauty of our shared humanity.
            </motion.p>

            <motion.div
              className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 text-white/20 text-6xl sm:text-8xl font-serif rotate-180"
              initial={{ scale: 0, rotate: 45 }}
              animate={isInView ? { scale: 1, rotate: 180 } : {}}
              transition={{ duration: 0.6, delay: 1, type: "spring" }}
            >
              "
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Personal Statement */}
        <motion.div
          className="mt-16 sm:mt-20 md:mt-24 max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <div className="bg-white rounded-2xl sm:rounded-3xl p-8 sm:p-10 md:p-12 shadow-2xl border border-[#301822]/10">
            <h3 className="text-3xl sm:text-4xl font-bold text-[#301822] mb-6 text-center">
              "I am not bound by <span className="text-[#db2579]">rules</span>"
            </h3>
            
            <div className="space-y-4 text-[#2d2d2d]/80 leading-relaxed">
              <p>
                I believe in looking at the world as a sustainable and potential creative ecology. As an art entrepreneur, I have travelled miles while residing in Qatar. <span className="font-semibold text-[#301822]">Art is my first love.</span>
              </p>
              
              <p>
                As a designer and an artist, I use all kinds of surface design techniques in my work—dyes, paints, block printing, and materials like textile paint, ink, and fusible web. Since childhood, I have been highly engaged in visual art. <span className="italic">Silk painting to me represents meditation and is very near to God and nature.</span>
              </p>
              
              <p>
                I work on different techniques and different patterns, but all lead to a single common point: <span className="font-semibold text-[#db2579]">ART TO SEE and ART TO FEEL</span>. I believe that art does not exist merely to entertain and gratify; it must edify. It can improve our collective existence by participating in the development of attitudes which can lead eventually to a better society.
              </p>
              
              <p>
                I analyze every design I make to ensure it is the best it can be. Artists need to have an intuition and eye for design that cannot always be taught. To be a successful artist and designer, fashion has to be one's lifestyle. I have always been motivated by the challenge of meeting a tough deadline.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
