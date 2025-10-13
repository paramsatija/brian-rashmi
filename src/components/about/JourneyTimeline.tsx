"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const timelineEvents = [
  {
    id: 1,
    year: "2005",
    title: "The Journey Begins",
    description: "Moved from India to Qatar with her family to pursue her dreams, embarking on a new chapter filled with hope and determination.",
    image: "🌍",
    color: "bg-[#4c020f]",
  },
  {
    id: 2,
    year: "2005-2009",
    title: "From Profession to Passion",
    description: "Initially worked on projects based on her qualifications in Law, Economics, and Finance, but soon decided to pursue her passion for art and creativity.",
    image: "⚖️",
    color: "bg-[#D4AF37]",
  },
  {
    id: 3,
    year: "2010",
    title: "First Major Break",
    description: "Conducted a summer camp for 150 young children at the International School of London, Qatar, marking her entry into art education.",
    image: "🎨",
    color: "bg-[#4c020f]",
  },
  {
    id: 4,
    year: "2015-2018",
    title: "Building Recognition",
    description: "Established herself as a designer and artist, creating exclusive silk paintings and pashmina collections that gained international acclaim.",
    image: "🧵",
    color: "bg-[#D4AF37]",
  },
  {
    id: 5,
    year: "2018",
    title: "Qatar International Art Festival",
    description: "Founded QIAF, one of the biggest international art events in Qatar, bringing together over 300 artists from 65+ countries.",
    image: "🎪",
    color: "bg-[#4c020f]",
  },
  {
    id: 6,
    year: "2019",
    title: "Royal Commission",
    description: "Honored to design and paint a custom Abbaya for Her Highness Sheikha Moza bint Nasser for Qatar Sports Day 2019.",
    image: "👑",
    color: "bg-[#D4AF37]",
  },
  {
    id: 7,
    year: "Present",
    title: "A Global Presence",
    description: "Today, she is an entrepreneur, designer, art collector, and holds several philanthropic positions worldwide, including Board Member of SPIN-USA and Chairperson at Human Rights International Federation of India.",
    image: "✨",
    color: "bg-[#4c020f]",
  },
];

export default function JourneyTimeline() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, margin: "-100px" });

  return (
    <section className="relative py-16 sm:py-20 md:py-24 bg-[#FDF8F0] overflow-hidden">
      {/* Floating Year Badges */}
      <motion.div
        className="absolute top-[12%] right-[10%] bg-[#4c020f] text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg z-10"
        initial={{ opacity: 0, scale: 0, rotate: -180 }}
        animate={{ opacity: 1, scale: 1, rotate: 0, y: [0, -15, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 1 },
          scale: { duration: 0.6, delay: 1, type: "spring" },
          rotate: { duration: 0.8, delay: 1 },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        2005
      </motion.div>

      <motion.div
        className="absolute top-[30%] left-[8%] bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg z-10"
        initial={{ opacity: 0, scale: 0, rotate: 180 }}
        animate={{ opacity: 1, scale: 1, rotate: 0, y: [0, -12, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 1.3 },
          scale: { duration: 0.6, delay: 1.3, type: "spring" },
          rotate: { duration: 0.8, delay: 1.3 },
          y: { duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
        }}
      >
        2018
      </motion.div>

      <motion.div
        className="absolute bottom-[25%] right-[12%] bg-purple-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg z-10"
        initial={{ opacity: 0, scale: 0, rotate: -180 }}
        animate={{ opacity: 1, scale: 1, rotate: 0, y: [0, -10, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 1.6 },
          scale: { duration: 0.6, delay: 1.6, type: "spring" },
          rotate: { duration: 0.8, delay: 1.6 },
          y: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }
        }}
      >
        Present
      </motion.div>

      {/* Scattered Decorative Image Placeholders */}
      <motion.div
        className="absolute top-[20%] right-[5%] w-32 h-40 rounded-2xl bg-gradient-to-br from-slate-600 to-slate-700 shadow-xl overflow-hidden z-5"
        initial={{ opacity: 0, rotate: 12, scale: 0 }}
        animate={{ opacity: 0.7, rotate: 12, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.5, type: "spring" }}
        whileHover={{ scale: 1.1, rotate: 0, opacity: 1, zIndex: 20 }}
      >
        <div className="absolute inset-0 flex items-center justify-center text-4xl">🎨</div>
      </motion.div>

      <motion.div
        className="absolute top-[55%] left-[3%] w-40 h-32 rounded-2xl bg-gradient-to-br from-blue-400 to-blue-500 shadow-xl overflow-hidden z-5"
        initial={{ opacity: 0, rotate: -8, scale: 0 }}
        animate={{ opacity: 0.7, rotate: -8, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.7, type: "spring" }}
        whileHover={{ scale: 1.1, rotate: 0, opacity: 1, zIndex: 20 }}
      >
        <div className="absolute inset-0 flex items-center justify-center text-4xl">🌍</div>
      </motion.div>

      <motion.div
        className="absolute bottom-[15%] right-[8%] w-36 h-36 rounded-2xl bg-gradient-to-br from-purple-400 to-purple-500 shadow-xl overflow-hidden z-5"
        initial={{ opacity: 0, rotate: 15, scale: 0 }}
        animate={{ opacity: 0.7, rotate: 15, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.9, type: "spring" }}
        whileHover={{ scale: 1.1, rotate: 0, opacity: 1, zIndex: 20 }}
      >
        <div className="absolute inset-0 flex items-center justify-center text-4xl">👑</div>
      </motion.div>

      {/* Decorative Elements */}
      <motion.div
        className="absolute top-20 left-20 w-16 h-16 opacity-5"
        animate={{ rotate: 360, scale: [1, 1.2, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full text-[#4c020f]">
          <circle cx="50" cy="50" r="40" fill="currentColor" />
        </svg>
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8" ref={containerRef}>
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 sm:mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6">
            <span className="text-gray-900">My </span>
            <motion.span
              className="text-[#4c020f]"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Journey
            </motion.span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            From humble beginnings to global recognition.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Line */}
          <motion.div
            className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#4c020f] via-gray-300 to-[#4c020f] opacity-30"
            initial={{ height: 0 }}
            animate={isInView ? { height: "100%" } : {}}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          {/* Timeline Events */}
          {timelineEvents.map((event, index) => (
            <motion.div
              key={event.id}
              className={`relative mb-12 sm:mb-16 md:mb-20 flex items-center ${
                index % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
              } flex-row`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              {/* Timeline Dot */}
              <motion.div
                className="absolute left-4 sm:left-1/2 w-8 h-8 sm:w-10 sm:h-10 -ml-4 sm:-ml-5 rounded-full bg-white shadow-lg flex items-center justify-center z-10"
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.2 + 0.3, type: "spring", bounce: 0.6 }}
                whileHover={{ scale: 1.2 }}
              >
                <div className="text-xl sm:text-2xl">{event.image}</div>
              </motion.div>

              {/* Content Card */}
              <motion.div
                className={`ml-16 sm:ml-0 w-full sm:w-5/12 ${
                  index % 2 === 0 ? "sm:mr-auto sm:pr-8 md:pr-12" : "sm:ml-auto sm:pl-8 md:pl-12"
                }`}
                whileHover={{ scale: 1.03, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 group">
                  {/* Year Badge */}
                  <motion.span
                    className={`inline-block ${event.color} text-white px-4 py-1.5 sm:px-6 sm:py-2 rounded-full text-xs sm:text-sm font-bold mb-3 sm:mb-4 shadow-md`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    {event.year}
                  </motion.span>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-2 sm:mb-3 group-hover:text-[#4c020f] transition-colors">
                    {event.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {event.description}
                  </p>

                  {/* Decorative corner */}
                  <div className="absolute top-4 right-4 w-8 h-8 border-2 border-gray-300 rounded-full opacity-20 group-hover:opacity-50 transition-opacity" />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}