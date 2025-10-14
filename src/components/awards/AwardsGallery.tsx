"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";

const awardImages = [
  {
    id: 1,
    title: "American Global Business Awards 2025",
    image: "/images/awards-features-recognition/American Global Business Awards 2025.jpg",
    year: "2025",
    category: "Business Excellence",
    bgColor: "#4c020f",
  },
  {
    id: 2,
    title: "Top Arab Cultural Leaders 2025",
    image: "/images/awards-features-recognition/Top Arab Cultural Leaders 2025 recognition.jpg",
    year: "2025",
    category: "Cultural Leadership",
    bgColor: "#D4AF37",
  },
  {
    id: 3,
    title: "ICSME Award 2024",
    image: "/images/awards-features-recognition/Award at the International Conference on SMEs (ICSME) 2024.jpg",
    year: "2024",
    category: "SME Excellence",
    bgColor: "#9B59B6",
  },
  {
    id: 4,
    title: "Global Leadership in Women's Empowerment",
    image: "/images/awards-features-recognition/Award for Global Leadership in Women's Empowerment.jpg",
    year: "2024",
    category: "Women's Empowerment",
    bgColor: "#3498DB",
  },
  {
    id: 5,
    title: "Women's Empowerment & Social Impact",
    image: "/images/awards-features-recognition/rashmi Award for Global Leadership in Women's Empowerment and social impact.jpg",
    year: "2024",
    category: "Social Impact",
    bgColor: "#E74C3C",
  },
  {
    id: 6,
    title: "Al Thuraya KSSP Appreciation",
    image: "/images/awards-features-recognition/Appreciation Award from Al Thuraya KSSP.jpg",
    year: "2024",
    category: "Community Service",
    bgColor: "#16A085",
  },
  {
    id: 7,
    title: "Ministry of Culture Recognition",
    image: "/images/awards-features-recognition/Ministry of Culture recognition letter.jpg",
    year: "2023-2024",
    category: "Cultural Contribution",
    bgColor: "#F39C12",
  },
  {
    id: 8,
    title: "Arts & Business College Recognition",
    image: "/images/awards-features-recognition/certificate-of-appreciation-artsandbusiness-collegeoflondon.jpg",
    year: "2023",
    category: "Education",
    bgColor: "#2C3E50",
  },
];

export default function AwardsGallery() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, margin: "-150px" });
  const [selectedAward, setSelectedAward] = useState<number | null>(null);

  return (
    <section ref={containerRef} className="relative py-16 sm:py-20 md:py-24 bg-[#FDF8F0] overflow-hidden">
      {/* Floating Award Icons */}
      <motion.div
        className="absolute top-[15%] right-[10%] text-5xl z-10 hidden md:block"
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
        ✨
      </motion.div>

      <motion.div
        className="absolute bottom-[22%] right-[12%] text-5xl z-10 hidden md:block"
        initial={{ opacity: 0, scale: 0, rotate: -180 }}
        animate={{ opacity: 1, scale: 1, rotate: 0, y: [0, 12, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 1.6 },
          scale: { duration: 0.6, delay: 1.6, type: "spring" },
          rotate: { duration: 0.8, delay: 1.6 },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.9 }
        }}
      >
        🌟
      </motion.div>

      {/* Decorative Elements */}
      <motion.div
        className="absolute top-20 left-20 w-24 h-24 opacity-5 hidden lg:block"
        animate={{ rotate: 360, scale: [1, 1.2, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 100 100" fill="#4c020f">
          <path d="M50 10 L61 35 L88 35 L67 52 L77 77 L50 60 L23 77 L33 52 L12 35 L39 35 Z" />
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
            <span className="text-sm font-medium tracking-[0.2em] text-[#4c020f]/70 uppercase">
              Hall of Excellence
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.h2 className="text-5xl sm:text-6xl md:text-7xl font-light mb-8 tracking-tight leading-none">
            <motion.span
              className="text-[#2d2d2d] block mb-2 font-light"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Major
            </motion.span>
            <motion.span
              className="text-[#4c020f] block font-normal"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Achievements
            </motion.span>
          </motion.h2>

          {/* Elegant Divider */}
          <motion.div
            className="flex items-center justify-center gap-4 mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-[#4c020f]" />
            <div className="w-2 h-2 rounded-full bg-[#D4AF37]" />
            <div className="w-32 h-[1px] bg-gradient-to-r from-[#4c020f] to-[#D4AF37]" />
            <div className="w-2 h-2 rounded-full bg-[#4c020f]" />
            <div className="w-16 h-[1px] bg-gradient-to-r from-[#D4AF37] to-transparent" />
          </motion.div>

          {/* Description */}
          <motion.p
            className="text-lg text-[#2d2d2d]/80 max-w-3xl mx-auto leading-relaxed font-light"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            A distinguished collection of prestigious awards and recognitions received over the years
          </motion.p>
        </motion.div>

        {/* Katara-style Horizontal Carousel */}
        <div className="relative mb-20">
          {/* Carousel Container */}
          <div className="overflow-hidden">
            <motion.div 
              className="flex gap-4 pb-8"
              drag="x"
              dragConstraints={{ left: -((awardImages.length - 3) * 200), right: 0 }}
              dragElastic={0.1}
              dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
            >
              {awardImages.map((award, index) => (
                <motion.div
                  key={award.id}
                  className="group relative flex-shrink-0 cursor-pointer"
                  initial={{ opacity: 0, x: -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                  onClick={() => setSelectedAward(award.id)}
                >
                  {/* Katara-style Expandable Card - Horizontal */}
                  <motion.div
                    className="relative bg-[#FDF8F0] overflow-hidden transition-all duration-700 group-hover:shadow-2xl group-hover:shadow-[#4c020f]/20 h-[400px]"
                    initial={{ width: "180px" }}
                    whileHover={{ 
                      width: "450px",
                      transition: { duration: 0.7, ease: "easeInOut" }
                    }}
                    style={{ width: "180px" }}
                  >
                    {/* Award Image - Initially as background */}
                    <div className="absolute inset-0">
                      <Image
                        src={award.image}
                        alt={award.title}
                        fill
                        className="object-cover transition-all duration-700 group-hover:scale-105"
                        sizes="450px"
                      />
                      
                      {/* Gradient Overlay for readability */}
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#4c020f]/50 to-[#4c020f]/90" />
                      
                      {/* Hover Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-r from-[#4c020f]/95 via-[#4c020f]/70 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700" />
                    </div>

                    {/* Content Container */}
                    <div className="relative h-full flex flex-col justify-between p-6">
                      {/* Collapsed State Content - Vertical Text */}
                      <div className="flex flex-col items-center justify-end h-full group-hover:opacity-0 transition-opacity duration-300">
                        {/* Year Badge */}
                        <div className="bg-[#D4AF37] text-[#2d2d2d] px-2 py-1 text-xs font-medium tracking-wide shadow-lg mb-4 rotate-0">
                          {award.year}
                        </div>
                        
                        {/* Vertical Title */}
                        <div className="writing-mode-vertical-rl transform rotate-180">
                          <h3 className="text-sm font-light text-[#FDF8F0] whitespace-nowrap">
                            {award.title}
                          </h3>
                        </div>
                      </div>

                      {/* Expanded State Content */}
                      <motion.div 
                        className="absolute inset-6 flex flex-col justify-center opacity-0 group-hover:opacity-100 transition-all duration-700 delay-200"
                        initial={{ x: -20 }}
                        whileHover={{ x: 0 }}
                      >
                        {/* Expanded Year Badge */}
                        <div className="inline-block self-start bg-[#D4AF37] text-[#2d2d2d] px-4 py-2 text-sm font-medium tracking-wide shadow-lg mb-4">
                          {award.year}
                        </div>

                        {/* Expanded Title */}
                        <h3 className="text-2xl font-light text-[#FDF8F0] mb-3 leading-tight">
                          {award.title}
                        </h3>

                        {/* Category */}
                        <p className="text-[#D4AF37] font-medium mb-4 text-sm tracking-wide uppercase">
                          {award.category}
                        </p>

                        {/* Description */}
                        <p className="text-[#FDF8F0]/90 leading-relaxed font-light text-sm mb-6">
                          A prestigious recognition celebrating excellence and outstanding achievement in {award.category.toLowerCase()}.
                        </p>

                        {/* Elegant Button */}
                        <motion.button
                          className="inline-flex items-center gap-2 text-[#FDF8F0] font-medium text-sm tracking-wide hover:gap-3 transition-all duration-300 bg-[#FDF8F0]/10 backdrop-blur-sm px-4 py-2 self-start hover:bg-[#D4AF37] hover:text-[#2d2d2d]"
                          whileHover={{ x: 5 }}
                        >
                          View Details
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </motion.button>
                      </motion.div>
                    </div>

                    {/* Hover indicator */}
                    <motion.div
                      className="absolute left-1/2 bottom-4 transform -translate-x-1/2 text-[#FDF8F0] opacity-70 group-hover:opacity-0 transition-opacity duration-300"
                      animate={{ y: [0, 5, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </motion.div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Scroll Hint */}
          <motion.div
            className="text-center mt-4 text-[#2d2d2d]/60 text-sm font-light"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <span className="inline-flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Drag to explore more awards
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </motion.div>
        </div>

                {/* Decorative dots */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={`dot-${i}`}
              className="absolute w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-[#4c020f]/20"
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
      </div>

      {/* Bottom decorative wave */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 opacity-5"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.05 } : {}}
      >
        <svg viewBox="0 0 1200 120" className="w-full h-full" preserveAspectRatio="none">
          <path d="M0,50 Q300,100 600,50 T1200,50 L1200,120 L0,120 Z" fill="currentColor" className="text-[#4c020f]" />
        </svg>
      </motion.div>
    </section>
  );
}
           

