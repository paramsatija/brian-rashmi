'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { usePageTransition } from '@/components/transitions/PageTransitionProvider';

/**
 * HeroSection Component
 * 
 * Main landing section featuring:
 * - Animated role rotation (Artist, Entrepreneur, Designer, Producer)
 * - Fanned artwork cards with interactive hover effects
 * - Decorative animated background elements (butterflies, sparkles, doodles)
 * - Responsive layout adapting to mobile/tablet/desktop
 * 
 * Performance Note: Multiple SVG animations run simultaneously for visual richness
 */

// Configuration for the fanned artwork cards displayed in hero
// Now featuring prestigious awards and recognition
const artworkCards = [
    {
        id: 1,
        title: 'ICSME 2024',
        image: '/images/awards-features-recognition/Award%20at%20the%20International%20Conference%20on%20SMEs%20(ICSME)%202024.jpg',
        bgColor: '#301822',
        artist: 'International Recognition',
    },
    {
        id: 2,
        title: 'Global Business Awards',
        image: '/images/awards-features-recognition/American%20Global%20Business%20Awards%202025.jpg',
        bgColor: '#2C5F8D',
        artist: 'American Global Business Awards 2025',
    },
    {
        id: 3,
        title: 'Featured in HuffMag',
        image: '/images/awards-features-recognition/Huffmag-feature.jpg',
        bgColor: '#db2579',
        artist: 'Media Recognition',
    },
    {
        id: 4,
        title: 'Top Arab Cultural Leaders',
        image: '/images/awards-features-recognition/Top%20Arab%20Cultural%20Leaders%202025%20recognition.jpg',
        bgColor: '#8B4789',
        artist: 'Cultural Leadership 2025',
    },
    {
        id: 5,
        title: 'Women\'s Empowerment',
        image: '/images/awards-features-recognition/Award%20for%20Global%20Leadership%20in%20Women%E2%80%99s%20Empowerment.jpg',
        bgColor: '#C41E3A',
        artist: 'Global Leadership Award',
    },
];

// Rotating roles displayed above Rashmi's name
// Changes every 2 seconds to showcase different aspects of her work
const roles = ['Artist', 'Entrepreneur', 'Designer', 'Producer'];

export default function HeroSection() {
    // Track which role is currently displayed (cycles through roles array)
    const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
    
    // Dynamic spacing between cards based on screen size
    // Larger screens = more spread out, mobile = tighter grouping
    const [cardSpacing, setCardSpacing] = useState(190);
    
    const router = useRouter();
    const { startTransition } = usePageTransition();

    // Auto-rotate through roles every 2 seconds for dynamic effect
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }, 2000); // 2000ms = 2 seconds per role
        return () => clearInterval(interval);
    }, []);

    // Responsive card spacing: adjusts based on viewport width
    // Ensures cards don't overlap on smaller screens
    useEffect(() => {
        const updateSpacing = () => {
            if (window.innerWidth < 640) {
                setCardSpacing(80); // Mobile (wider spread)
            } else if (window.innerWidth < 768) {
                setCardSpacing(120); // Tablet (wider spread)
            } else {
                setCardSpacing(190); // Desktop (even wider spread - Option 1)
            }
        };

        updateSpacing();
        window.addEventListener('resize', updateSpacing);
        return () => window.removeEventListener('resize', updateSpacing);
    }, []);

    return (
        <section className="relative min-h-screen bg-[#fae6e6] overflow-hidden flex items-center justify-center px-4 py-12 md:py-24">
            {/* 
                Background Decorative Elements
                All decorative SVGs use subtle animations and low opacity to add visual interest
                without distracting from main content. Each element has a unique animation loop.
            */}

            {/* Star decoration - top right - rotating with pulsing scale */}
            <motion.div
                className="absolute top-20 right-20 w-32 h-32 opacity-10"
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

            {/* Paintbrush illustration - top left */}
            <motion.div
                className="absolute top-32 left-16 w-24 h-24 opacity-15"
                animate={{
                    rotate: [-5, 5, -5],
                    y: [0, -10, 0],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            >
                <svg viewBox="0 0 100 100" fill="none" stroke="#db2579" strokeWidth="2">
                    <path d="M20 80 L35 65 L45 75 L30 90 Z" fill="#db2579" opacity="0.5" />
                    <line x1="45" y1="75" x2="80" y2="40" strokeWidth="3" />
                    <circle cx="80" cy="40" r="8" fill="#301822" />
                </svg>
            </motion.div>

            {/* Sparkles - scattered */}
            <motion.div
                className="absolute top-[15%] right-[30%] w-8 h-8"
                animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            >
                <svg viewBox="0 0 20 20" fill="#FF6B9D">
                    <path d="M10 0 L11 9 L20 10 L11 11 L10 20 L9 11 L0 10 L9 9 Z" />
                </svg>
            </motion.div>

            <motion.div
                className="absolute top-[25%] left-[25%] w-6 h-6"
                animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.4, 0.7, 0.4],
                }}
                transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 0.5,
                }}
            >
                <svg viewBox="0 0 20 20" fill="#9B59B6">
                    <path d="M10 0 L11 9 L20 10 L11 11 L10 20 L9 11 L0 10 L9 9 Z" />
                </svg>
            </motion.div>

            <motion.div
                className="absolute bottom-[30%] right-[20%] w-7 h-7"
                animate={{
                    scale: [1, 1.4, 1],
                    opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 1,
                }}
            >
                <svg viewBox="0 0 20 20" fill="#F39C12">
                    <path d="M10 0 L11 9 L20 10 L11 11 L10 20 L9 11 L0 10 L9 9 Z" />
                </svg>
            </motion.div>

            {/* Hand-drawn circle doodles */}
            <motion.div
                className="absolute bottom-[20%] left-[15%] w-16 h-16 opacity-20"
                animate={{
                    rotate: [0, 360],
                }}
                transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: 'linear',
                }}
            >
                <svg viewBox="0 0 100 100" fill="none" stroke="#301822" strokeWidth="2">
                    <circle cx="50" cy="50" r="40" strokeDasharray="5,5" />
                    <circle cx="50" cy="50" r="30" strokeDasharray="3,3" opacity="0.6" />
                </svg>
            </motion.div>

            {/* Abstract swirl - bottom right */}
            <motion.div
                className="absolute bottom-16 right-[10%] w-20 h-20 opacity-15"
                animate={{
                    rotate: [0, -360],
                    scale: [1, 1.1, 1],
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: 'linear',
                }}
            >
                <svg viewBox="0 0 100 100" fill="none" stroke="#9B59B6" strokeWidth="2.5">
                    <path d="M50 10 Q70 30 50 50 Q30 70 50 90" strokeLinecap="round" />
                    <path d="M50 10 Q30 30 50 50 Q70 70 50 90" strokeLinecap="round" opacity="0.6" />
                </svg>
            </motion.div>

            {/* Needle and thread illustration - mid-left */}
            <motion.div
                className="absolute top-[45%] left-[8%] w-20 h-20 opacity-12"
                animate={{
                    x: [0, 5, 0],
                    y: [0, -5, 0],
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            >
                <svg viewBox="0 0 100 100" fill="none" stroke="#FF6B9D" strokeWidth="2">
                    <line x1="20" y1="80" x2="60" y2="40" strokeWidth="1.5" strokeDasharray="2,2" />
                    <path d="M60 40 L70 30 L75 35 L65 45 Z" fill="#301822" opacity="0.4" />
                    <circle cx="72.5" cy="32.5" r="1.5" fill="#db2579" />
                </svg>
            </motion.div>

            {/* Lotus/flower doodle - top center */}
            <motion.div
                className="absolute top-[10%] left-[45%] w-16 h-16 opacity-12"
                animate={{
                    scale: [1, 1.15, 1],
                    rotate: [0, 5, 0, -5, 0],
                }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            >
                <svg viewBox="0 0 100 100" fill="none">
                    <ellipse cx="50" cy="60" rx="12" ry="20" fill="#9B59B6" opacity="0.3" />
                    <ellipse cx="50" cy="60" rx="12" ry="20" fill="#9B59B6" opacity="0.3" transform="rotate(60 50 60)" />
                    <ellipse cx="50" cy="60" rx="12" ry="20" fill="#9B59B6" opacity="0.3" transform="rotate(120 50 60)" />
                    <ellipse cx="50" cy="60" rx="12" ry="20" fill="#FF6B9D" opacity="0.4" transform="rotate(30 50 60)" />
                    <ellipse cx="50" cy="60" rx="12" ry="20" fill="#FF6B9D" opacity="0.4" transform="rotate(90 50 60)" />
                    <ellipse cx="50" cy="60" rx="12" ry="20" fill="#FF6B9D" opacity="0.4" transform="rotate(150 50 60)" />
                    <circle cx="50" cy="60" r="5" fill="#db2579" opacity="0.6" />
                </svg>
            </motion.div>

            {/* Decorative dots pattern */}
            <motion.div
                className="absolute top-[60%] right-[12%] opacity-20"
                animate={{
                    y: [0, -15, 0],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            >
                <svg width="40" height="60" viewBox="0 0 40 60">
                    <circle cx="10" cy="10" r="3" fill="#F39C12" />
                    <circle cx="30" cy="10" r="3" fill="#301822" />
                    <circle cx="20" cy="25" r="3" fill="#9B59B6" />
                    <circle cx="10" cy="40" r="3" fill="#FF6B9D" />
                    <circle cx="30" cy="40" r="3" fill="#db2579" />
                    <circle cx="20" cy="55" r="3" fill="#301822" />
                </svg>
            </motion.div>

            <div className="container mx-auto max-w-6xl">
                {/* Centered Text Content */}
                <div className="text-center mb-2">
                    <motion.h1
                        className="text-5xl md:text-4xl 2xl:text-7xl  mb-4 leading-tight"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <motion.span
                            key={currentRoleIndex}
                            className="block text-[#301822]"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                        >
                            {roles[currentRoleIndex]}
                        </motion.span>
                          <motion.span 
                            className="block text-[#2d2d2d] mt-2 font-bold text-6xl md:text-8xl lg:text-9xl"
                            initial={{ opacity: 0, scale: 0.8, y: 20 }}
                            animate={{ 
                                opacity: 1, 
                                scale: 1, 
                                y: 0,
                            }}
                            transition={{ 
                                duration: 0.8,
                                delay: 0.2,
                                ease: [0.43, 0.13, 0.23, 0.96] // Custom cubic-bezier for smooth entrance
                            }}
                        >
                            {/* 
                                Letter-by-letter animation for name
                                Each letter animates in sequence with 0.03s stagger for fluid reveal
                                Individual letters are hoverable for playful interaction
                            */}
                            {'Rashmi Agarwal'.split('').map((letter, index) => (
                                <motion.span
                                    key={index}
                                    className="inline-block"
                                    initial={{ opacity: 0, y: 50, rotateX: 90 }}
                                    animate={{ 
                                        opacity: 1, 
                                        y: 0,
                                        rotateX: 0,
                                    }}
                                    transition={{
                                        duration: 0.6,
                                        delay: 0.3 + (index * 0.03),
                                        ease: [0.43, 0.13, 0.23, 0.96]
                                    }}
                                    whileHover={{
                                        scale: 1.2,
                                        color: '#301822',
                                        textShadow: '0 0 8px rgba(212, 175, 55, 0.5)',
                                        transition: { duration: 0.2 }
                                    }}
                                    style={{
                                        display: letter === ' ' ? 'inline' : 'inline-block',
                                        marginRight: letter === ' ' ? '0.3em' : '0',
                                    }}
                                >
                                    {letter === ' ' ? '\u00A0' : letter}
                                </motion.span>
                            ))}
                        </motion.span>
                    </motion.h1>

                    <motion.p
                        className="text-base md:text-lg text-[#2d2d2d]/80 mb-6 max-w-2xl mx-auto italic"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        "Give the world the best you have, and the best will come to you."
                    </motion.p>

                    <motion.div
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-2"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        <button
                            className="px-8 py-3 bg-[#301822] text-white rounded-full font-medium hover:bg-[#6d0315] transition-colors duration-300 text-sm"
                            onClick={() => {
                                startTransition("About");
                                setTimeout(() => {
                                    router.push("/about");
                                }, 500);
                            }}
                        >
                            Explore My Journey
                        </button>
                        <button
                            className="px-8 py-3 bg-transparent text-black border-2 border-black rounded-full font-medium hover:bg-[#301822] hover:text-white transition-all duration-300 text-sm"
                            onClick={() => {
                                startTransition("Portfolio");
                                setTimeout(() => {
                                    router.push("/portfolio");
                                }, 500);
                            }}
                        >
                            View Portfolio
                        </button>
                    </motion.div>
                </div>

                {/* Fanned Out Artwork Cards - Moved up for better composition */}
                <div className="relative h-[500px] sm:h-[600px] md:h-[700px] flex items-center justify-center -mt-12">
                    <div className="relative w-full max-w-4xl">
                        {artworkCards.map((card, index) => {
                            const totalCards = artworkCards.length;
                            const middleIndex = (totalCards - 1) / 2; // Center point of the fan
                            const offset = index - middleIndex; // Distance from center (-2, -1, 0, 1, 2)

                            /**
                             * Fan Effect Calculations:
                             * - rotation: 11° per card from center creates the fan spread
                             * - translateX: Horizontal spacing (responsive via cardSpacing state)
                             * - translateY: Cards further from center sit slightly lower (20px per offset)
                             * - scale: Outer cards slightly smaller (0.05 reduction per offset from center)
                             * - zIndex: Center cards appear on top of the stack
                             */
                            const rotation = offset * 11; // 11° rotation per card from center (wider fan!)
                            const translateX = offset * cardSpacing; // Horizontal spread (dynamic)
                            const translateY = Math.abs(offset) * 20; // Vertical curve for depth
                            const scale = 1 - Math.abs(offset) * 0.05; // Subtle size variation
                            const zIndex = totalCards - Math.abs(offset); // Stacking order

                            return (
                                <motion.div
                                    key={card.id}
                                    className="absolute left-1/2 top-1/2 w-[220px] h-[300px] sm:w-[270px] sm:h-[370px] md:w-[320px] md:h-[440px] rounded-2xl shadow-2xl overflow-hidden cursor-pointer"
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
                                        scale: 1.1,
                                        rotate: 0,
                                        y: '-60%',
                                        zIndex: 100,
                                        transition: { duration: 0.3 },
                                    }}
                                    transition={{
                                        duration: 0.8,
                                        delay: 0.8 + index * 0.1,
                                        ease: [0.43, 0.13, 0.23, 0.96],
                                    }}
                                >
                                    {/* Card content with proper padding and image placement */}
                                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-white/10 to-transparent p-3 sm:p-4 md:p-6">
                                        <div className="relative w-full h-full bg-white/20 rounded-xl overflow-hidden mb-2 sm:mb-3 md:mb-4">
                                            {/* Image that respects the container */}
                                            <Image
                                                src={card.image}
                                                alt={card.title}
                                                fill
                                                className="object-cover"
                                                sizes="(max-width: 640px) 220px, (max-width: 768px) 270px, 320px"
                                            />
                                            {/* Gradient overlay for text readability */}
                                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40" />
                                        </div>
                                        <p className="text-white font-medium text-xs sm:text-sm text-center drop-shadow-lg">
                                            {card.title}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Floating tags with portfolio context
          <motion.div
            className="absolute top-0 left-[15%] bg-[#301822] text-white px-4 py-2 rounded-full text-xs font-medium shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: 1,
              y: [0, -10, 0],
            }}
            transition={{
              opacity: { duration: 0.6, delay: 1.5 },
              y: {
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 1.5,
              },
            }}
          >
            QIAF Founder
          </motion.div> */}

                    <motion.div
                        className="absolute bottom-0 right-[5%] sm:right-[10%] md:right-[15%] bg-[#db2579] text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[10px] sm:text-xs font-medium shadow-lg"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{
                            opacity: 1,
                            y: [0, 10, 0],
                        }}
                        transition={{
                            opacity: { duration: 0.6, delay: 1.7 },
                            y: {
                                duration: 3,
                                repeat: Infinity,
                                ease: 'easeInOut',
                                delay: 1.7,
                            },
                        }}
                    >
                        Award Winner
                    </motion.div>
                </div>
            </div>

            {/* Animated butterfly decoration - with color variation */}
            <motion.div
                className="absolute bottom-10 left-10 w-20 h-20 opacity-25"
                animate={{
                    x: [0, 100, 200, 100, 0],
                    y: [0, -50, -30, -60, 0],
                    rotate: [0, 90, 180, 270, 360],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            >
                <svg viewBox="0 0 100 100" fill="none">
                    <ellipse cx="50" cy="30" rx="15" ry="20" fill="#FF6B9D" opacity="0.6" />
                    <ellipse cx="50" cy="70" rx="15" ry="20" fill="#FF6B9D" opacity="0.6" />
                    <ellipse cx="30" cy="30" rx="20" ry="25" fill="#9B59B6" opacity="0.5" />
                    <ellipse cx="70" cy="30" rx="20" ry="25" fill="#9B59B6" opacity="0.5" />
                    <line x1="50" y1="10" x2="50" y2="90" stroke="#301822" strokeWidth="3" />
                    <circle cx="50" cy="50" r="4" fill="#db2579" />
                </svg>
            </motion.div>

            {/* Additional floating butterfly */}
            <motion.div
                className="absolute top-[40%] right-[5%] w-16 h-16 opacity-20"
                animate={{
                    x: [0, -80, -40, -100, 0],
                    y: [0, 40, 20, 50, 0],
                    rotate: [0, -90, -180, -270, -360],
                }}
                transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 2,
                }}
            >
                <svg viewBox="0 0 100 100" fill="none">
                    <ellipse cx="50" cy="30" rx="12" ry="16" fill="#F39C12" opacity="0.6" />
                    <ellipse cx="50" cy="70" rx="12" ry="16" fill="#F39C12" opacity="0.6" />
                    <ellipse cx="32" cy="30" rx="16" ry="20" fill="#3498DB" opacity="0.5" />
                    <ellipse cx="68" cy="30" rx="16" ry="20" fill="#3498DB" opacity="0.5" />
                    <line x1="50" y1="15" x2="50" y2="85" stroke="#301822" strokeWidth="2.5" />
                </svg>
            </motion.div>
        </section>
    );
}
