'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

/**
 * All 18 partnership logos from the partnerships folder
 * Organized by category for better management
 */
const partners = [
  // Root Level Logos (3)
  {
    id: 1,
    name: 'British Council',
    image: '/images/partnerships/British-council-logo.png',
    category: 'Cultural Partner',
  },
  {
    id: 2,
    name: 'Human Rights International Federation',
    image: '/images/partnerships/Human-Rights-Int%27l-Federation-logo.jpeg',
    category: 'Human Rights',
  },
  {
    id: 3,
    name: 'UNESCO',
    image: '/images/partnerships/unesco-logo.png',
    category: 'International',
  },
  
  // Government Bodies (4)
  {
    id: 4,
    name: 'Katara Cultural Village',
    image: '/images/partnerships/government-bodies/katara-cultural-village/collaboration.jpg',
    category: 'Government',
  },
  {
    id: 5,
    name: 'Qatar Foundation',
    image: '/images/partnerships/government-bodies/qatar-foundation/partnership.jpg',
    category: 'Educational Partner',
  },
  {
    id: 6,
    name: 'Qatar National Library',
    image: '/images/partnerships/government-bodies/qatar-national-library/programs.jpg',
    category: 'Educational',
  },
  
  // Cultural Institutions (3)
  {
    id: 7,
    name: 'Fire Station Artists',
    image: '/images/partnerships/cultural-institutions/fire-state-artists/residency.jpg',
    category: 'Artist Residency',
  },
  {
    id: 8,
    name: 'Mathaf Arab Museum',
    image: '/images/partnerships/cultural-institutions/mathaf-arab-museum/collaboration.jpg',
    category: 'Museum Partner',
  },
  {
    id: 9,
    name: 'National Museum of Qatar',
    image: '/images/partnerships/cultural-institutions/national-museum-qatar/partnership.jpg',
    category: 'Museum',
  },
  
  // Ministries (4)
  {
    id: 10,
    name: 'Ministry of Culture',
    image: '/images/partnerships/ministries/culture/partnership.jpg',
    category: 'Government Partner',
  },
  {
    id: 11,
    name: 'Ministry of Education',
    image: '/images/partnerships/ministries/education/collaboration.jpg',
    category: 'Educational',
  },
  {
    id: 12,
    name: 'Ministry of Foreign Affairs',
    image: '/images/partnerships/ministries/foreign-affairs/diplomacy.jpg',
    category: 'Diplomatic',
  },
  {
    id: 13,
    name: 'Ministry of Youth & Sports',
    image: '/images/partnerships/ministries/youth-sports/partnership.jpg',
    category: 'Youth Development',
  },
  
  // NGOs (4)
  {
    id: 14,
    name: 'Al Fakhoora',
    image: '/images/partnerships/ngos/al-fakhoora/education.jpg',
    category: 'Education NGO',
  },
  {
    id: 15,
    name: 'Education Above All',
    image: '/images/partnerships/ngos/education-above-all/programs.jpg',
    category: 'NGO Partner',
  },
  {
    id: 16,
    name: 'Qatar Charity',
    image: '/images/partnerships/ngos/qatar-charity/initiatives.jpg',
    category: 'Charity',
  },
  {
    id: 17,
    name: 'Reach Out to Asia',
    image: '/images/partnerships/ngos/reach-out-asia/programs.jpg',
    category: 'Development',
  },
];

export default function PartnersSection() {
  return (
    <section className="relative py-20 px-4 md:px-8 bg-[#301822] overflow-hidden">
      {/* Background decorative elements */}
      <motion.div
        className="absolute top-10 right-10 w-32 h-32 opacity-5"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        <svg viewBox="0 0 100 100" fill="#301822">
          <path d="M50 10 L61 35 L88 35 L67 52 L77 77 L50 60 L23 77 L33 52 L12 35 L39 35 Z" />
        </svg>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-10 w-24 h-24 opacity-5"
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
      >
        <svg viewBox="0 0 100 100" fill="none" stroke="#db2579" strokeWidth="2">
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
            className="w-20 h-1 bg-gradient-to-r from-[#db2579] to-[#fae6e6] mx-auto mb-6"
          />
          
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">
            Trusted by the <span className="text-[#db2579]">best</span>.
          </h2>
          
          <p className="text-base md:text-lg text-white/80 max-w-2xl mx-auto">
            Our growth and collaborations are built on partnerships with leading institutions and organizations
          </p>
        </motion.div>

        {/* Infinite Marquee - Single Row */}
        <div className="relative mb-16 overflow-hidden">
          <motion.div 
            className="flex gap-8"
            animate={{
              x: [0, '-50%'],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 28,
                ease: "linear",
              },
            }}
            style={{
              willChange: 'transform',
            }}
          >
            {/* First set of logos */}
            {partners.map((partner) => (
              <div
                key={`first-${partner.id}`}
                className="flex-shrink-0 group"
              >
                <div className="relative w-[180px] h-[120px] rounded-xl bg-white/95 backdrop-blur-sm p-4 flex items-center justify-center shadow-lg border border-white/20 transition-all duration-500 group-hover:scale-105 group-hover:shadow-2xl group-hover:border-[#db2579]/40">
                  <Image
                    src={partner.image}
                    alt={partner.name}
                    fill
                    className="object-contain p-3 grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                    sizes="180px"
                  />
                  
                  {/* Tooltip on hover */}
                  <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
                    <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-lg shadow-xl border border-[#db2579]/30 whitespace-nowrap">
                      <p className="text-sm font-medium text-[#301822]">{partner.name}</p>
                      <p className="text-xs text-[#2d2d2d]/60">{partner.category}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
              
            {/* Duplicate set for seamless loop */}
            {partners.map((partner) => (
              <div
                key={`second-${partner.id}`}
                className="flex-shrink-0 group"
              >
                <div className="relative w-[180px] h-[120px] rounded-xl bg-white/95 backdrop-blur-sm p-4 flex items-center justify-center shadow-lg border border-white/20 transition-all duration-500 group-hover:scale-105 group-hover:shadow-2xl group-hover:border-[#db2579]/40">
                  <Image
                    src={partner.image}
                    alt={partner.name}
                    fill
                    className="object-contain p-3 grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                    sizes="180px"
                  />
                  
                  {/* Tooltip on hover */}
                  <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
                    <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-lg shadow-xl border border-[#db2579]/30 whitespace-nowrap">
                      <p className="text-sm font-medium text-[#301822]">{partner.name}</p>
                      <p className="text-xs text-[#2d2d2d]/60">{partner.category}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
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
            <div className="text-3xl md:text-4xl font-bold text-[#db2579] mb-2">
              300+
            </div>
            <div className="text-sm text-white/80">
              Artists Collaborated
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#db2579] mb-2">
              65+
            </div>
            <div className="text-sm text-white/80">
              Countries Represented
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#db2579] mb-2">
              50+
            </div>
            <div className="text-sm text-white/80">
              Major Events
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#db2579] mb-2">
              15+
            </div>
            <div className="text-sm text-white/80">
              Years of Excellence
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
