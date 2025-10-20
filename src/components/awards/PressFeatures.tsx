"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const pressFeatures = [
  {
    id: 1,
    title: "HuffMag Feature",
    image: "/images/awards-features-recognition/Huffmag-feature.jpg",
    publication: "HuffMag International",
    year: "2024",
    description: "Exclusive feature on entrepreneurial journey and artistic excellence",
    category: "Magazine Feature",
    bgGradient: "from-[#301822] to-[#db2579]",
  },
];

export default function PressFeatures() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, margin: "-100px" });

  return (
    <section ref={containerRef} className="relative py-16 sm:py-20 md:py-24 bg-[#301822] overflow-hidden">
      {/* Floating Press Icons */}
      <motion.div
        className="absolute top-[18%] right-[10%] text-5xl z-10 hidden md:block"
        initial={{ opacity: 0, scale: 0, rotate: -180 }}
        animate={{ opacity: 1, scale: 1, rotate: 0, y: [0, -15, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 1 },
          scale: { duration: 0.6, delay: 1, type: "spring" },
          rotate: { duration: 0.8, delay: 1 },
          y: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.3 }
        }}
      >
        📰
      </motion.div>

      <motion.div
        className="absolute top-[40%] left-[8%] text-5xl z-10 hidden md:block"
        initial={{ opacity: 0, scale: 0, rotate: 180 }}
        animate={{ opacity: 1, scale: 1, rotate: 0, y: [0, -12, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 1.3 },
          scale: { duration: 0.6, delay: 1.3, type: "spring" },
          rotate: { duration: 0.8, delay: 1.3 },
          y: { duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1.6 }
        }}
      >
        📑
      </motion.div>

      <motion.div
        className="absolute bottom-[22%] right-[15%] text-5xl z-10 hidden md:block"
        initial={{ opacity: 0, scale: 0, rotate: -180 }}
        animate={{ opacity: 1, scale: 1, rotate: 0, y: [0, 12, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 1.6 },
          scale: { duration: 0.6, delay: 1.6, type: "spring" },
          rotate: { duration: 0.8, delay: 1.6 },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.9 }
        }}
      >
        📔
      </motion.div>

      {/* Decorative Elements */}
      <motion.div
        className="absolute top-10 left-10 w-20 h-20 opacity-5 hidden lg:block"
        animate={{ rotate: 360, scale: [1, 1.2, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full text-blue-400">
          <polygon points="50,10 61,35 90,35 68,52 76,80 50,63 24,80 32,52 10,35 39,35" fill="currentColor" />
        </svg>
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        {/* Section Header - Katara Style */}
        <motion.div className="text-center mb-16 sm:mb-20 max-w-5xl mx-auto">
          {/* Subtitle */}
          <motion.div
            className="mb-6"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-sm font-medium tracking-[0.2em] text-[#db2579] uppercase">
              Media Coverage
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.h2 className="text-5xl sm:text-6xl md:text-7xl font-light mb-8 tracking-tight leading-none">
            <motion.span
              className="text-[#fae6e6] block mb-2 font-light"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Press &
            </motion.span>
            <motion.span
              className="text-[#db2579] block font-normal"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Publications
            </motion.span>
          </motion.h2>

          {/* Elegant Divider */}
          <motion.div
            className="flex items-center justify-center gap-4 mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-[#fae6e6]" />
            <div className="w-2 h-2 rounded-full bg-[#db2579]" />
            <div className="w-32 h-[1px] bg-gradient-to-r from-[#fae6e6] to-[#db2579]" />
            <div className="w-2 h-2 rounded-full bg-[#fae6e6]" />
            <div className="w-16 h-[1px] bg-gradient-to-r from-[#db2579] to-transparent" />
          </motion.div>

          {/* Description */}
          <motion.p
            className="text-lg text-[#fae6e6]/80 max-w-3xl mx-auto leading-relaxed font-light"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Featured in prestigious publications and media outlets worldwide
          </motion.p>
        </motion.div>

        {/* Katara-style Press Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-20">
          {pressFeatures.map((press, index) => (
            <motion.div
              key={press.id}
              className="group relative overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
            >
              {/* Katara-style Card Container */}
              <div className="relative bg-[#fae6e6] overflow-hidden transition-all duration-700 group-hover:shadow-2xl group-hover:shadow-[#fae6e6]/20">
                {/* Press Image */}
                <div className="relative h-64 sm:h-80 overflow-hidden">
                  <Image
                    src={press.image}
                    alt={press.title}
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  
                  {/* Elegant Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#301822]/90 via-[#301822]/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700" />
                  
                  {/* Year Badge */}
                  <div className="absolute top-4 right-4 bg-[#301822] text-[#fae6e6] px-3 py-1.5 text-sm font-medium tracking-wide shadow-lg">
                    {press.year}
                  </div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 bg-[#db2579] text-[#2d2d2d] px-3 py-1.5 text-xs font-medium tracking-widest uppercase shadow-lg">
                    {press.category}
                  </div>

                  {/* Hover Read Icon */}
                  <motion.div
                    className="absolute bottom-4 right-4 w-12 h-12 bg-[#fae6e6]/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 shadow-lg"
                    whileHover={{ scale: 1.1, rotate: 15 }}
                  >
                    <svg className="w-5 h-5 text-[#301822]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </motion.div>
                </div>

                {/* Content Section - Katara Style */}
                <div className="p-6 sm:p-8 relative">
                  {/* Subtle Background Pattern */}
                  <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
                    <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTIwIDIuNUwyNS45ODA4IDE0LjAxOTJMMzcuNSAyMEwyNS45ODA4IDI1Ljk4MDhMMjAgMzcuNUwxNC4wMTkyIDI1Ljk4MDhMMi41IDIwTDE0LjAxOTIgMTQuMDE5MkwyMCAyLjVaIiBmaWxsPSIjNGMwMjBmIi8+Cjwvc3ZnPgo=')] opacity-30" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d] mb-3 leading-tight group-hover:text-[#301822] transition-colors duration-500">
                    {press.title}
                  </h3>

                  {/* Publication */}
                  <p className="text-[#301822] font-medium mb-4 tracking-wide text-sm">
                    {press.publication}
                  </p>

                  {/* Description */}
                  <p className="text-[#2d2d2d]/70 leading-relaxed font-light text-sm mb-6">
                    {press.description}
                  </p>

                  {/* Elegant Button */}
                  <motion.button
                    className="inline-flex items-center gap-2 text-[#301822] font-medium text-sm tracking-wide hover:gap-3 transition-all duration-300 group-hover:text-[#db2579]"
                    whileHover={{ x: 5 }}
                  >
                    Read Article
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
                

        {/* Additional Recognition Section */}
        <motion.div
          className="mt-16 sm:mt-20 text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <motion.div 
            className="relative bg-gradient-to-br from-[#db2579] via-[#C4A035] to-[#B39130] p-8 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden"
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

            <motion.p 
              className="text-lg sm:text-xl md:text-2xl text-[#301822] font-medium leading-relaxed relative z-10"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
            >
              "These accolades are not just personal achievements but a testament to the power of art, dedication, and the belief that we can make a meaningful difference in the world."
            </motion.p>

            <motion.div
              className="mt-6 text-[#301822]/70 text-sm font-medium"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              — Rashmi Agarwal
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative dots */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={`dot-${i}`}
            className="absolute w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-[#301822]/20"
            style={{
              top: `${Math.random() * 80 + 10}%`,
              left: `${Math.random() * 90 + 5}%`,
            }}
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
    </section>
  );
}
