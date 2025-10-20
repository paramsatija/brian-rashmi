'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

export default function GlobalLeaders() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  // Diplomatic connections with actual photos and aspect ratios
  const diplomaticConnections = [
    {
      name: 'H.E. Vipul',
      title: 'Ambassador of India to Qatar',
      image: '/images/diplomatic-meetings/H.%20E.%20Vipul.%20Ambassador%20of%20India%20to%20Qatar.jpg',
      aspectRatio: '3/2', // Landscape
      rowSpan: 'row-span-4',
    },
    {
      name: 'H.E. Erika Bernhard',
      title: 'Austrian Ambassador',
      image: '/images/diplomatic-meetings/H.E.%20Erika%20Bernhard%2C%20the%20Austrian%20Ambassador.jpg',
      aspectRatio: '3/4', // Portrait
      rowSpan: 'row-span-6',
    },
    {
      name: 'H.E. Pekka Voutilainen',
      title: 'Ambassador of Finland to Qatar',
      image: '/images/diplomatic-meetings/H.E.%20Mr%20Pekka%20Voutilainen%2C%20Ambassador%20of%20Finland%20to%20the%20State%20of%20Qatar.jpg',
      aspectRatio: '9/16', // Tall portrait
      rowSpan: 'row-span-7',
    },
    {
      name: 'Minister Shri Kirti Vardhan',
      title: 'Indian Minister',
      image: '/images/diplomatic-meetings/minister%20shri%20Kirti%20Vardhan.jpg',
      aspectRatio: '1/1', // Square
      rowSpan: 'row-span-5',
    },
    // CENTER - Sheikha Moza (FEATURED - LARGEST)
    {
      name: 'HH Sheikha Moza bint Nasser',
      title: 'Her Highness of Qatar',
      image: '/images/shaikha-mousa-pic.jpg',
      aspectRatio: '3/2', // Landscape
      rowSpan: 'row-span-8',
      featured: true,
    },
    {
      name: 'HE Salah bin Ghanem Al Ali',
      title: 'Minister of Culture and Sports, Qatar',
      image: '/images/diplomatic-meetings/Visit%20of%20Minister%20of%20Art%20HE%20Salah%20bin%20Ghanim%20Al.jpg',
      aspectRatio: '3/2', // Landscape
      rowSpan: 'row-span-4',
    },
    {
      name: 'H.E. Teimuraz Kereselidze',
      title: 'Georgian Ambassador',
      image: '/images/diplomatic-meetings/H.E.%20Teimuraz%20Kereselidze%20and%20Ms%20Pamela%20Cristina%20FRIAS%20DE%20LA%20ROSA.jpg',
      aspectRatio: '4/3', // Landscape
      rowSpan: 'row-span-4',
    },
    {
      name: 'Mr. Sandeep Kumar',
      title: 'Indian Ambassador to Qatar',
      image: '/images/diplomatic-meetings/Indian%20Ambassador%20to%20Qatar%2C%20Mr.%20Sandeep%20Kumar-.jpg',
      aspectRatio: '4/3', // Landscape
      rowSpan: 'row-span-4',
    },
    {
      name: 'H.E. Teimuraz Kereselidze',
      title: 'With Ms Pamela Cristina',
      image: '/images/diplomatic-meetings/H.E.%20Teimuraz%20Kereselidze%2C%20the%20%20Ambassador%20and%20Pamela.jpg',
      aspectRatio: '4/3', // Landscape
      rowSpan: 'row-span-4',
    },
  ];

  return (
    <section ref={ref} className="relative py-24 md:py-32 bg-[#301822] overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-5">
        <motion.div
          className="absolute top-[20%] left-[10%] w-72 h-72 bg-[#db2579] rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute bottom-[30%] right-[15%] w-96 h-96 bg-[#db2579] rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            delay: 2,
          }}
        />
      </div>

      <div className="max-w-[1600px] mx-auto px-4 md:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-24 h-1 bg-[#db2579] mx-auto mb-6"
          />
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            With Global <span className="text-[#db2579]">Leaders</span>
          </h2>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
            Building bridges with royalty, ministers, and cultural ambassadors worldwide
          </p>
        </motion.div>

        {/* Masonry Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-[80px] gap-6">
          {diplomaticConnections.map((person, index) => {
            const isFeatured = person.featured;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`
                  ${person.rowSpan}
                  ${isFeatured ? 'md:col-span-2 lg:col-span-1' : ''}
                  group relative
                `}
              >
                <div className={`
                  relative h-full rounded-2xl overflow-hidden shadow-xl
                  ${isFeatured ? 'border-4 border-[#db2579]' : 'border-2 border-[#db2579]/30'}
                  transition-all duration-500 hover:shadow-2xl hover:scale-[1.02]
                  bg-gradient-to-br from-white/95 to-white/90 backdrop-blur-sm
                `}>
                  {/* Image Container - Fills most of card */}
                  <div className="relative h-[75%] p-3">
                    <div className="relative w-full h-full">
                      <Image
                        src={person.image}
                        alt={person.name}
                        fill
                        className="object-contain"
                        sizes={isFeatured ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
                      />
                    </div>
                    
                    {/* Featured badge for Sheikha Moza */}
                    {isFeatured && (
                      <div className="absolute top-2 right-2 bg-[#db2579] text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg z-10">
                        👑 Royal Connection
                      </div>
                    )}
                  </div>

                  {/* Content - Bottom 25% */}
                  <div className="h-[25%] bg-gradient-to-br from-[#301822] to-[#4a2538] px-4 py-3 flex flex-col justify-center">
                    <h3 className={`
                      font-bold text-white mb-0.5 line-clamp-1
                      ${isFeatured ? 'text-base md:text-lg' : 'text-sm md:text-base'}
                    `}>
                      {person.name}
                    </h3>
                    <p className={`
                      text-[#db2579] line-clamp-1
                      ${isFeatured ? 'text-sm md:text-base' : 'text-xs md:text-sm'}
                    `}>
                      {person.title}
                    </p>
                  </div>

                  {/* Hover shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom decorative text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-16"
        >
          <p className="text-white/60 text-lg italic">
            "Success is built on meaningful relationships and shared visions for a better future"
          </p>
        </motion.div>
      </div>
    </section>
  );
}
