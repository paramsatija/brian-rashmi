'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function VolunteerLeadership() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const roles = [
    {
      title: 'Chairperson (Qatar) & International Director',
      organization: 'Human Rights International Federation',
      period: '2019 – Present',
      details: 'Registered by the Indian Trust Act (Govt. of India)',
      icon: '🤝',
    },
    {
      title: 'International Director & Chairperson (Qatar)',
      organization: 'Anti-Corruption Foundation of India',
      period: '2018 – Present',
      details: 'Registered by the Indian Trust Act (Govt. of India)',
      icon: '⚖️',
    },
  ];

  return (
    <section ref={ref} className="relative py-20 md:py-32 bg-[#fae6e6] overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#301822] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#db2579] rounded-full blur-3xl" />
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
            Volunteer & <span className="text-[#db2579]">Leadership</span>
          </h2>
          <p className="text-lg text-[#2d2d2d]/70 max-w-2xl mx-auto">
            Making a positive impact through humanitarian initiatives and leadership
          </p>
        </motion.div>

        {/* Intro Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-lg text-[#2d2d2d]/80 leading-relaxed">
            Rashmi is deeply committed to making a positive impact on society, which is reflected in her leadership roles in several nonprofit organizations dedicated to human rights and social justice.
          </p>
        </motion.div>

        {/* Roles Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {roles.map((role, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-[#301822]/10 hover:border-[#db2579]/40 h-full">
                {/* Icon */}
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {role.icon}
                </div>

                {/* Period */}
                <div className="inline-block bg-[#301822]/10 text-[#301822] px-4 py-1 rounded-full text-sm font-medium mb-4">
                  {role.period}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-[#301822] mb-2">
                  {role.title}
                </h3>

                {/* Organization */}
                <p className="text-lg text-[#db2579] font-semibold mb-3">
                  {role.organization}
                </p>

                {/* Details */}
                <p className="text-sm text-[#2d2d2d]/60">
                  {role.details}
                </p>

                {/* Decorative line */}
                <div className="mt-6 h-1 w-16 bg-gradient-to-r from-[#301822] to-[#db2579] rounded-full group-hover:w-full transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Impact Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-gradient-to-br from-[#301822] to-[#301822]/80 rounded-2xl p-8 md:p-12 shadow-2xl"
        >
          <div className="text-center max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-6">Commitment to Social Impact</h3>
            <p className="text-lg text-white/90 leading-relaxed mb-6">
              Her work bridges diverse cultures through the universal language of art, uniting creators from over 100 nationalities. Rashmi is deeply committed to nurturing emerging talent, advancing educational initiatives, and promoting cross-cultural dialogue.
            </p>
            <p className="text-lg text-white/90 leading-relaxed">
              Through her humanitarian initiatives, she strives to build a more just and equitable society where art and culture serve as catalysts for positive change.
            </p>
          </div>
        </motion.div>

        {/* Image Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12"
        >
          <div className="relative aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-[#301822]/20 to-[#db2579]/20 flex items-center justify-center">
              <div className="text-center text-[#2d2d2d]/60">
                <p className="text-lg font-medium mb-2">Humanitarian Work & Initiatives</p>
                <p className="text-sm">Add your humanitarian work photos here</p>
                <p className="text-xs mt-2">Recommended: Wide format banner image</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

