'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function ArtistCurator() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-20 md:py-32 bg-[#301822] overflow-hidden">
      {/* Decorative elements */}
      <motion.div
        className="absolute top-20 left-10 w-32 h-32 opacity-10"
        animate={{ rotate: 360, scale: [1, 1.2, 1] }}
        transition={{ duration: 20, repeat: Infinity }}
      >
        <svg viewBox="0 0 100 100" fill="#db2579">
          <circle cx="50" cy="50" r="40" />
        </svg>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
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
            className="w-20 h-1 bg-gradient-to-r from-[#db2579] to-[#fae6e6] mx-auto mb-6"
          />
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            The Artist & <span className="text-[#db2579]">Curator</span>
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Where creativity meets consciousness - Art as meditation and healing
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Left: Art Collector & Curator */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h3 className="text-2xl font-bold text-[#db2579] mb-6">Art Collector & Curator</h3>
            <p className="text-white/90 leading-relaxed mb-4">
              Qatar is a country with a rich culture and immense potential for art. Rashmi has curated many exhibitions, galleries, corporate venues, and online galleries. She has a collection of <span className="font-semibold text-[#db2579]">more than 275 artworks</span> from famous artists worldwide.
            </p>
            <p className="text-white/90 leading-relaxed mb-6">
              There are many people with hidden talents, and she is facilitating them an engaging arena to expose their capabilities in art. An art collector who also organizes mega art festivals in Qatar believes there is a healing power in art.
            </p>
            
            {/* Quote Box */}
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
              <p className="text-lg text-white/95 italic mb-4">
                "Art itself is a healing force. Art is an ultimate form of meditation. It can work as medicine. It can be an important tool in mental health treatment."
              </p>
              <p className="text-sm text-white/70">
                Art is no doubt a therapy and it can de-stress you during challenging times and social isolation.
              </p>
            </div>
          </motion.div>

          {/* Right: Placeholder for silk painting images */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            {/* Image placeholder 1 */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-[#db2579]/30 to-white/10 flex items-center justify-center">
                <div className="text-center text-white/70">
                  <p className="text-lg font-medium mb-2">Silk Painting Masterpiece</p>
                  <p className="text-sm">Add your artwork image</p>
                </div>
              </div>
            </div>

            {/* Image placeholder 2 */}
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-[#db2579]/20 flex items-center justify-center">
                <div className="text-center text-white/70">
                  <p className="text-lg font-medium mb-2">Art Studio / Collection</p>
                  <p className="text-sm">Add gallery image</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Spirituality in Artwork */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/10"
        >
          <h3 className="text-3xl font-bold text-[#db2579] mb-6 text-center">Spirituality in Artwork</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-white/90 leading-relaxed mb-4">
                She believes each has something precious and special to give to all of us. Many of her artworks have a spiritual quality with the power to heal hearts and spirits, if one is open to their message. She communicates the healing power of art and lifts our spirits.
              </p>
              <p className="text-white/90 leading-relaxed">
                All her art tells a story and she believes that good art asks more questions than it answers. It is often in the clash between the architecture of man and the architecture of nature where she gains most of her artistic inspiration.
              </p>
            </div>

            <div>
              <p className="text-white/90 leading-relaxed mb-6">
                It is adorable to see Rashmi at work; each stroke is the baton of a master conductor, harmonizing every aspect of her designs—patterns, textures, and colors are all united to create a masterpiece.
              </p>
              
              {/* Signature Quote */}
              <div className="bg-[#db2579] text-[#301822] p-6 rounded-xl shadow-xl text-center">
                <p className="text-2xl font-bold italic">
                  "With my art, I am giving a part of ME."
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Vision Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-lg text-white/90 leading-relaxed max-w-4xl mx-auto">
            Someday, Rashmi dreams to bring harmony between global artists and paint the globe white with no boundaries, without discrimination of caste, creed, or religion. She dreams to provide global recognition to all deserving artists who have the passion and dedication towards art.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

