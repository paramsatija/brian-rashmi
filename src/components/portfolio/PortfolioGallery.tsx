"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    id: "royal-projects",
    title: "Royal Commission for HH Sheikha Moza",
    category: "Royal Projects",
    year: "2019",
    description: "Custom Abbaya design for Her Highness Sheikha Moza bint Nasser for Qatar Sports Day 2019",
    image: "/images/feature-photo-2.jpg",
    color: "from-slate-600 to-slate-700",
    tags: ["Royal", "Design", "Custom"],
  },
  {
    id: "qiaf-2023",
    title: "Qatar International Art Festival",
    category: "Event Direction",
    year: "2018-2025",
    description: "Founded and organized Qatar's largest international art event bringing together 300+ artists from 65+ countries",
    image: "/images/qiaf2019/qiaf-2019.jpg",
    color: "from-blue-400 to-blue-500",
    tags: ["Curator", "Event", "Festival"],
  },
  {
    id: "silk-paintings",
    title: "Designer Silk & Pashmina Collection",
    category: "Design",
    year: "2015-Present",
    description: "Luxury silk paintings and designer scarves collection appreciated worldwide",
    image: "/images/feature-photo-4.jpg",
    color: "from-purple-400 to-purple-500",
    tags: ["Design", "Textile", "Luxury"],
  },
  {
    id: "space-science",
    title: "Katara Space Science Program",
    category: "Education",
    year: "2024",
    description: "Educational initiative for youth development in space science and technology",
    image: "/images/Katara Space Science Program/3rd Edition of KSSP 23 aug 2024.jpg",
    color: "from-teal-400 to-teal-500",
    tags: ["Education", "Science", "Youth"],
  },
  {
    id: "maps-international",
    title: "MAPS International WLL",
    category: "Business",
    year: "2005-Present",
    description: "Entrepreneurial venture and business leadership driving innovation and excellence",
    image: "/images/maps-logo.jpg",
    color: "from-amber-400 to-amber-500",
    tags: ["Business", "Leadership", "Innovation"],
  },
  {
    id: "diplomatic-initiatives",
    title: "Diplomatic Cultural Initiatives",
    category: "Diplomacy",
    year: "2020-Present",
    description: "Building bridges through art and culture with international diplomatic missions",
    image: "/images/diplomatic-meetings/H. E. Vipul. Ambassador of India to Qatar.jpg",
    color: "from-green-400 to-green-500",
    tags: ["Diplomacy", "Culture", "International"],
  },
];

const categories = ["All", "Royal Projects", "Design", "Education", "Business", "Event Direction", "Diplomacy"];

export default function PortfolioGallery() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
  
    <section ref={containerRef} className="relative overflow-hidden">
      {/* Hero Section with Filters */}
      <div className="relative py-16 sm:py-20 md:py-24 bg-[#fae6e6]">
        <div className="container mx-auto px-4 sm:px-6 md:px-8">
          {/* Header */}
          <motion.div className="text-center mb-16 sm:mb-20 max-w-5xl mx-auto">
            <motion.div
              className="mb-6"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="text-sm font-medium tracking-[0.2em] text-[#301822]/70 uppercase">
                Portfolio Overview
              </span>
            </motion.div>

            <motion.h1 className="text-5xl sm:text-6xl md:text-7xl font-light mb-8 tracking-tight leading-none">
              <motion.span
                className="text-[#2d2d2d] block mb-2 font-light"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Creative
              </motion.span>
              <motion.span
                className="text-[#301822] block font-normal"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Portfolio
              </motion.span>
            </motion.h1>

            {/* Elegant Divider */}
            <motion.div
              className="flex items-center justify-center gap-4 mb-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-[#301822]" />
              <div className="w-2 h-2 rounded-full bg-[#db2579]" />
              <div className="w-32 h-[1px] bg-gradient-to-r from-[#301822] to-[#db2579]" />
              <div className="w-2 h-2 rounded-full bg-[#301822]" />
              <div className="w-16 h-[1px] bg-gradient-to-r from-[#db2579] to-transparent" />
            </motion.div>

            <motion.p
              className="text-lg text-[#2d2d2d]/80 max-w-3xl mx-auto leading-relaxed font-light"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Explore a comprehensive collection of creative projects, business ventures, and cultural initiatives
            </motion.p>
          </motion.div>

          {/* Filter Navigation */}
          <motion.div 
            className="flex flex-wrap justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`group relative px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 ${
                  activeCategory === category
                    ? 'text-[#fae6e6] bg-[#301822]'
                    : 'text-[#301822] bg-transparent border border-[#301822]/30 hover:bg-[#301822]/10'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10">{category}</span>
                {activeCategory === category && (
                  <motion.div
                    className="absolute inset-0 bg-[#301822]"
                    layoutId="activeFilter"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Projects Carousel Section */}
      <div className="relative py-16 sm:py-20 md:py-24 bg-[#301822]">
        <div className="container mx-auto px-4 sm:px-6 md:px-8">
          {/* Katara-style Horizontal Carousel */}
          <div className="relative mb-20">
            <div className="overflow-hidden">
              <motion.div 
                className="flex gap-4 pb-8"
                drag="x"
                dragConstraints={{ left: -((filteredProjects.length - 2) * 200), right: 0 }}
                dragElastic={0.1}
                dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
              >
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    className="group relative flex-shrink-0 cursor-pointer"
                    initial={{ opacity: 0, x: -50 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.1 * index }}
                    onClick={() => setSelectedProject(project.id)}
                  >
                    {/* Katara-style Expandable Card - Horizontal */}
                    <motion.div
                      className="relative bg-[#fae6e6]/10 backdrop-blur-sm overflow-hidden transition-all duration-700 group-hover:shadow-2xl group-hover:shadow-[#fae6e6]/20 h-[400px]"
                      initial={{ width: "180px" }}
                      whileHover={{ 
                        width: "450px",
                        transition: { duration: 0.7, ease: "easeInOut" }
                      }}
                      style={{ width: "180px" }}
                    >
                      {/* Project Image */}
                      <div className="absolute inset-0">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-cover transition-all duration-700 group-hover:scale-105"
                          sizes="450px"
                        />
                        
                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#301822]/50 to-[#301822]/90" />
                        
                        {/* Hover Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-r from-[#301822]/95 via-[#301822]/70 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700" />
                      </div>

                      {/* Content Container */}
                      <div className="relative h-full flex flex-col justify-between p-6">
                        {/* Collapsed State - Vertical Text */}
                        <div className="flex flex-col items-center justify-end h-full group-hover:opacity-0 transition-opacity duration-300">
                          {/* Year Badge */}
                          <div className="bg-[#db2579] text-[#2d2d2d] px-2 py-1 text-xs font-medium tracking-wide shadow-lg mb-4">
                            {project.year}
                          </div>
                          
                          {/* Vertical Title */}
                          <div className="writing-mode-vertical-rl transform rotate-180">
                            <h3 className="text-sm font-light text-[#fae6e6] whitespace-nowrap">
                              {project.title}
                            </h3>
                          </div>
                        </div>

                        {/* Expanded State Content */}
                        <motion.div 
                          className="absolute inset-6 flex flex-col justify-center opacity-0 group-hover:opacity-100 transition-all duration-700 delay-200"
                          initial={{ x: -20 }}
                          whileHover={{ x: 0 }}
                        >
                          {/* Category Badge */}
                          <div className="inline-block self-start bg-[#db2579] text-[#2d2d2d] px-3 py-1 text-xs font-medium tracking-widest uppercase shadow-lg mb-3">
                            {project.category}
                          </div>

                          {/* Expanded Title */}
                          <h3 className="text-2xl font-light text-[#fae6e6] mb-3 leading-tight">
                            {project.title}
                          </h3>

                          {/* Year */}
                          <p className="text-[#db2579] font-medium mb-4 text-sm tracking-wide">
                            {project.year}
                          </p>

                          {/* Description */}
                          <p className="text-[#fae6e6]/90 leading-relaxed font-light text-sm mb-6">
                            {project.description}
                          </p>

                          {/* Tags */}
                          <div className="flex flex-wrap gap-2 mb-6">
                            {project.tags.map((tag, tagIndex) => (
                              <span key={tagIndex} className="text-xs bg-[#fae6e6]/20 text-[#fae6e6] px-2 py-1 rounded">
                                {tag}
                              </span>
                            ))}
                          </div>

                          {/* Elegant Button */}
                          <Link href={`/portfolio/${project.id}`}>
                            <motion.button
                              className="inline-flex items-center gap-2 text-[#fae6e6] font-medium text-sm tracking-wide hover:gap-3 transition-all duration-300 bg-[#fae6e6]/10 hover:bg-[#db2579] hover:text-[#2d2d2d] backdrop-blur-sm px-4 py-2 self-start"
                              whileHover={{ x: 5 }}
                            >
                              Explore Project
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                              </svg>
                            </motion.button>
                          </Link>
                        </motion.div>
                      </div>

                      {/* Hover indicator */}
                      <motion.div
                        className="absolute left-1/2 bottom-4 transform -translate-x-1/2 text-[#fae6e6] opacity-70 group-hover:opacity-0 transition-opacity duration-300"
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
              className="text-center mt-4 text-[#fae6e6]/60 text-sm font-light"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <span className="inline-flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Drag to explore more projects
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}