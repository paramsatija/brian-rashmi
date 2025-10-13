'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const partners = [
  {
    id: 1,
    name: 'Qatar Museums',
    logo: 'QM',
    category: 'Cultural Institution',
  },
  {
    id: 2,
    name: 'Ministry of Culture',
    logo: 'MOC',
    category: 'Government Partner',
  },
  {
    id: 3,
    name: 'Qatar Foundation',
    logo: 'QF',
    category: 'Educational Partner',
  },
  {
    id: 4,
    name: 'MAPS International',
    logo: 'MAPS',
    category: 'Business',
  },
  {
    id: 5,
    name: 'Art Gallery Network',
    logo: 'AGN',
    category: 'Gallery Partner',
  },
  {
    id: 6,
    name: 'Design Council',
    logo: 'DC',
    category: 'Design Partner',
  },
  {
    id: 7,
    name: 'UNESCO Qatar',
    logo: 'UNESCO',
    category: 'International',
  },
  {
    id: 8,
    name: 'Qatar Tourism',
    logo: 'QT',
    category: 'Tourism Partner',
  },
];

export default function PartnersSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerView = 6;
  const totalSlides = Math.ceil(partners.length / itemsPerView);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, 5000);

    return () => clearInterval(interval);
  }, [totalSlides]);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const visiblePartners = partners.slice(
    currentIndex * itemsPerView,
    (currentIndex + 1) * itemsPerView
  );

  return (
    <section className="relative py-20 px-4 md:px-8 bg-white overflow-hidden">
      {/* Background decorative elements */}
      <motion.div
        className="absolute top-10 right-10 w-32 h-32 opacity-5"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        <svg viewBox="0 0 100 100" fill="#4c020f">
          <path d="M50 10 L61 35 L88 35 L67 52 L77 77 L50 60 L23 77 L33 52 L12 35 L39 35 Z" />
        </svg>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-10 w-24 h-24 opacity-5"
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
      >
        <svg viewBox="0 0 100 100" fill="none" stroke="#D4AF37" strokeWidth="2">
          <circle cx="50" cy="50" r="40" strokeDasharray="5,5" />
          <circle cx="50" cy="50" r="30" strokeDasharray="3,3" opacity="0.6" />
        </svg>
      </motion.div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-20 h-1 bg-gradient-to-r from-[#4c020f] to-[#D4AF37] mx-auto mb-6"
          />
          
          <h2 className="text-4xl md:text-5xl font-serif text-[#2d2d2d] mb-4">
            Trusted by the <span className="text-[#4c020f]">best</span>.
          </h2>
          
          <p className="text-base md:text-lg text-[#2d2d2d]/70 max-w-2xl mx-auto">
            Our growth and collaborations are built on partnerships with leading institutions and organizations
          </p>
        </motion.div>

        {/* Partners Grid with Carousel */}
        <div className="relative">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12"
          >
            {visiblePartners.map((partner, index) => (
              <motion.div
                key={partner.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.05 }}
                className="relative group"
              >
                <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-gradient-to-br from-[#FDF8F0] to-white border border-[#2d2d2d]/5 hover:border-[#4c020f]/20 transition-all duration-300 h-32">
                  {/* Logo placeholder */}
                  <div className="text-3xl font-bold text-[#2d2d2d]/20 group-hover:text-[#4c020f]/40 transition-colors duration-300">
                    {partner.logo}
                  </div>
                  
                  {/* Hover overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-gradient-to-br from-[#4c020f]/5 to-[#D4AF37]/5 rounded-2xl flex items-center justify-center p-3"
                  >
                    <div className="text-center">
                      <p className="text-xs font-medium text-[#2d2d2d] mb-1">
                        {partner.name}
                      </p>
                      <p className="text-[10px] text-[#2d2d2d]/60">
                        {partner.category}
                      </p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Navigation Arrows */}
          <div className="flex justify-center items-center gap-4">
            <motion.button
              onClick={handlePrevious}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 rounded-full bg-white border-2 border-[#2d2d2d]/10 hover:border-[#4c020f]/30 flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow-md"
              aria-label="Previous partners"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                className="text-[#2d2d2d]"
              >
                <path
                  d="M12 16L6 10L12 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.button>

            {/* Pagination Dots */}
            <div className="flex gap-2">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className="group"
                  aria-label={`Go to slide ${index + 1}`}
                >
                  <motion.div
                    animate={{
                      width: currentIndex === index ? 32 : 8,
                      backgroundColor:
                        currentIndex === index ? '#4c020f' : '#2d2d2d40',
                    }}
                    transition={{ duration: 0.3 }}
                    className="h-2 rounded-full"
                  />
                </button>
              ))}
            </div>

            <motion.button
              onClick={handleNext}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 rounded-full bg-white border-2 border-[#2d2d2d]/10 hover:border-[#4c020f]/30 flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow-md"
              aria-label="Next partners"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                className="text-[#2d2d2d]"
              >
                <path
                  d="M8 4L14 10L8 16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.button>
          </div>
        </div>

        {/* Bottom Stats/Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#4c020f] mb-2">
              300+
            </div>
            <div className="text-sm text-[#2d2d2d]/70">
              Artists Collaborated
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#4c020f] mb-2">
              65+
            </div>
            <div className="text-sm text-[#2d2d2d]/70">
              Countries Represented
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#4c020f] mb-2">
              50+
            </div>
            <div className="text-sm text-[#2d2d2d]/70">
              Major Events
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#4c020f] mb-2">
              15+
            </div>
            <div className="text-sm text-[#2d2d2d]/70">
              Years of Excellence
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
