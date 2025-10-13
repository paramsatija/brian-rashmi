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
    color: "from-[#4c020f] to-[#D4AF37]",
  },
  {
    id: 2,
    icon: "📱",
    label: "Phone",
    value: "+974 5560 3845",
    link: "tel:+97455603845",
    color: "from-[#D4AF37] to-[#4c020f]",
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
    <section className="relative py-16 sm:py-20 md:py-24 bg-white overflow-hidden min-h-screen flex items-center">
      {/* Floating Name Badges - Similar to the reference design */}
      <motion.div
        className="absolute top-[15%] right-[8%] bg-[#4c020f] text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: [0, -15, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 1 },
          y: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }
        }}
      >
        @rashmi
      </motion.div>

      <motion.div
        className="absolute top-[25%] left-[12%] bg-blue-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: [0, -12, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 1.3 },
          y: { duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1.3 }
        }}
      >
        @artist
      </motion.div>

      <motion.div
        className="absolute bottom-[20%] right-[15%] bg-teal-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: [0, 12, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 1.6 },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.6 }
        }}
      >
        @designer
      </motion.div>

      {/* Subtle decorative elements */}
      <motion.div
        className="absolute top-[40%] right-[5%] w-20 h-20 opacity-5"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full text-gray-400">
          <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="2" />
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
          <motion.h2
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6"
          
          >
            Let's{" "}
            <motion.span
              className="text-[#4c020f]"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Connect
            </motion.span>
          </motion.h2>
          <motion.p
            className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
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
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6"
                
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                Get in Touch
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
                    whileHover={{ x: 5 }}
                  >
                    <div className="bg-white rounded-2xl p-5 sm:p-6 flex items-center gap-4 shadow-md hover:shadow-xl transition-all border border-gray-100">
                      <div className="text-4xl sm:text-5xl">{info.icon}</div>
                      <div>
                        <p className="text-xs sm:text-sm text-gray-500 mb-1 uppercase tracking-wide font-medium">{info.label}</p>
                        <p className="text-base sm:text-lg font-semibold text-gray-900">{info.value}</p>
                      </div>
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
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6"
              
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 1 }}
              >
                Organizations
              </motion.h3>
              <div className="space-y-4">
                {organizations.map((org, index) => (
                  <motion.div
                    key={org.id}
                    className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-5 sm:p-6 shadow-md hover:shadow-xl transition-all border border-gray-100"
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 1.1 + index * 0.1 }}
                    whileHover={{ x: 5, scale: 1.02 }}
                  >
                    <div className="flex items-start gap-3">
                      <motion.div 
                        className="text-3xl sm:text-4xl"
                        whileHover={{ rotate: 10, scale: 1.1 }}
                      >
                        {org.icon}
                      </motion.div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900 text-base sm:text-lg mb-1">{org.name}</h4>
                        <p className="text-sm text-[#4c020f] mb-2 font-medium">{org.role}</p>
                        <a
                          href={org.link}
                          className="text-xs sm:text-sm text-gray-600 hover:text-[#4c020f] transition-colors inline-flex items-center gap-1"
                        >
                          {org.website}
                          {org.link !== "#" && <span>→</span>}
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
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl shadow-2xl p-6 sm:p-8 md:p-10 border border-gray-200">
              <h3
                className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8"
                
              >
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-[#4c020f] focus:outline-none transition-colors bg-white"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-[#4c020f] focus:outline-none transition-colors bg-white"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-[#4c020f] focus:outline-none transition-colors bg-white"
                    placeholder="Project Inquiry"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-[#4c020f] focus:outline-none transition-colors resize-none bg-white"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <motion.button
                  type="submit"
                  className={`w-full py-4 rounded-xl font-semibold text-base transition-all ${
                    formStatus === "sent"
                      ? "bg-green-600 text-white"
                      : "bg-[#4c020f] text-white hover:bg-[#6a0310] shadow-lg hover:shadow-xl"
                  }`}
                  whileHover={{ scale: formStatus === "idle" ? 1.02 : 1 }}
                  whileTap={{ scale: formStatus === "idle" ? 0.98 : 1 }}
                  disabled={formStatus === "sending" || formStatus === "sent"}
                >
                  {formStatus === "idle" && "Send Message →"}
                  {formStatus === "sending" && "Sending..."}
                  {formStatus === "sent" && "✓ Message Sent!"}
                  {formStatus === "error" && "Try Again"}
                </motion.button>
              </form>

              {formStatus === "sent" && (
                <motion.p
                  className="mt-4 text-center text-green-600 font-medium text-sm"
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
