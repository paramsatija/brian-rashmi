'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function PressRecognition() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    {
      publication: 'Gulf Times',
      title: 'A Fine Art - Rashmi Agarwal on appeal of Silk Painting',
      date: 'September 19, 2012',
      type: 'Cover Story',
    },
    {
      publication: 'Peninsula Doha',
      title: 'Silky Strokes by Seasoned Silk Artist Rashmi Agarwal',
      date: 'November 13, 2012',
      type: 'Cover Story',
    },
    {
      publication: 'Society Magazine',
      title: 'Creativity on Silk by Rashmi Agarwal',
      date: 'November 2013',
      type: 'Feature',
    },
    {
      publication: 'SPIN Magazine, USA',
      title: 'East-West Fusion for Silk Painting',
      date: 'Fall 2013',
      type: 'International Feature',
    },
    {
      publication: 'Alif Magazine, Qatar',
      title: 'Featured Artist Profile',
      date: 'Issue 16, 2016',
      type: 'Artist Spotlight',
    },
    {
      publication: 'Art & Craft Magazine, India',
      title: 'Art and Artist Passion',
      date: 'July 2008',
      type: 'Feature',
    },
  ];

  const onlinePress = [
    { source: 'Qatar Tribune', title: 'Art & Culture Leadership' },
    { source: 'Gulf Times', title: 'Art Connecting Communities' },
    { source: 'The Peninsula', title: 'QIAF Success Story' },
    { source: 'Doha 360', title: 'Q-Dream Feature' },
    { source: 'The Statesman', title: 'Qatar Cultural Festival' },
  ];

  return (
    <section ref={ref} className="relative py-20 md:py-32 bg-[#fae6e6] overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#301822] rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#db2579] rounded-full blur-3xl" />
      </div>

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
            className="w-20 h-1 bg-gradient-to-r from-[#301822] to-[#db2579] mx-auto mb-6"
          />
          <h2 className="text-4xl md:text-5xl font-bold text-[#301822] mb-4">
            Press & <span className="text-[#db2579]">Recognition</span>
          </h2>
          <p className="text-lg text-[#2d2d2d]/70 max-w-2xl mx-auto">
            Featured in leading publications across Qatar, India, USA, and internationally
          </p>
        </motion.div>

        {/* Featured Publications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.05 }}
              className="group"
            >
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-[#301822]/10 hover:border-[#db2579]/40 h-full">
                {/* Type Badge */}
                <div className="inline-block bg-[#301822] text-white px-3 py-1 rounded-full text-xs font-semibold mb-4">
                  {feature.type}
                </div>

                {/* Publication */}
                <h3 className="text-xl font-bold text-[#301822] mb-2">
                  {feature.publication}
                </h3>

                {/* Title */}
                <p className="text-[#2d2d2d] font-medium mb-3">
                  {feature.title}
                </p>

                {/* Date */}
                <p className="text-sm text-[#2d2d2d]/60">
                  {feature.date}
                </p>

                {/* Decorative line */}
                <div className="mt-4 h-1 w-12 bg-gradient-to-r from-[#301822] to-[#db2579] rounded-full group-hover:w-full transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Online Press */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-[#301822] mb-8 text-center">
            Digital <span className="text-[#db2579]">Presence</span>
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {onlinePress.map((press, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.7 + index * 0.05 }}
                className="bg-white rounded-lg p-4 shadow-md hover:shadow-xl transition-all duration-300 border border-[#301822]/10 hover:border-[#db2579]/40 text-center"
              >
                <p className="font-bold text-[#301822] text-sm mb-1">
                  {press.source}
                </p>
                <p className="text-xs text-[#2d2d2d]/60">
                  {press.title}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Special Recognition */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-gradient-to-br from-[#301822] to-[#301822]/80 rounded-2xl p-8 md:p-12 shadow-2xl"
        >
          <div className="text-center">
            <h3 className="text-3xl font-bold text-white mb-6">Special Recognition</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <p className="text-[#db2579] font-bold mb-2">Pecha Kucha Night</p>
                <p className="text-white/90 text-sm">Presentation by Mathaf - November 2013</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <p className="text-[#db2579] font-bold mb-2">International Exhibitions</p>
                <p className="text-white/90 text-sm">Featured in Fine Art America & VCU Qatar</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Magazine Covers Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-12"
        >
          <h3 className="text-2xl font-bold text-[#301822] mb-6 text-center">Magazine Features</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-xl bg-white">
                <div className="absolute inset-0 bg-gradient-to-br from-[#301822]/10 to-[#db2579]/10 flex items-center justify-center">
                  <div className="text-center text-[#2d2d2d]/40">
                    <p className="text-sm font-medium">Magazine Cover {item}</p>
                    <p className="text-xs mt-1">Add image here</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

