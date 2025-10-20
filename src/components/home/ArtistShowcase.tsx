"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
// Artwork category cards with actual project images
const artworkCards = [
  {
    id: 1,
    title: "Royal Projects",
    subtitle: "Commissioned by Royalty",
    description: "Exclusive designs for HH Sheikha Moza and Royal Commission.",
    color: "bg-white",
    textColor: "text-black",
    borderColor: "border-[#301822]",
    stackPosition: { x: -120, y: 0, rotate: -5 },
    gridPosition: { row: 0, col: 0 },
    projects: [
      { id: 1, name: "HH Sheikha Moza Abbaya", image: "🎨", color: "bg-gray-200" },
      { id: 2, name: "Royal Commission 2019", image: "👑", color: "bg-orange-300" },
      { id: 3, name: "Qatar Sports Day", image: "⚽", color: "bg-green-300" },
      { id: 4, name: "Royal Gallery", image: "🖼️", color: "bg-red-300" },
    ],
  },
  {
    id: 2,
    title: "Designer Silk",
    subtitle: "Luxury Textiles",
    description: "Handcrafted silk collections with intricate patterns.",
    color: "bg-gray-100",
    textColor: "text-black",
    borderColor: "border-[#db2579]",
    stackPosition: { x: -60, y: 20, rotate: -3 },
    gridPosition: { row: 0, col: 1 },
    projects: [
      { id: 1, name: "Silk Painting Collection", image: "🎨", color: "bg-yellow-200" },
      { id: 2, name: "Designer Scarves", image: "🧣", color: "bg-blue-200" },
      { id: 3, name: "Custom Silk Art", image: "✨", color: "bg-purple-200" },
      { id: 4, name: "Heritage Patterns", image: "🌺", color: "bg-pink-200" },
    ],
  },
  {
    id: 3,
    title: "Pashmina Art",
    subtitle: "Fine Kashmiri Craft",
    description: "Exclusive pashmina designs blending tradition with contemporary.",
    color: "bg-green-50",
    textColor: "text-black",
    borderColor: "border-green-600",
    stackPosition: { x: 0, y: 40, rotate: 0 },
    gridPosition: { row: 0, col: 2 },
    projects: [
      { id: 1, name: "Kashmiri Shawls", image: "🧶", color: "bg-green-200" },
      { id: 2, name: "Hand Embroidered", image: "🪡", color: "bg-teal-200" },
      { id: 3, name: "Contemporary Pashmina", image: "✨", color: "bg-cyan-200" },
      { id: 4, name: "Traditional Weave", image: "🎭", color: "bg-emerald-200" },
    ],
  },
  {
    id: 4,
    title: "Event Curation",
    subtitle: "Art Direction",
    description: "Qatar International Art Festival and major cultural events.",
    color: "bg-yellow-50",
    textColor: "text-black",
    borderColor: "border-yellow-600",
    stackPosition: { x: 60, y: 60, rotate: 2 },
    gridPosition: { row: 1, col: 0 },
    projects: [
      { id: 1, name: "QIAF 2023", image: "🎪", color: "bg-orange-200" },
      { id: 2, name: "Art Exhibition", image: "🖼️", color: "bg-amber-200" },
      { id: 3, name: "Cultural Festival", image: "🎨", color: "bg-yellow-300" },
      { id: 4, name: "Gallery Opening", image: "🏛️", color: "bg-orange-300" },
    ],
  },
  {
    id: 5,
    title: "Exhibitions",
    subtitle: "Gallery Showcases",
    description: "Curated exhibitions across the Middle East and beyond.",
    color: "bg-orange-50",
    textColor: "text-black",
    borderColor: "border-orange-600",
    stackPosition: { x: 120, y: 80, rotate: 4 },
    gridPosition: { row: 1, col: 1 },
    projects: [
      { id: 1, name: "Solo Exhibition", image: "🎭", color: "bg-red-200" },
      { id: 2, name: "Group Show", image: "👥", color: "bg-pink-200" },
      { id: 3, name: "International Art", image: "🌍", color: "bg-rose-200" },
      { id: 4, name: "Contemporary Gallery", image: "🖼️", color: "bg-fuchsia-200" },
    ],
  },
  {
    id: 6,
    title: "Cultural Projects",
    subtitle: "Heritage Design",
    description: "Bridging traditional art with modern design aesthetics.",
    color: "bg-red-50",
    textColor: "text-black",
    borderColor: "border-[#301822]",
    stackPosition: { x: 180, y: 100, rotate: 6 },
    gridPosition: { row: 1, col: 2 },
    projects: [
      { id: 1, name: "Heritage Conservation", image: "🏛️", color: "bg-indigo-200" },
      { id: 2, name: "UNESCO Project", image: "🌟", color: "bg-violet-200" },
      { id: 3, name: "Traditional Arts", image: "🎨", color: "bg-purple-300" },
      { id: 4, name: "Cultural Exchange", image: "🤝", color: "bg-blue-300" },
    ],
  },
];

// Text sequences for the animation
const textSequences = [
  {
    id: 1,
    lines: [
      { text: "Connecting you to world", highlight: false },
      { text: "of creativity & commerce", highlight: true },
    ],
  },
  {
    id: 2,
    lines: [
      { text: "Whether you're seeking", highlight: false },
      { text: "unique artistic pieces", highlight: true },
    ],
  },
  {
    id: 3,
    lines: [
      { text: "Or exploring curated", highlight: false },
      { text: "cultural experiences", highlight: true },
    ],
  },
  {
    id: 4,
    lines: [
      { text: "Discover a world where", highlight: false },
      { text: "art meets excellence", highlight: true },
    ],
  },
];

export default function ArtistShowcase() {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isGridView, setIsGridView] = useState(false);
  const [carouselIndexes, setCarouselIndexes] = useState<Record<number, number>>({});
  const [cardSize, setCardSize] = useState({ width: 280, height: 240 });
  const [gridSpacing, setGridSpacing] = useState({ colWidth: 320, rowHeight: 280 });
  const [isMobileGrid, setIsMobileGrid] = useState(false);

  // Handle responsive card sizing
  useEffect(() => {
    const updateDimensions = () => {
      if (typeof window !== 'undefined') {
        const width = window.innerWidth;
        if (width < 640) {
          // Mobile - 2 column grid
          setCardSize({ width: 160, height: 150 });
          setGridSpacing({ colWidth: 180, rowHeight: 170 });
          setIsMobileGrid(true);
        } else if (width < 768) {
          // Tablet - 2 column grid
          setCardSize({ width: 200, height: 180 });
          setGridSpacing({ colWidth: 230, rowHeight: 200 });
          setIsMobileGrid(true);
        } else if (width < 1024) {
          // Small desktop - 3 column grid
          setCardSize({ width: 220, height: 200 });
          setGridSpacing({ colWidth: 250, rowHeight: 230 });
          setIsMobileGrid(false);
        } else {
          // Large desktop - 3 column grid
          setCardSize({ width: 280, height: 240 });
          setGridSpacing({ colWidth: 320, rowHeight: 280 });
          setIsMobileGrid(false);
        }
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Initialize carousel indexes
  useEffect(() => {
    const initial: Record<number, number> = {};
    artworkCards.forEach(card => {
      initial[card.id] = 0;
    });
    setCarouselIndexes(initial);
  }, []);

  // Cycle through text sequences and toggle grid view
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex((prev) => {
        const next = (prev + 1) % textSequences.length;
        // Switch to grid view after first text (4 seconds)
        if (next === 1) {
          setTimeout(() => setIsGridView(true), 500);
        }
        // Switch back to stack view before cycling
        if (next === 0) {
          setIsGridView(false);
        }
        return next;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Auto-advance carousels in grid view
  useEffect(() => {
    if (!isGridView) return;

    const interval = setInterval(() => {
      setCarouselIndexes(prev => {
        const updated = { ...prev };
        artworkCards.forEach(card => {
          updated[card.id] = (prev[card.id] + 1) % card.projects.length;
        });
        return updated;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isGridView]);

  const currentText = textSequences[currentTextIndex];

  // Calculate card position based on view mode
  const getCardPosition = (card: typeof artworkCards[0], index: number) => {
    if (isGridView) {
      if (isMobileGrid) {
        // 2 column grid (mobile/tablet): 2 cols, 3 rows
        // Rearrange cards: [0,1] [2,3] [4,5]
        const col = index % 2; // 0 or 1
        const row = Math.floor(index / 2); // 0, 1, or 2
        const x = (col - 0.5) * gridSpacing.colWidth;
        const y = (row - 1) * gridSpacing.rowHeight;
        return { x, y, rotate: 0, scale: 1 };
      } else {
        // 3 column grid (desktop): use original grid positions
        const x = (card.gridPosition.col - 1) * gridSpacing.colWidth;
        const y = (card.gridPosition.row - 0.5) * gridSpacing.rowHeight;
        return { x, y, rotate: 0, scale: 1 };
      }
    } else {
      // Stack layout - responsive positioning
      const scaleFactor = cardSize.width / 280; // Scale relative to desktop size
      return {
        x: card.stackPosition.x * scaleFactor,
        y: card.stackPosition.y * scaleFactor,
        rotate: card.stackPosition.rotate,
        scale: 0.95 + index * 0.01,
      };
    }
  };

  const router = useRouter();
  
  return (
    <section className="relative min-h-screen bg-[#fae6e6] py-12 sm:py-16 md:py-20 overflow-hidden">
      {/* Decorative Elements */}
      <motion.div
        className="absolute top-10 right-10 sm:top-20 sm:right-20 w-12 h-12 sm:w-16 sm:h-16 z-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full text-[#301822]/10">
          <polygon points="50,5 61,35 95,35 68,57 79,91 50,70 21,91 32,57 5,35 39,35" fill="currentColor" />
        </svg>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-10 sm:bottom-20 sm:left-20 w-16 h-16 sm:w-20 sm:h-20 z-0"
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full text-[#db2579]/10">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="10 5" />
        </svg>
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        {/* Animated Illustrations - Bottom Left of Section */}
        <div className="hidden md:block absolute bottom-20 left-20 w-80 h-80 opacity-30 pointer-events-none overflow-visible z-0">
          {/* Palette Icon */}
          <motion.svg
            viewBox="0 0 100 100"
            className="absolute bottom-40 left-0 w-16 h-16 text-black"
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <path 
              d="M50 10 C30 10 10 25 10 45 C10 60 20 70 35 70 C40 70 42 68 42 63 C42 61 41 59 41 57 C41 53 44 50 48 50 C52 50 55 53 55 57 C55 59 54 61 54 63 C54 68 56 70 61 70 C76 70 86 60 86 45 C86 25 66 10 50 10 Z M30 45 C27 45 25 43 25 40 C25 37 27 35 30 35 C33 35 35 37 35 40 C35 43 33 45 30 45 Z M45 35 C42 35 40 33 40 30 C40 27 42 25 45 25 C48 25 50 27 50 30 C50 33 48 35 45 35 Z M55 35 C52 35 50 33 50 30 C50 27 52 25 55 25 C58 25 60 27 60 30 C60 33 58 35 55 35 Z M70 45 C67 45 65 43 65 40 C65 37 67 35 70 35 C73 35 75 37 75 40 C75 43 73 45 70 45 Z"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="2"
            />
          </motion.svg>

          {/* Paintbrush Icon */}
          <motion.svg
            viewBox="0 0 100 100"
            className="absolute bottom-32 left-20 w-14 h-14 text-black"
            animate={{ 
              rotate: [0, -15, 0],
              x: [0, 5, 0]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5
            }}
          >
            <path 
              d="M80 10 L70 20 L75 25 L85 15 Z M65 25 L55 35 L60 40 L70 30 Z M50 40 L40 50 C40 50 35 70 25 75 C20 77 15 75 15 75 C15 75 13 70 15 65 C20 55 40 50 40 50 L50 40 Z"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="2"
            />
          </motion.svg>

          {/* Easel/Canvas Icon */}
          <motion.svg
            viewBox="0 0 100 100"
            className="absolute bottom-16 left-4 w-16 h-16 text-black"
            animate={{ 
              scale: [1, 1.05, 1],
              y: [0, -5, 0]
            }}
            transition={{ 
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          >
            <rect x="20" y="20" width="60" height="45" fill="none" stroke="currentColor" strokeWidth="3" />
            <line x1="50" y1="65" x2="50" y2="85" stroke="currentColor" strokeWidth="3" />
            <line x1="35" y1="85" x2="65" y2="85" stroke="currentColor" strokeWidth="3" />
            <line x1="40" y1="75" x2="30" y2="85" stroke="currentColor" strokeWidth="2" />
            <line x1="60" y1="75" x2="70" y2="85" stroke="currentColor" strokeWidth="2" />
          </motion.svg>

          {/* Color Wheel Icon */}
          <motion.svg
            viewBox="0 0 100 100"
            className="absolute bottom-24 left-40 w-12 h-12 text-black"
            animate={{ 
              rotate: [0, 360]
            }}
            transition={{ 
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="3" />
            <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="2" />
            <line x1="50" y1="15" x2="50" y2="35" stroke="currentColor" strokeWidth="2" />
            <line x1="50" y1="65" x2="50" y2="85" stroke="currentColor" strokeWidth="2" />
            <line x1="15" y1="50" x2="35" y2="50" stroke="currentColor" strokeWidth="2" />
            <line x1="65" y1="50" x2="85" y2="50" stroke="currentColor" strokeWidth="2" />
          </motion.svg>

          {/* Scissors Icon */}
          <motion.svg
            viewBox="0 0 100 100"
            className="absolute bottom-8 left-32 w-14 h-14 text-black"
            animate={{ 
              rotate: [0, 20, 0, -20, 0]
            }}
            transition={{ 
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.5
            }}
          >
            <circle cx="30" cy="30" r="8" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="30" cy="70" r="8" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <line x1="35" y1="35" x2="70" y2="50" stroke="currentColor" strokeWidth="2.5" />
            <line x1="35" y1="65" x2="70" y2="50" stroke="currentColor" strokeWidth="2.5" />
            <line x1="70" y1="50" x2="85" y2="50" stroke="currentColor" strokeWidth="2.5" />
          </motion.svg>

          {/* Pen Nib Icon */}
          <motion.svg
            viewBox="0 0 100 100"
            className="absolute bottom-0 left-16 w-12 h-12 text-black"
            animate={{ 
              y: [0, -8, 0],
              rotate: [0, -10, 0]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          >
            <path 
              d="M50 10 L35 50 L40 70 L50 65 L60 70 L65 50 Z M45 72 L50 85 L55 72 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            />
            <circle cx="50" cy="40" r="5" fill="currentColor" />
          </motion.svg>

          {/* Stack of Papers Icon */}
          <motion.svg
            viewBox="0 0 100 100"
            className="absolute bottom-36 left-44 w-14 h-14 text-black"
            animate={{ 
              x: [0, -5, 0],
              y: [0, 3, 0]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.7
            }}
          >
            <rect x="25" y="35" width="40" height="50" fill="none" stroke="currentColor" strokeWidth="2.5" rx="2" />
            <rect x="30" y="30" width="40" height="50" fill="none" stroke="currentColor" strokeWidth="2.5" rx="2" />
            <rect x="35" y="25" width="40" height="50" fill="none" stroke="currentColor" strokeWidth="2.5" rx="2" />
            <line x1="40" y1="35" x2="70" y2="35" stroke="currentColor" strokeWidth="2" />
            <line x1="40" y1="45" x2="70" y2="45" stroke="currentColor" strokeWidth="2" />
            <line x1="40" y1="55" x2="65" y2="55" stroke="currentColor" strokeWidth="2" />
          </motion.svg>

          {/* Star/Sparkle Icon */}
          <motion.svg
            viewBox="0 0 100 100"
            className="absolute bottom-4 left-48 w-10 h-10 text-black"
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2.5
            }}
          >
            <polygon 
              points="50,10 55,40 85,45 60,65 65,95 50,80 35,95 40,65 15,45 45,40"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="2"
            />
          </motion.svg>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center min-h-[60vh] sm:min-h-[70vh] md:min-h-[80vh]">
          
          {/* Left Side - Animated Text */}
          <div className="relative z-10">
            {/* Main Text Animation */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTextIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="space-y-2"
              >
                {currentText.lines.map((line, index) => (
                  <motion.h2
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.15 }}
                    className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold ${
                      line.highlight ? "text-[#301822]" : "text-black"
                    }`}
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {line.text}
                  </motion.h2>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* View Mode Indicator */}
            <motion.div
              className="mt-8 sm:mt-10 md:mt-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <p className="text-gray-600 text-base sm:text-lg">
                {isGridView ? "Explore Our Work" : "A Journey Through Art"}
              </p>
              <div className="flex gap-2 mt-3 sm:mt-4">
                <div
                  className={`w-8 sm:w-10 md:w-12 h-1 rounded-full transition-colors duration-500 ${
                    !isGridView ? "bg-[#301822]" : "bg-gray-300"
                  }`}
                />
                <div
                  className={`w-8 sm:w-10 md:w-12 h-1 rounded-full transition-colors duration-500 ${
                    isGridView ? "bg-[#301822]" : "bg-gray-300"
                  }`}
                />
              </div>
            </motion.div>
          </div>

          {/* Right Side - Animated Cards (Stack to Grid) */}
          <div className="relative h-[550px] sm:h-[600px] md:h-[650px] lg:h-[700px] flex items-center justify-center">
            <div className="relative w-full">
              {artworkCards.map((card, index) => {
                const position = getCardPosition(card, index);
                const currentProject = card.projects[carouselIndexes[card.id] || 0];
                
                return (
                  <motion.div
                    key={card.id}
                    className={`absolute overflow-hidden ${isGridView ? 'bg-white' : card.color} ${card.textColor} rounded-2xl sm:rounded-3xl shadow-lg sm:shadow-xl md:shadow-2xl border-2 ${card.borderColor}`}
                    style={{
                      width: `${cardSize.width}px`,
                      height: `${cardSize.height}px`,
                      left: "50%",
                      top: "50%",
                      marginLeft: `-${cardSize.width / 2}px`,
                      marginTop: `-${cardSize.height / 2}px`,
                      zIndex: isGridView ? 10 - index : index,
                    }}
                    animate={{
                      x: position.x,
                      y: position.y,
                      rotate: position.rotate,
                      scale: position.scale,
                    }}
                    transition={{
                      duration: 1,
                      ease: [0.43, 0.13, 0.23, 0.96],
                      delay: isGridView ? index * 0.1 : 0,
                    }}
                    whileHover={{
                      scale: position.scale * 1.05,
                      zIndex: 50,
                      transition: { duration: 0.2 },
                    }}
                  >
                    {/* Stack View - Category Card */}
                    <AnimatePresence mode="wait">
                      {!isGridView && (
                        <motion.div
                          initial={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="flex flex-col h-full justify-between p-4 sm:p-6 md:p-8"
                        >
                          <div>
                            <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-1 sm:mb-2">
                              {card.title}
                            </h3>
                            <p className="text-xs sm:text-sm opacity-70 mb-2 sm:mb-3 font-medium">
                              {card.subtitle}
                            </p>
                          </div>
                          
                          <p className="text-[10px] sm:text-xs leading-relaxed opacity-60">
                            {card.description}
                          </p>

                          {/* Card Decorative Corner */}
                          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 w-6 h-6 sm:w-8 sm:h-8 border-2 border-current opacity-30 rounded-full" />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Grid View - Project Images Carousel */}
                    <AnimatePresence mode="wait">
                      {isGridView && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="relative h-full w-full"
                        >
                          {/* Top Label - Category Name */}
                          <div className="absolute top-0 left-0 right-0 bg-[#301822] text-white px-3 py-1.5 sm:px-4 sm:py-2 z-10">
                            <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider">{card.title}</p>
                          </div>

                          {/* Project Images Grid - 2x2 */}
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={carouselIndexes[card.id]}
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: -20 }}
                              transition={{ duration: 0.5 }}
                              className="grid grid-cols-2 gap-1.5 sm:gap-2 p-3 pt-9 sm:p-4 sm:pt-12 h-full"
                            >
                              {card.projects.map((project) => (
                                <div
                                  key={project.id}
                                  className={`${project.color} rounded-lg sm:rounded-xl flex flex-col items-center justify-center p-2 sm:p-3 hover:scale-105 transition-transform`}
                                >
                                  <div className="text-2xl sm:text-3xl md:text-4xl mb-1 sm:mb-2">{project.image}</div>
                                  <p className="text-[8px] sm:text-[10px] font-medium text-center text-black leading-tight">
                                    {project.name}
                                  </p>
                                </div>
                              ))}
                            </motion.div>
                          </AnimatePresence>

                         

                          {/* Carousel Dots */}
                          <div className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
                            {card.projects.map((_, idx) => (
                              <div
                                key={idx}
                                className={`w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full transition-all ${
                                  idx === carouselIndexes[card.id]
                                    ? 'bg-white w-3 sm:w-4'
                                    : 'bg-white/50'
                                }`}
                              />
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom CTA Section */}
        <motion.div
          className="mt-12 sm:mt-16 md:mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <motion.button
            className="px-6 py-3 sm:px-8 sm:py-4 bg-[#301822] text-white rounded-full font-semibold text-base sm:text-lg hover:bg-[#6a0310] transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={()=>{
                router.push('/portfolio');
            }}
          >
            Explore Full Portfolio
          </motion.button>
        </motion.div>
      </div>

      {/* Background Gradient Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#301822]/5 via-transparent to-[#db2579]/5 pointer-events-none" />
    </section>
  );
}
