"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";

const projects = [
  {
    id: "royal-projects",
    title: "Royal Commission",
    category: "Royal Projects",
    year: "2019",
    description: "Custom Abbaya design for HH Sheikha Moza bint Nasser",
    image: "👑",
    color: "from-slate-600 to-slate-700",
    tags: ["Royal", "Design", "Custom"],
  },
  {
    id: "qiaf-2023",
    title: "Qatar International Art Festival",
    category: "Event Direction",
    year: "2018-2023",
    description: "Founded and organized Qatar's largest international art event",
    image: "🎪",
    color: "from-blue-400 to-blue-500",
    tags: ["Curator", "Event", "Festival"],
  },
  {
    id: "silk-paintings",
    title: "Designer Silk Collection",
    category: "Design",
    year: "2015-Present",
    description: "Luxury silk paintings and designer scarves collection",
    image: "🎨",
    color: "from-purple-400 to-purple-500",
    tags: ["Design", "Textile", "Luxury"],
  },
  {
    id: "pashmina-art",
    title: "Pashmina Heritage",
    category: "Design",
    year: "2016-Present",
    description: "Hand-crafted Kashmiri pashmina with contemporary designs",
    image: "🧵",
    color: "from-teal-400 to-teal-500",
    tags: ["Design", "Heritage", "Craft"],
  },
  {
    id: "art-exhibitions",
    title: "International Exhibitions",
    category: "Curator",
    year: "2015-2023",
    description: "Curated art exhibitions across Middle East and Asia",
    image: "🖼️",
    color: "from-amber-400 to-amber-500",
    tags: ["Curator", "Exhibition", "Gallery"],
  },
  {
    id: "cultural-projects",
    title: "Cultural Exchange Programs",
    category: "Curator",
    year: "2017-Present",
    description: "Bridging cultures through art and design initiatives",
    image: "🌍",
    color: "from-sky-400 to-sky-500",
    tags: ["Curator", "Cultural", "Education"],
  },
  {
    id: "royal-gallery",
    title: "Royal Gallery Collection",
    category: "Royal Projects",
    year: "2020",
    description: "Exclusive artwork collection for royal establishments",
    image: "🏛️",
    color: "from-gray-600 to-gray-700",
    tags: ["Royal", "Gallery", "Exclusive"],
  },
  {
    id: "fashion-design",
    title: "Contemporary Fashion",
    category: "Design",
    year: "2018-Present",
    description: "Modern fusion designs blending Eastern and Western aesthetics",
    image: "👗",
    color: "from-rose-400 to-rose-500",
    tags: ["Design", "Fashion", "Contemporary"],
  },
  {
    id: "art-education",
    title: "Art Education Workshops",
    category: "Event Direction",
    year: "2010-Present",
    description: "Educational programs inspiring young artists",
    image: "✏️",
    color: "from-orange-400 to-orange-500",
    tags: ["Education", "Workshop", "Event"],
  },
];

const categories = ["All", "Royal Projects", "Design", "Curator", "Event Direction"];

export default function PortfolioGallery() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("All");
  const [cardSpacing, setCardSpacing] = useState(180);

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  useEffect(() => {
    // Handle responsive card spacing
    const updateSpacing = () => {
      if (window.innerWidth < 640) {
        setCardSpacing(90); // Mobile
      } else if (window.innerWidth < 768) {
        setCardSpacing(120); // Tablet
      } else if (window.innerWidth < 1024) {
        setCardSpacing(150); // Medium
      } else {
        setCardSpacing(180); // Desktop
      }
    };

    updateSpacing();
    window.addEventListener('resize', updateSpacing);
    return () => window.removeEventListener('resize', updateSpacing);
  }, []);

  return (
    <section className="relative py-16 sm:py-20 md:py-24 bg-[#FDF8F0] overflow-hidden">
      {/* Decorative Background */}
      <motion.div
        className="absolute top-20 right-10 w-24 h-24 opacity-5"
        animate={{ rotate: 360, scale: [1, 1.1, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full text-gray-400">
          <rect x="10" y="10" width="30" height="40" fill="none" stroke="currentColor" strokeWidth="2" />
          <rect x="45" y="10" width="30" height="40" fill="none" stroke="currentColor" strokeWidth="2" />
          <rect x="10" y="55" width="30" height="35" fill="none" stroke="currentColor" strokeWidth="2" />
          <rect x="45" y="55" width="30" height="35" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </motion.div>

      <motion.div
        className="absolute bottom-20 left-10 w-20 h-20 opacity-5"
        animate={{ rotate: -360, y: [-10, 10, -10] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full text-blue-400">
          <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" />
          <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8" ref={containerRef}>
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#4c020f] mb-4 sm:mb-6"
      
          >
            Portfolio
          </motion.h2>
          <motion.div
            className="w-20 sm:w-24 h-1 bg-gradient-to-r from-[#4c020f] via-[#D4AF37] to-[#4c020f] mx-auto mb-4 sm:mb-6"
            initial={{ width: 0 }}
            animate={isInView ? { width: "6rem" } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
          <p className="text-base sm:text-lg text-[#2d2d2d] max-w-3xl mx-auto">
            Explore a diverse collection of projects spanning royal commissions, design, curation, and cultural events.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {categories.map((category, index) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 sm:px-6 sm:py-3 rounded-full font-semibold text-sm sm:text-base transition-all ${
                activeCategory === category
                  ? "bg-[#4c020f] text-white shadow-lg"
                  : "bg-white text-[#4c020f] hover:bg-[#4c020f]/10 shadow"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Featured Projects Fan Display */}
        {activeCategory === "All" && (
          <div className="relative h-[400px] sm:h-[500px] md:h-[600px] flex items-center justify-center mb-16 sm:mb-20">
            <div className="relative w-full max-w-6xl">
              {filteredProjects.slice(0, 5).map((project, index) => {
                const totalCards = 5;
                const middleIndex = (totalCards - 1) / 2;
                const offset = index - middleIndex;
                
                // Calculate rotation and position for fan effect
                const rotation = offset * 8;
                const translateX = offset * cardSpacing;
                const translateY = Math.abs(offset) * 25;
                const scale = 1 - Math.abs(offset) * 0.05;
                const zIndex = totalCards - Math.abs(offset);

                return (
                  <Link key={project.id} href={`/portfolio/${project.id}`}>
                    <motion.div
                      className="absolute left-1/2 top-1/2 w-[180px] h-[260px] sm:w-[220px] sm:h-[300px] md:w-[260px] md:h-[360px] rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden cursor-pointer"
                      style={{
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
                        delay: 0.6 + index * 0.1,
                        ease: [0.43, 0.13, 0.23, 0.96],
                      }}
                    >
                      {/* Card Background */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${project.color}`} />

                      {/* Content */}
                      <div className="relative h-full p-4 sm:p-6 flex flex-col justify-between text-white">
                        <div>
                          {/* Icon */}
                          <motion.div
                            className="text-4xl sm:text-5xl md:text-6xl mb-3"
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            transition={{ duration: 0.3 }}
                          >
                            {project.image}
                          </motion.div>
                          
                          {/* Category Badge */}
                          <span className="inline-block bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full text-[10px] sm:text-xs font-semibold mb-2">
                            {project.category}
                          </span>
                        </div>

                        {/* Project Info */}
                        <div>
                          <h3
                            className="text-base sm:text-lg md:text-xl font-bold mb-1 sm:mb-2"
                            
                          >
                            {project.title}
                          </h3>
                          <p className="text-white/80 text-xs sm:text-sm font-medium">{project.year}</p>
                        </div>
                      </div>

                      {/* Subtle gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
                    </motion.div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* All Projects Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-8 text-center" >
            {activeCategory === "All" ? "All Projects" : `${activeCategory} Projects`}
          </h3>
          
          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            layout
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group"
              >
                <Link href={`/portfolio/${project.id}`}>
                  <motion.div
                    className="relative h-80 sm:h-96 rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer bg-white"
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Subtle background gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-90`} />
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />

                    {/* Content */}
                    <div className="relative h-full p-6 sm:p-8 flex flex-col justify-between text-white">
                      {/* Icon & Category */}
                      <div>
                        <motion.div
                          className="text-5xl sm:text-6xl mb-4"
                          whileHover={{ scale: 1.15, rotate: 5 }}
                          transition={{ duration: 0.3 }}
                        >
                          {project.image}
                        </motion.div>
                        <span className="inline-block bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-4">
                          {project.category}
                        </span>
                      </div>

                      {/* Project Info */}
                      <div>
                        <h3
                          className="text-xl sm:text-2xl font-bold mb-2"
                          
                        >
                          {project.title}
                        </h3>
                        <p className="text-white/90 text-sm sm:text-base mb-3 line-clamp-2">
                          {project.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-white/80 text-sm font-medium">{project.year}</span>
                          <motion.span
                            className="text-white opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all"
                          >
                            →
                          </motion.span>
                        </div>
                      </div>

                      {/* Tags */}
                      <div className="absolute top-6 right-6 flex flex-wrap gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        {project.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="bg-white/30 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div
            className="text-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <p className="text-xl text-[#2d2d2d]/60">No projects found in this category.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
