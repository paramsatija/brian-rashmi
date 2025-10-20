"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const awards = [
  {
    id: 1,
    title: "Best NRI Women Entrepreneur Award",
    year: "2019",
    organization: "Global Business Summit",
    description: "Recognized for outstanding contribution to art and entrepreneurship in the Middle East region.",
    icon: "🏆",
    color: "from-[#301822] to-[#db2579]",
  },
  {
    id: 2,
    title: "Asia Pride Award",
    year: "2018",
    organization: "Asia Cultural Forum",
    description: "Honored for promoting Asian art and culture on the international stage.",
    icon: "🌟",
    color: "from-[#db2579] to-[#301822]",
  },
  {
    id: 3,
    title: "UNESCO Art & Letters Award",
    year: "2018",
    organization: "Club for UNESCO of Art & Letters of Achaia",
    description: "Awarded for excellence in artistic achievement and cultural preservation.",
    icon: "🎨",
    color: "from-[#301822] to-[#db2579]",
  },
  {
    id: 4,
    title: "Middle East Female Global Art Award",
    year: "2017",
    organization: "Global Art Forum",
    description: "Finalist recognition for outstanding contribution to contemporary art.",
    icon: "✨",
    color: "from-[#db2579] to-[#301822]",
  },
  {
    id: 5,
    title: "Certificate of Appreciation",
    year: "2023-2024",
    organization: "Ministry of Culture, State of Qatar",
    description: "Official recognition from the Director of the Ministry of Culture for cultural contributions.",
    icon: "📜",
    color: "from-[#301822] to-[#db2579]",
  },
  {
    id: 6,
    title: "QIAF Founder Recognition",
    year: "2018-Present",
    organization: "Qatar International Art Festival",
    description: "Founding and successfully organizing one of Qatar's largest international art events.",
    icon: "🎪",
    color: "from-[#db2579] to-[#301822]",
  },
];

const pressFeatures = [
  {
    id: 1,
    title: "Gulf Times Feature",
    publication: "Gulf Times",
    date: "2023",
    description: "Profile on artistic journey and QIAF success",
    image: "📰",
  },
  {
    id: 2,
    title: "Qatar Tribune",
    publication: "Qatar Tribune",
    date: "2022",
    description: "Interview on Royal Commission project",
    image: "📑",
  },
  {
    id: 3,
    title: "The Peninsula",
    publication: "The Peninsula Qatar",
    date: "2021",
    description: "Feature on silk painting collections",
    image: "📰",
  },
  {
    id: 4,
    title: "Art & Culture Magazine",
    publication: "Middle East Art Monthly",
    date: "2020",
    description: "Cover story on contemporary Asian artists",
    image: "📔",
  },
  {
    id: 5,
    title: "Business Today",
    publication: "Business Today Middle East",
    date: "2019",
    description: "Entrepreneur Award feature article",
    image: "📰",
  },
  {
    id: 6,
    title: "Indian Express",
    publication: "The Indian Express",
    date: "2018",
    description: "NRI achiever spotlight",
    image: "📑",
  },
];

export default function AwardsPress() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, margin: "-100px" });

  return (
    <section className="relative py-16 sm:py-20 md:py-24 bg-[#fae6e6] overflow-hidden">
      {/* Floating Trophy/Award Badges */}
      <motion.div
        className="absolute top-[18%] right-[10%] text-5xl z-10"
        initial={{ opacity: 0, scale: 0, rotate: -180 }}
        animate={{ opacity: 1, scale: 1, rotate: 0, y: [0, -15, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 1 },
          scale: { duration: 0.6, delay: 1, type: "spring" },
          rotate: { duration: 0.8, delay: 1 },
          y: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.3 }
        }}
      >
        🏆
      </motion.div>

      <motion.div
        className="absolute top-[40%] left-[8%] text-5xl z-10"
        initial={{ opacity: 0, scale: 0, rotate: 180 }}
        animate={{ opacity: 1, scale: 1, rotate: 0, y: [0, -12, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 1.3 },
          scale: { duration: 0.6, delay: 1.3, type: "spring" },
          rotate: { duration: 0.8, delay: 1.3 },
          y: { duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1.6 }
        }}
      >
        ✨
      </motion.div>

      <motion.div
        className="absolute bottom-[22%] right-[15%] text-5xl z-10"
        initial={{ opacity: 0, scale: 0, rotate: -180 }}
        animate={{ opacity: 1, scale: 1, rotate: 0, y: [0, 12, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 1.6 },
          scale: { duration: 0.6, delay: 1.6, type: "spring" },
          rotate: { duration: 0.8, delay: 1.6 },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.9 }
        }}
      >
        🎨
      </motion.div>

      {/* Decorative Elements */}
      <motion.div
        className="absolute top-10 left-10 w-20 h-20 opacity-5"
        animate={{ rotate: 360, scale: [1, 1.2, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full text-blue-400">
          <polygon points="50,10 61,35 90,35 68,52 76,80 50,63 24,80 32,52 10,35 39,35" fill="currentColor" />
        </svg>
      </motion.div>

      {/* Scattered Award/Press Image Cards */}
      <motion.div
        className="absolute top-[25%] right-[5%] w-36 h-44 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-500 shadow-xl overflow-hidden z-5"
        initial={{ opacity: 0, rotate: -10, scale: 0 }}
        animate={{ opacity: 0.7, rotate: -10, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.6, type: "spring" }}
        whileHover={{ scale: 1.1, rotate: 0, opacity: 1, zIndex: 20 }}
      >
        <div className="absolute inset-0 flex items-center justify-center text-5xl">🏆</div>
        <div className="absolute bottom-2 left-2 right-2 bg-white/90 rounded px-2 py-1">
          <p className="text-xs font-bold text-gray-800 truncate">Best NRI Award</p>
        </div>
      </motion.div>

      <motion.div
        className="absolute top-[60%] left-[4%] w-40 h-32 rounded-2xl bg-gradient-to-br from-rose-400 to-rose-500 shadow-xl overflow-hidden z-5"
        initial={{ opacity: 0, rotate: 12, scale: 0 }}
        animate={{ opacity: 0.7, rotate: 12, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.8, type: "spring" }}
        whileHover={{ scale: 1.1, rotate: 0, opacity: 1, zIndex: 20 }}
      >
        <div className="absolute inset-0 flex items-center justify-center text-5xl">📰</div>
        <div className="absolute bottom-2 left-2 right-2 bg-white/90 rounded px-2 py-1">
          <p className="text-xs font-bold text-gray-800 truncate">Gulf Times</p>
        </div>
      </motion.div>

      {/* <motion.div
        className="absolute bottom-[28%] right-[8%] w-32 h-40 rounded-2xl bg-gradient-to-br from-teal-400 to-teal-500 shadow-xl overflow-hidden z-5"
        initial={{ opacity: 0, rotate: -15, scale: 0 }}
        animate={{ opacity: 0.7, rotate: -15, scale: 1 }}
        transition={{ duration: 0.8, delay: 1, type: "spring" }}
        whileHover={{ scale: 1.1, rotate: 0, opacity: 1, zIndex: 20 }}
      >
        <div className="absolute inset-0 flex items-center justify-center text-5xl">🌟</div>
        <div className="absolute bottom-2 left-2 right-2 bg-white/90 rounded px-2 py-1">
          <p className="text-xs font-bold text-gray-800 truncate">UNESCO</p>
        </div>
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8" ref={containerRef}>
          <polygon points="50,10 61,35 90,35 68,52 76,80 50,63 24,80 32,52 10,35 39,35" fill="currentColor" />
        </svg>
        </div>
      </motion.div> */}

      <div className="container mx-auto px-4 sm:px-6 md:px-8" ref={containerRef}>
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 sm:mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6">
            <span className="text-gray-900">Awards & </span>
            <motion.span
              className="text-[#301822]"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Recognition
            </motion.span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            Celebrating achievements and milestones that honor dedication to art, entrepreneurship, and cultural excellence.
          </p>
        </motion.div>

        {/* Awards Grid */}
        <div className="mb-16 sm:mb-20 md:mb-24">
          <motion.h3
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-8 sm:mb-12 text-center"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Major Awards
          </motion.h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {awards.map((award, index) => (
              <motion.div
                key={award.id}
                className="group relative h-80 sm:h-96"
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1, type: "spring" }}
              >
                <motion.div
                  className="relative w-full h-full bg-gradient-to-br from-gray-50 to-white rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 sm:p-8 overflow-hidden"
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Subtle gradient overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-blue-50/30 to-purple-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />

                  <div className="relative z-10 h-full flex flex-col justify-between">
                    <div>
                      {/* Icon with Animation */}
                      <motion.div 
                        className="text-5xl sm:text-6xl mb-4"
                        whileHover={{ scale: 1.2, rotate: 10 }}
                        transition={{ duration: 0.3 }}
                      >
                        {award.icon}
                      </motion.div>

                      {/* Title */}
                      <h4 
                        className="text-xl sm:text-2xl font-bold text-gray-800 mb-2" 
                        
                      >
                        {award.title}
                      </h4>

                      {/* Year Badge */}
                      <motion.div
                        className={`inline-block ${award.color} text-white px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold mb-3`}
                        initial={{ scale: 0 }}
                        animate={isInView ? { scale: 1 } : {}}
                        transition={{ duration: 0.4, delay: index * 0.1 + 0.3, type: "spring" }}
                      >
                        {award.year}
                      </motion.div>

                      {/* Organization */}
                      <p className="text-gray-600 font-semibold text-sm sm:text-base mb-3">
                        {award.organization}
                      </p>

                      {/* Description */}
                      <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                        {award.description}
                      </p>
                    </div>

                    {/* Decorative corner */}
                    <div className="absolute top-4 right-4 w-8 h-8 border-2 border-gray-300 rounded-full opacity-20 group-hover:opacity-50 transition-opacity" />
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Press & Publications */}
        <div>
          <motion.h3
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-8 sm:mb-12 text-center"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            Press & Media
          </motion.h3>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {pressFeatures.map((press, index) => (
              <motion.div
                key={press.id}
                className="group"
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1, type: "spring" }}
                whileHover={{ y: -8, scale: 1.03 }}
              >
                <div className="relative bg-gradient-to-br from-gray-50 to-white rounded-xl sm:rounded-2xl shadow-md hover:shadow-xl transition-all p-6 h-full overflow-hidden">
                  {/* Subtle gradient overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-blue-50/20 to-purple-50/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />

                  <div className="relative z-10">
                    {/* Icon with Animation */}
                    <motion.div 
                      className="text-4xl sm:text-5xl mb-4"
                      whileHover={{ scale: 1.15, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      {press.image}
                    </motion.div>

                    <h4 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">
                      {press.title}
                    </h4>
                    <p className="text-gray-600 text-sm sm:text-base font-semibold mb-2">
                      {press.publication}
                    </p>
                    <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                      {press.description}
                    </p>
                    <p className="text-xs text-gray-500 font-medium">{press.date}</p>

                    {/* Decorative corner */}
                    <div className="absolute top-3 right-3 w-6 h-6 border-2 border-gray-300 rounded-full opacity-20 group-hover:opacity-40 transition-opacity" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
