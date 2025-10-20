'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function AboutHero() {
  return (
    <section className="relative py-20 md:py-32 bg-[#fae6e6] overflow-hidden">
      {/* Background decorative elements */}
      <motion.div
        className="absolute top-10 right-10 w-32 h-32 opacity-10"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        <svg viewBox="0 0 100 100" fill="#301822">
          <path d="M50 10 L61 35 L88 35 L67 52 L77 77 L50 60 L23 77 L33 52 L12 35 L39 35 Z" />
        </svg>
      </motion.div>

      <div className="max-w-[1600px] mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-16 items-start">
          {/* Left: Content + Cards */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Decorative line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-24 h-1 bg-gradient-to-r from-[#db2579] to-[#fae6e6] mb-8"
            />

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-bold text-[#301822] mb-6"
              style={{ fontSize: '43px', lineHeight: '1.1' }}
            >
              <span className="md:text-[54px] lg:text-[65px]">
                About <span className="text-[#db2579]">Rashmi Agarwal</span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-[#2d2d2d]/90 mb-10 leading-relaxed"
              style={{ fontSize: '27px' }}
            >
              <span className="md:text-[32px]">
                Entrepreneur • Founder • Curator • Producer • Collector • Artist • Designer
              </span>
            </motion.p>

            {/* Enhanced Bio paragraph */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mb-12 space-y-5"
            >
              <p className="text-[#2d2d2d]/90 leading-relaxed" style={{ fontSize: '22px' }}>
                <span className="md:text-[27px]">
                  <span className="font-bold text-[#301822]">Rashmi Agarwal</span> is a{' '}
                  <span className="relative inline-block">
                    <span className="relative z-10 font-semibold text-[#301822]">visionary entrepreneur</span>
                    <span className="absolute bottom-1 left-0 w-full h-2 bg-[#db2579]/30 -z-0"></span>
                  </span>
                  , art curator, cultural ambassador, and educationalist dedicated to fostering{' '}
                  <span className="font-semibold text-[#301822]">global artistic and cultural exchanges</span>.
                </span>
              </p>

              <p className="text-[#2d2d2d]/90 leading-relaxed pl-5 border-l-3 border-[#db2579]" style={{ fontSize: '22px' }}>
                <span className="md:text-[27px]">
                  <span className="text-[#db2579] mr-2" style={{ fontSize: '27px' }}>✦</span>
                  Her journey into the world of art was ignited by her degree in{' '}
                  <span className="font-semibold text-[#301822]">Law and Finance</span>, but it was the{' '}
                  <span className="italic text-[#db2579] font-medium">beauty of her surroundings and inner consciousness</span>{' '}
                  that truly sparked her passion for creativity.
                </span>
              </p>

              <p className="text-[#2d2d2d]/90 leading-relaxed pl-5 border-l-3 border-[#db2579]" style={{ fontSize: '22px' }}>
                <span className="md:text-[27px]">
                  <span className="text-[#db2579] mr-2" style={{ fontSize: '27px' }}>✦</span>
                  As an artist and curator, she believes in the{' '}
                  <span className="font-bold text-[#301822]">healing power of art</span>{' '}
                  to bring joy and beauty to others, and her unwavering belief in{' '}
                  <span className="font-semibold text-[#db2579]">teamwork</span>{' '}
                  has been integral to the success of her ventures.
                </span>
              </p>
            </motion.div>

            {/* Horizontal Position Cards */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-5"
            >
              {/* QIAF Card */}
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative group"
              >
                <a 
                  href="https://qiaf.net" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block"
                >
                  <div className="relative bg-gradient-to-br from-[#301822] via-[#4a2538] to-[#301822] rounded-xl overflow-hidden shadow-lg h-full" style={{ padding: '18px' }}>
                    <div className="absolute inset-0 rounded-xl border-2 border-[#db2579] opacity-60 group-hover:opacity-100 transition-opacity"></div>
                    <motion.div
                      className="absolute inset-0 rounded-xl"
                      animate={{
                        boxShadow: [
                          '0 0 15px rgba(212, 175, 55, 0.3)',
                          '0 0 30px rgba(212, 175, 55, 0.6)',
                          '0 0 15px rgba(212, 175, 55, 0.3)',
                        ],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    
                    <div className="relative z-10 text-center">
                      <div className="w-16 h-16 mx-auto mb-3 bg-white/90 rounded-lg p-1 flex items-center justify-center">
                        <Image
                          src="/images/qiaf-logo.jpg"
                          alt="QIAF Logo"
                          width={65}
                          height={65}
                          className="object-contain"
                        />
                      </div>
                      <p className="text-[#db2579] font-bold text-sm mb-1">CEO & Founder</p>
                      <p className="text-white/90 text-xs leading-tight">Qatar International Art Festival</p>
                    </div>
                  </div>
                </a>
              </motion.div>

              {/* MAPS Card */}
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative group"
              >
                <a 
                  href="https://mapsinternational.net" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block"
                >
                  <div className="relative bg-gradient-to-br from-[#2C5F8D] via-[#1e4d75] to-[#2C5F8D] rounded-xl overflow-hidden shadow-lg h-full" style={{ padding: '18px' }}>
                    <div className="absolute inset-0 rounded-xl border-2 border-[#db2579] opacity-60 group-hover:opacity-100 transition-opacity"></div>
                    <motion.div
                      className="absolute inset-0 rounded-xl"
                      animate={{
                        boxShadow: [
                          '0 0 15px rgba(212, 175, 55, 0.3)',
                          '0 0 30px rgba(212, 175, 55, 0.6)',
                          '0 0 15px rgba(212, 175, 55, 0.3)',
                        ],
                      }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                    />
                    
                    <div className="relative z-10 text-center">
                      <div className="w-16 h-16 mx-auto mb-3 bg-white/90 rounded-lg p-1 flex items-center justify-center">
                        <Image
                          src="/images/maps-logo.jpg"
                          alt="MAPS Logo"
                          width={65}
                          height={65}
                          className="object-contain"
                        />
                      </div>
                      <p className="text-[#db2579] font-bold text-sm mb-1">Founder & President</p>
                      <p className="text-white/90 text-xs leading-tight">MAPS International WLL</p>
                    </div>
                  </div>
                </a>
              </motion.div>

              {/* SPIN Card */}
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative group"
              >
                <div className="relative bg-gradient-to-br from-[#8B4789] via-[#6d3569] to-[#8B4789] rounded-xl overflow-hidden shadow-lg h-full" style={{ padding: '18px' }}>
                  <div className="absolute inset-0 rounded-xl border-2 border-[#db2579] opacity-60 group-hover:opacity-100 transition-opacity"></div>
                  <motion.div
                    className="absolute inset-0 rounded-xl"
                    animate={{
                      boxShadow: [
                        '0 0 15px rgba(212, 175, 55, 0.3)',
                        '0 0 30px rgba(212, 175, 55, 0.6)',
                        '0 0 15px rgba(212, 175, 55, 0.3)',
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  />
                  
                  <div className="relative z-10 text-center">
                    <div className="w-16 h-16 mx-auto mb-3 bg-white/90 rounded-lg p-2 flex items-center justify-center">
                      <div className="text-[#8B4789]/60 text-[10px] font-bold">SPIN Logo</div>
                    </div>
                    <p className="text-[#db2579] font-bold text-sm mb-1">Board Director</p>
                    <p className="text-white/90 text-xs leading-tight">SPIN, USA</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right: Portrait Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative sticky top-8"
          >
            {/* Portrait Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl" style={{ aspectRatio: '2/3' }}>
              <Image
                src="/images/rashmi-about-hero.jpg"
                alt="Rashmi Agarwal"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              {/* Subtle overlay for better text contrast if needed */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Enhanced Decorative accents */}
            <motion.div
              animate={{ rotate: [0, 5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -bottom-8 -right-8 w-40 h-40 bg-[#db2579] rounded-full opacity-20 blur-3xl"
            />
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-8 -left-8 w-32 h-32 bg-[#301822] rounded-full opacity-10 blur-3xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

