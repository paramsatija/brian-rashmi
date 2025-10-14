'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

const artworkCards = [
    {
        id: 1,
        title: 'QIAF 2023',
        image: '/images/rashmi-speaking.jpg',
        bgColor: '#C41E3A',
        artist: 'Qatar International Art Festival',
    },
    {
        id: 2,
        title: 'Royal Commission',
        image: '/images/early-career.jpg',
        bgColor: '#9B59B6',
        artist: 'HH Sheikha Moza Abbaya',
    },
    {
        id: 3,
        title: 'Silk Paintings',
        image: '/images/feature-photo-2.jpg',
        bgColor: '#F39C12',
        artist: 'Designer Collection',
    },
    {
        id: 4,
        title: 'Qiaf 2019',
        image: '/images/qiaf-2019.jpg',
        bgColor: '#FF6B9D',
        artist: 'Hand-crafted Design',
    },
    {
        id: 5,
        title: 'Abstract Works',
        image: '/images/qiaf2021/qiaf2021-rashmi-live-painting.jpg',
        bgColor: '#3498DB',
        artist: 'Contemporary Art',
    },
];

const roles = ['Artist', 'Entrepreneur', 'Designer', 'Producer'];

export default function HeroSection() {
    const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
    const [cardSpacing, setCardSpacing] = useState(140);
    const router = useRouter();

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        // Handle responsive card spacing
        const updateSpacing = () => {
            if (window.innerWidth < 640) {
                setCardSpacing(70); // Mobile
            } else if (window.innerWidth < 768) {
                setCardSpacing(100); // Tablet
            } else {
                setCardSpacing(140); // Desktop
            }
        };

        updateSpacing();
        window.addEventListener('resize', updateSpacing);
        return () => window.removeEventListener('resize', updateSpacing);
    }, []);

    return (
        <section className="relative min-h-screen bg-[#FDF8F0] overflow-hidden flex items-center justify-center px-4 py-12 md:py-24">
            {/* Background decorative elements */}

            {/* Star decoration - top right */}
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
                <svg viewBox="0 0 100 100" fill="#4c020f">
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
                <svg viewBox="0 0 100 100" fill="none" stroke="#D4AF37" strokeWidth="2">
                    <path d="M20 80 L35 65 L45 75 L30 90 Z" fill="#D4AF37" opacity="0.5" />
                    <line x1="45" y1="75" x2="80" y2="40" strokeWidth="3" />
                    <circle cx="80" cy="40" r="8" fill="#4c020f" />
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
                <svg viewBox="0 0 100 100" fill="none" stroke="#4c020f" strokeWidth="2">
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
                    <path d="M60 40 L70 30 L75 35 L65 45 Z" fill="#4c020f" opacity="0.4" />
                    <circle cx="72.5" cy="32.5" r="1.5" fill="#D4AF37" />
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
                    <circle cx="50" cy="60" r="5" fill="#D4AF37" opacity="0.6" />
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
                    <circle cx="30" cy="10" r="3" fill="#4c020f" />
                    <circle cx="20" cy="25" r="3" fill="#9B59B6" />
                    <circle cx="10" cy="40" r="3" fill="#FF6B9D" />
                    <circle cx="30" cy="40" r="3" fill="#D4AF37" />
                    <circle cx="20" cy="55" r="3" fill="#4c020f" />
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
                            className="block text-[#4c020f]"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                        >
                            {roles[currentRoleIndex]}
                        </motion.span>
                        <motion.span 
                            className="block text-[#2d2d2d] mt-2 font-bold text-9xl"
                            initial={{ opacity: 0, scale: 0.8, y: 20 }}
                            animate={{ 
                                opacity: 1, 
                                scale: 1, 
                                y: 0,
                            }}
                            transition={{ 
                                duration: 0.8,
                                delay: 0.2,
                                ease: [0.43, 0.13, 0.23, 0.96]
                            }}
                        >
                            {/* Animate each letter */}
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
                                        color: '#4c020f',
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
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        <button
                            className="px-8 py-3 bg-[#4c020f] text-white rounded-full font-medium hover:bg-[#6d0315] transition-colors duration-300 text-sm"
                            onClick={() => {
                                router.push("/about")
                            }}
                        >
                            Explore My Journey
                        </button>
                        <button
                            className="px-8 py-3 bg-transparent text-black border-2 border-black rounded-full font-medium hover:bg-[#4c020f] hover:text-white transition-all duration-300 text-sm"
                            onClick={() => {
                                router.push("/portfolio")
                            }}
                        >
                            View Portfolio
                        </button>
                    </motion.div>
                </div>

                {/* Fanned Out Artwork Cards */}
                <div className="relative h-[350px] sm:h-[400px] md:h-[500px] flex items-center justify-center">
                    <div className="relative w-full max-w-4xl">
                        {artworkCards.map((card, index) => {
                            const totalCards = artworkCards.length;
                            const middleIndex = (totalCards - 1) / 2;
                            const offset = index - middleIndex;

                            // Calculate rotation and position for fan effect
                            const rotation = offset * 8; // Degrees of rotation
                            const translateX = offset * cardSpacing; // Responsive horizontal spacing
                            const translateY = Math.abs(offset) * 20; // Slight vertical curve
                            const scale = 1 - Math.abs(offset) * 0.05; // Slight scale variation
                            const zIndex = totalCards - Math.abs(offset); // Center cards on top

                            return (
                                <motion.div
                                    key={card.id}
                                    className="absolute left-1/2 top-1/2 w-[160px] h-[220px] sm:w-[200px] sm:h-[280px] md:w-[240px] md:h-[320px] rounded-2xl shadow-2xl overflow-hidden cursor-pointer"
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
                                                sizes="(max-width: 640px) 140px, (max-width: 768px) 180px, 220px"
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
            className="absolute top-0 left-[15%] bg-[#4c020f] text-white px-4 py-2 rounded-full text-xs font-medium shadow-lg"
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
                        className="absolute bottom-0 right-[5%] sm:right-[10%] md:right-[15%] bg-[#D4AF37] text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[10px] sm:text-xs font-medium shadow-lg"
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
                    <line x1="50" y1="10" x2="50" y2="90" stroke="#4c020f" strokeWidth="3" />
                    <circle cx="50" cy="50" r="4" fill="#D4AF37" />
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
                    <line x1="50" y1="15" x2="50" y2="85" stroke="#4c020f" strokeWidth="2.5" />
                </svg>
            </motion.div>
        </section>
    );
}
