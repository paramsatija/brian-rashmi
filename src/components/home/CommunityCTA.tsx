"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
// Artist community avatars - representing diverse artists and collectors
// Staggered layout matching the reference image
const communityMembers = [
    // Top area - left to right with varying heights (increased spacing from center)
    { id: 1, image: "👤", color: "bg-orange-200", position: { x: -600, y: -280 } },
    { id: 2, image: "👤", color: "bg-orange-200", position: { x: -520, y: -240 } },
    { id: 3, image: "👤", color: "bg-green-200", position: { x: -440, y: -260 } },
    { id: 4, image: "👤", color: "bg-purple-200", position: { x: -360, y: -245 } },
    { id: 5, image: "👤", color: "bg-gray-200", position: { x: -280, y: -265 } },
    { id: 6, image: "👤", color: "bg-pink-200", position: { x: -200, y: -250 } },
    { id: 7, image: "👤", color: "bg-indigo-200", position: { x: -120, y: -260 } },
    { id: 8, image: "👤", color: "bg-red-200", position: { x: -40, y: -270 } },
    { id: 9, image: "👤", color: "bg-cyan-200", position: { x: 40, y: -255 } },
    { id: 10, image: "👤", color: "bg-yellow-200", position: { x: 120, y: -265 } },
    { id: 11, image: "👤", color: "bg-rose-200", position: { x: 200, y: -250 } },
    { id: 12, image: "👤", color: "bg-teal-200", position: { x: 280, y: -260 } },
    { id: 13, image: "👤", color: "bg-blue-200", position: { x: 360, y: -245 } },
    { id: 14, image: "👤", color: "bg-violet-200", position: { x: 440, y: -255 } },
    { id: 15, image: "👤", color: "bg-amber-200", position: { x: 520, y: -270 } },
    { id: 16, image: "👤", color: "bg-red-300", position: { x: 600, y: -250 } },

    // Bottom area - left to right with varying heights (increased spacing from center)
    { id: 17, image: "👤", color: "bg-emerald-200", position: { x: -580, y: 270 } },
    { id: 18, image: "👤", color: "bg-sky-200", position: { x: -500, y: 280 } },
    { id: 19, image: "👤", color: "bg-pink-300", position: { x: -420, y: 265 } },
    { id: 20, image: "👤", color: "bg-lime-200", position: { x: -340, y: 275 } },
    { id: 21, image: "👤", color: "bg-fuchsia-200", position: { x: -260, y: 260 } },
    { id: 22, image: "👤", color: "bg-orange-300", position: { x: -180, y: 280 } },
    { id: 23, image: "👤", color: "bg-green-300", position: { x: -100, y: 270 } },
    { id: 24, image: "👤", color: "bg-purple-300", position: { x: -20, y: 275 } },
    { id: 25, image: "👤", color: "bg-cyan-300", position: { x: 60, y: 265 } },
    { id: 26, image: "👤", color: "bg-yellow-300", position: { x: 140, y: 280 } },
    { id: 27, image: "👤", color: "bg-rose-300", position: { x: 220, y: 270 } },
    { id: 28, image: "👤", color: "bg-teal-300", position: { x: 300, y: 275 } },
    { id: 29, image: "👤", color: "bg-blue-300", position: { x: 380, y: 260 } },
    { id: 30, image: "👤", color: "bg-indigo-300", position: { x: 460, y: 280 } },
    { id: 31, image: "👤", color: "bg-pink-400", position: { x: 540, y: 270 } },
];

export default function CommunityCTA() {
    const [showAvatars, setShowAvatars] = useState(false);

    useEffect(() => {
        // Show avatars after a delay
        const timer = setTimeout(() => {
            setShowAvatars(true);
        }, 500);
        return () => clearTimeout(timer);
    }, []);

    const router = useRouter();

    return (
        <section className="relative min-h-screen bg-[#fae6e6] py-32 overflow-hidden flex items-center justify-center">
            {/* Floating Community Members */}
            <div className="absolute inset-0 pointer-events-none overflow-visible">
                {communityMembers.map((member, index) => (
                    <motion.div
                        key={member.id}
                        className={`absolute ${member.color} rounded-2xl shadow-lg w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 flex items-center justify-center text-2xl md:text-3xl lg:text-4xl`}
                        style={{
                            left: "50%",
                            top: "50%",
                            marginLeft: "-40px", // Half of lg width (96px / 2)
                            marginTop: "-40px",  // Half of lg height
                        }}
                        initial={{
                            x: 0,
                            y: 0,
                            opacity: 0,
                            scale: 0.5,
                        }}
                        animate={
                            showAvatars
                                ? {
                                    x: member.position.x,
                                    y: member.position.y,
                                    opacity: 1,
                                    scale: 1,
                                }
                                : {}
                        }
                        transition={{
                            duration: 1,
                            delay: index * 0.03,
                            ease: [0.43, 0.13, 0.23, 0.96],
                        }}
                    >
                        <motion.div
                            animate={{
                                y: [0, -8, 0],
                                rotate: [0, 3, -3, 0],
                            }}
                            transition={{
                                duration: 3 + (index % 4),
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: index * 0.15,
                            }}
                        >
                            {member.image}
                        </motion.div>
                    </motion.div>
                ))}
            </div>

            {/* Center Content */}
            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    className="max-w-3xl mx-auto text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Main Heading */}
                    <motion.h2
                        className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-4"
                        style={{ fontFamily: "'Outfit', sans-serif" }}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Join a Global Community
                        <br />
                        <span className="text-black">of Art Lovers</span>
                    </motion.h2>

                    {/* Subtitle */}
                    <motion.p
                        className="text-base md:text-lg text-gray-600 mb-10"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        Connect with artists, collectors, and cultural enthusiasts from over 65 countries.
                        <br className="hidden sm:block" />
                        Be part of a movement that celebrates creativity and cultural exchange.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        <motion.button
                            className="px-8 py-3 bg-[#301822] text-white rounded-full font-semibold text-base hover:bg-[#6a0310] transition-colors shadow-md"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => router.push('/contact')}
                        >
                            Get in Touch
                        </motion.button>

                        <motion.button
                            className="px-8 py-3 bg-[#fae6e6] text-[#301822] border-2 border-[#301822] rounded-full font-semibold text-base hover:bg-[#301822] hover:text-white transition-colors"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => router.push('/portfolio')}
                        >
                            View Portfolio
                        </motion.button>
                    </motion.div>
                </motion.div>
            </div>

            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-white via-[#fae6e6]/50 to-white pointer-events-none" />
        </section>
    );
}
