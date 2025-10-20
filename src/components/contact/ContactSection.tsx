"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";

const contactInfo = [
  {
    id: 1,
    icon: "📧",
    label: "Email",
    value: "rashmi.maps@gmail.com",
    link: "mailto:rashmi.maps@gmail.com",
    color: "from-[#301822] to-[#db2579]",
  },
  {
    id: 2,
    icon: "📱",
    label: "Phone",
    value: "+974 5560 3845",
    link: "tel:+97455603845",
    color: "from-[#db2579] to-[#301822]",
  },
  
];

const organizations = [
  {
    id: 1,
    name: "MAPS International WLL",
    role: "Founder & Chairperson",
    website: "www.mapsqatar.com",
    link: "https://www.mapsqatar.com",
    icon: "🏢",
  },
  {
    id: 2,
    name: "Qatar International Art Festival",
    role: "Founder",
    website: "www.qiaf.net",
    link: "https://www.qiaf.net",
    icon: "🎨",
  },
  {
    id: 3,
    name: "SPIN-USA",
    role: "Board Member",
    website: "Service Projects for Indian Nationals",
    link: "#",
    icon: "🌍",
  },
  {
    id: 4,
    name: "Human Rights International Federation",
    role: "Chairperson - India",
    website: "Promoting Human Rights",
    link: "#",
    icon: "⚖️",
  },
];

const socialLinks = [
  {
    id: 1,
    name: "Facebook",
    icon: "📘",
    link: "https://facebook.com/rashmi.agarwal",
    color: "hover:text-blue-600",
  },
  {
    id: 2,
    name: "Instagram",
    icon: "📷",
    link: "https://instagram.com/rashmi.agarwal",
    color: "hover:text-pink-600",
  },
  {
    id: 3,
    name: "LinkedIn",
    icon: "💼",
    link: "https://linkedin.com/in/rashmi-agarwal",
    color: "hover:text-blue-700",
  },
];

export default function ContactSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("sending");
    
    // Simulate form submission
    setTimeout(() => {
      setFormStatus("sent");
      setFormData({ name: "", email: "", subject: "", message: "" });
      
      setTimeout(() => {
        setFormStatus("idle");
      }, 3000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="relative py-16 sm:py-20 md:py-24 bg-gradient-to-br from-[#301822] via-[#6a0414] to-[#301822] overflow-hidden min-h-screen flex items-center">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-[#db2579]/30 to-transparent rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-[#fae6e6]/20 to-transparent rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 w-80 h-80 bg-gradient-to-br from-purple-500/20 to-transparent rounded-full blur-3xl"
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.15, 0.3, 0.15],
            x: [-50, 50, -50],
            y: [-50, 50, -50],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />

        {/* Floating Shapes */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              background: i % 3 === 0 ? '#db2579' : i % 2 === 0 ? '#fae6e6' : '#ff69b4',
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Floating Interactive Elements */}
      <motion.div
        className="absolute top-[15%] right-[8%] bg-gradient-to-br from-[#db2579] to-[#FFD700] text-[#2d2d2d] px-6 py-3 rounded-full text-sm font-bold shadow-2xl z-10 backdrop-blur-sm border-2 border-[#fae6e6]/30"
        initial={{ opacity: 0, y: -20, rotate: -15 }}
        animate={{ opacity: 1, y: [0, -15, 0], rotate: [-15, 0, -15] }}
        transition={{
          opacity: { duration: 0.6, delay: 1 },
          y: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 },
          rotate: { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }}
        whileHover={{ scale: 1.1, rotate: 5 }}
      >
        ✨ Artist
      </motion.div>

      <motion.div
        className="absolute top-[25%] left-[12%] bg-gradient-to-br from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full text-sm font-bold shadow-2xl z-10 backdrop-blur-sm border-2 border-white/30"
        initial={{ opacity: 0, y: -20, rotate: 15 }}
        animate={{ opacity: 1, y: [0, -12, 0], rotate: [15, 0, 15] }}
        transition={{
          opacity: { duration: 0.6, delay: 1.3 },
          y: { duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1.3 },
          rotate: { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
        }}
        whileHover={{ scale: 1.1, rotate: -5 }}
      >
        🎨 Designer
      </motion.div>

      <motion.div
        className="absolute bottom-[20%] right-[15%] bg-gradient-to-br from-teal-400 to-cyan-500 text-white px-6 py-3 rounded-full text-sm font-bold shadow-2xl z-10 backdrop-blur-sm border-2 border-white/30"
        initial={{ opacity: 0, y: 20, rotate: -10 }}
        animate={{ opacity: 1, y: [0, 12, 0], rotate: [-10, 5, -10] }}
        transition={{
          opacity: { duration: 0.6, delay: 1.6 },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.6 },
          rotate: { duration: 5, repeat: Infinity, ease: "easeInOut" }
        }}
        whileHover={{ scale: 1.1, rotate: 10 }}
      >
        🏆 Entrepreneur
      </motion.div>

      {/* Decorative geometric shapes */}
      <motion.div
        className="absolute top-[40%] right-[5%] w-24 h-24 opacity-20"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full text-[#db2579]">
          <path d="M50 10 L61 35 L88 35 L67 52 L77 77 L50 60 L23 77 L33 52 L12 35 L39 35 Z" fill="currentColor" />
        </svg>
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10" ref={containerRef}>
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 sm:mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-sm font-medium tracking-[0.3em] text-[#db2579] uppercase">
              Get In Touch
            </span>
          </motion.div>

          <motion.h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light mb-6 tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <span className="text-[#fae6e6] block mb-2">Let's Create</span>
            <motion.span
              className="text-transparent bg-clip-text bg-gradient-to-r from-[#db2579] via-[#FFD700] to-[#db2579] font-normal"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                backgroundSize: "200% 100%",
              }}
            >
              Together
            </motion.span>
          </motion.h2>

          <motion.div
            className="flex items-center justify-center gap-4 mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="w-16 h-[2px] bg-gradient-to-r from-transparent to-[#fae6e6]" />
            <div className="w-3 h-3 rounded-full bg-[#db2579] animate-pulse" />
            <div className="w-32 h-[2px] bg-gradient-to-r from-[#fae6e6] to-[#db2579]" />
            <div className="w-3 h-3 rounded-full bg-[#fae6e6] animate-pulse" />
            <div className="w-16 h-[2px] bg-gradient-to-r from-[#db2579] to-transparent" />
          </motion.div>

          <motion.p
            className="text-lg sm:text-xl text-[#fae6e6]/80 max-w-2xl mx-auto font-light leading-relaxed"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            I'd love to hear from you about collaborations, projects, or just to connect.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 max-w-7xl mx-auto">
          {/* Left Column - Contact Info */}
          <div className="space-y-8 sm:space-y-10">
            {/* Contact Methods */}
            <div>
              <motion.h3
                className="text-2xl sm:text-3xl font-light text-[#fae6e6] mb-6"
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                Direct Contact
              </motion.h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={info.id}
                    href={info.link}
                    className="block group"
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                    whileHover={{ x: 5, scale: 1.02 }}
                  >
                    <div className="relative overflow-hidden bg-gradient-to-br from-[#fae6e6]/10 to-[#fae6e6]/5 backdrop-blur-xl rounded-2xl p-6 flex items-center gap-4 shadow-lg hover:shadow-2xl transition-all border border-[#fae6e6]/20 hover:border-[#db2579]/50">
                      {/* Animated gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-r from-[#db2579]/0 via-[#db2579]/10 to-[#db2579]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      <motion.div 
                        className="relative z-10 text-5xl"
                        whileHover={{ rotate: 360, scale: 1.2 }}
                        transition={{ duration: 0.6 }}
                      >
                        {info.icon}
                      </motion.div>
                      <div className="relative z-10">
                        <p className="text-xs sm:text-sm text-[#db2579] mb-1 uppercase tracking-wide font-medium">{info.label}</p>
                        <p className="text-base sm:text-lg font-semibold text-[#fae6e6] group-hover:text-[#db2579] transition-colors">{info.value}</p>
                      </div>

                      {/* Arrow indicator */}
                      <motion.div 
                        className="ml-auto relative z-10 text-[#db2579] opacity-0 group-hover:opacity-100 transition-opacity"
                        initial={{ x: -10 }}
                        whileHover={{ x: 0 }}
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </motion.div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Social Media
            <div>
              <motion.h3
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6"
              
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                Follow Me
              </motion.h3>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.id}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-5xl sm:text-6xl transition-all opacity-70 hover:opacity-100"
                    initial={{ opacity: 0, scale: 0, rotate: -180 }}
                    animate={isInView ? { opacity: 0.7, scale: 1, rotate: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.9 + index * 0.1, type: "spring" }}
                    whileHover={{ scale: 1.2, rotate: 5, opacity: 1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div> */}

            {/* Organizations */}
            <div>
              <motion.h3
                className="text-2xl sm:text-3xl font-light text-[#fae6e6] mb-6"
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 1 }}
              >
                My Organizations
              </motion.h3>
              <div className="space-y-4">
                {organizations.map((org, index) => (
                  <motion.div
                    key={org.id}
                    className="group relative overflow-hidden bg-gradient-to-br from-[#fae6e6]/10 to-[#fae6e6]/5 backdrop-blur-xl rounded-xl p-5 sm:p-6 shadow-lg hover:shadow-2xl transition-all border border-[#fae6e6]/20 hover:border-[#db2579]/50"
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 1.1 + index * 0.1 }}
                    whileHover={{ x: 5, scale: 1.02 }}
                  >
                    {/* Animated gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-pink-500/10 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="relative z-10 flex items-start gap-3">
                      <motion.div 
                        className="text-3xl sm:text-4xl"
                        whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.2 }}
                        transition={{ duration: 0.5 }}
                      >
                        {org.icon}
                      </motion.div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-[#fae6e6] text-base sm:text-lg mb-1 group-hover:text-[#db2579] transition-colors">{org.name}</h4>
                        <p className="text-sm text-[#db2579] mb-2 font-medium">{org.role}</p>
                        <a
                          href={org.link}
                          className="text-xs sm:text-sm text-[#fae6e6]/70 hover:text-[#db2579] transition-colors inline-flex items-center gap-2 group-hover:gap-3 duration-300"
                        >
                          {org.website}
                          {org.link !== "#" && (
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                          )}
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="relative overflow-hidden bg-gradient-to-br from-[#fae6e6]/15 to-[#fae6e6]/5 backdrop-blur-2xl rounded-3xl shadow-2xl p-6 sm:p-8 md:p-10 border border-[#fae6e6]/30">
              {/* Animated corner accents */}
              <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-[#db2579] opacity-50" />
              <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-[#db2579] opacity-50" />
              
              {/* Floating particles inside form */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(10)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 rounded-full bg-[#db2579]"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                    }}
                    animate={{
                      y: [0, -20, 0],
                      opacity: [0, 0.6, 0],
                    }}
                    transition={{
                      duration: 2 + Math.random() * 2,
                      repeat: Infinity,
                      delay: Math.random() * 3,
                    }}
                  />
                ))}
              </div>

              <h3 className="relative z-10 text-2xl sm:text-3xl font-light text-[#fae6e6] mb-6 sm:mb-8">
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="relative z-10 space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#db2579] mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-xl border-2 border-[#fae6e6]/30 bg-[#fae6e6]/10 backdrop-blur-sm focus:border-[#db2579] focus:bg-[#fae6e6]/20 focus:outline-none transition-all text-[#fae6e6] placeholder-[#fae6e6]/50"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#db2579] mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-xl border-2 border-[#fae6e6]/30 bg-[#fae6e6]/10 backdrop-blur-sm focus:border-[#db2579] focus:bg-[#fae6e6]/20 focus:outline-none transition-all text-[#fae6e6] placeholder-[#fae6e6]/50"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-[#db2579] mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-xl border-2 border-[#fae6e6]/30 bg-[#fae6e6]/10 backdrop-blur-sm focus:border-[#db2579] focus:bg-[#fae6e6]/20 focus:outline-none transition-all text-[#fae6e6] placeholder-[#fae6e6]/50"
                    placeholder="Project Inquiry"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#db2579] mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3.5 rounded-xl border-2 border-[#fae6e6]/30 bg-[#fae6e6]/10 backdrop-blur-sm focus:border-[#db2579] focus:bg-[#fae6e6]/20 focus:outline-none transition-all resize-none text-[#fae6e6] placeholder-[#fae6e6]/50"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <motion.button
                  type="submit"
                  className={`relative overflow-hidden w-full py-4 rounded-xl font-semibold text-base transition-all ${
                    formStatus === "sent"
                      ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white"
                      : "bg-gradient-to-r from-[#db2579] to-[#FFD700] text-[#2d2d2d] hover:shadow-2xl hover:shadow-[#db2579]/50"
                  }`}
                  whileHover={{ scale: formStatus === "idle" ? 1.02 : 1 }}
                  whileTap={{ scale: formStatus === "idle" ? 0.98 : 1 }}
                  disabled={formStatus === "sending" || formStatus === "sent"}
                >
                  {/* Button shine effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    animate={{
                      x: ["-100%", "100%"],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 1,
                    }}
                  />
                  <span className="relative z-10">
                    {formStatus === "idle" && "Send Message →"}
                    {formStatus === "sending" && "Sending..."}
                    {formStatus === "sent" && "✓ Message Sent!"}
                    {formStatus === "error" && "Try Again"}
                  </span>
                </motion.button>
              </form>

              {formStatus === "sent" && (
                <motion.p
                  className="mt-4 text-center text-[#db2579] font-medium text-sm"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  Thank you! I'll get back to you soon.
                </motion.p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
