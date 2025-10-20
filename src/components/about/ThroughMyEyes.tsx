"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function ThroughMyEyes() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative bg-[#fae6e6] overflow-hidden">
      {/* Section 1: Early Dreams (2005) */}
      <div className="relative bg-[#301822] py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
            {/* Image - Vertical Portrait */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#db2579]/30"
              style={{ aspectRatio: '2/3', minHeight: '600px' }}
            >
              <Image
                src="/images/rashmi-katara-award.jpg"
                alt="Rashmi Agarwal - Early Career"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 60vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            </motion.div>

            {/* Content - Enhanced */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="w-16 h-1 bg-[#db2579] mb-6"></div>
              <h3 className="font-bold text-white mb-6" style={{ fontSize: '34px', lineHeight: '1.2' }}>
                <span className="md:text-[41px]">
                  Early <span className="text-[#db2579]">Dreams</span>
                </span>
              </h3>
              <div className="space-y-5 text-white/90 leading-relaxed" style={{ fontSize: '16px' }}>
                <p className="md:text-[18px]">
                  In <span className="font-bold text-[#db2579]">2005</span>, Rashmi Agarwal arrived in <span className="font-semibold">Doha, Qatar</span> with her family, carrying dreams as vast as the desert sky. Born to an educated family in <span className="font-semibold">Rajasthan</span> and raised in <span className="font-semibold">Northeast Kolkata</span>, India, she brought with her a diverse educational background in <span className="text-[#db2579]">Law, Economics, and Finance</span>.
                </p>
                
                <p className="md:text-[18px] pl-5 border-l-4 border-[#db2579]">
                  <span className="text-[#db2579] mr-2 text-xl">✦</span>
                  She could have pursued a conventional corporate path, but the <span className="italic text-[#db2579] font-medium">beauty of her surroundings and inner consciousness</span> sparked something deeper—a passion for art and creativity that would transform not just her destiny, but Qatar's cultural landscape.
                </p>

                <p className="md:text-[18px]">
                  The diverse educational knowledge initially seemed disconnected from art, but <span className="font-semibold text-white">destiny rewarded her effort</span>. To Rashmi, creativity and painting represented <span className="italic">meditation, a connection very near to God and Nature</span>.
                </p>

                <p className="md:text-[18px] bg-white/10 rounded-xl p-5 border-l-4 border-[#db2579]">
                  <span className="text-[#db2579] text-xl mr-2">🌟</span>
                  Her first major breakthrough came in <span className="font-bold text-[#db2579]">2010</span> at the International School of London, Qatar, where she conducted art workshops for over <span className="font-bold">150 young children</span> aged 6 to 9 years. This marked the beginning of her journey as Qatar's <span className="font-semibold text-[#db2579]">premier silk painting artist</span>.
                </p>

                <p className="md:text-[18px]">
                  She mastered the intricate art of Silk Painting and became the <span className="font-bold text-[#db2579]">pioneer professional in Qatar</span>, practicing and flourishing this delicate art form in the region. What started as a hobby soon became her passion, and later, her profession.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Section 2: Royal Recognition - MAIN FOCUS */}
      <div className="relative bg-[#fae6e6] py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-[1400px] mx-auto">
          {/* Special Badge for Royal Section */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <span className="inline-block bg-gradient-to-r from-[#db2579] to-[#b01e63] text-white px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider shadow-xl">
              👑 Royal Recognition
            </span>
          </motion.div>

          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
            {/* Content - Left Side - Enhanced */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="lg:order-1"
            >
              <div className="w-16 h-1 bg-gradient-to-r from-[#db2579] to-[#301822] mb-6"></div>
              <h3 className="font-bold text-[#301822] mb-6" style={{ fontSize: '34px', lineHeight: '1.2' }}>
                <span className="md:text-[41px]">
                  A Dream Come <span className="text-[#db2579]">True</span>
                </span>
              </h3>
              <p className="text-[#db2579] font-bold mb-6" style={{ fontSize: '18px' }}>
                <span className="md:text-[20px]">Designing for Her Highness Sheikha Moza bint Nasser</span>
              </p>
              
              <div className="space-y-4 text-[#2d2d2d]/90 leading-relaxed" style={{ fontSize: '16px' }}>
                <p className="md:text-[18px]">
                  In <span className="font-bold text-[#db2579]">2018 and 2019</span>, Rashmi experienced what she calls <span className="italic">"one of the noblest years"</span> of her life. She was entrusted with an extraordinary honor: <span className="font-bold text-[#301822]">designing exclusive abayas for Her Highness Sheikha Moza bint Nasser</span> for Qatar National Day and Sports Day.
                </p>
                
                <p className="md:text-[18px] pl-5 border-l-4 border-[#db2579]">
                  <span className="text-[#db2579] mr-2 text-xl">✦</span>
                  <span className="italic">"I was beyond thrilled. It was challenging to prepare the right colors. I wanted everything done with <span className="font-bold text-[#db2579]">great dignity and discipline</span>, reflecting the Royalty. She is a personification of Elegance."</span> Her Highness looked absolutely comfortable—<span className="font-semibold text-[#301822]">everything was IMPECCABLE</span>.
                </p>

                <p className="md:text-[18px] bg-white/10 rounded-xl p-5 border-l-4 border-[#db2579]">
                  <span className="text-[#db2579] text-xl mr-2">💫</span>
                  "The best accessory was <span className="font-bold text-[#db2579]">the sparkle in her eyes</span>. I am very thankful to HH and her team for this amazing opportunity—a testament to what dreams and Qatar's support can achieve."
                </p>
              </div>
            </motion.div>

            {/* Image - Right Side, Much Larger */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:order-2 relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#db2579]" style={{ aspectRatio: '3/4', minHeight: '600px' }}>
                <Image
                  src="/images/shaikha-mousa-pic.jpg"
                  alt="Rashmi Agarwal with Her Highness Sheikha Moza bint Nasser"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#301822]/40 via-transparent to-transparent" />
                
                {/* Decorative corner accents - Larger */}
                <div className="absolute top-6 right-6 w-20 h-20 border-t-4 border-r-4 border-white rounded-tr-2xl"></div>
                <div className="absolute bottom-6 left-6 w-20 h-20 border-b-4 border-l-4 border-white rounded-bl-2xl"></div>
                
                {/* Royal crown accent */}
                <div className="absolute top-8 left-8 text-6xl opacity-90">👑</div>
              </div>

              {/* Floating accents */}
              <motion.div
                animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-8 -right-8 w-32 h-32 bg-[#db2579] rounded-full opacity-30 blur-3xl"
              />
              <motion.div
                animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute -top-8 -left-8 w-28 h-28 bg-[#301822] rounded-full opacity-20 blur-3xl"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Section 3: Building Empire */}
      <div className="relative bg-[#301822] py-20 md:py-28 px-4 md:px-8">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
            {/* Content - Enhanced */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="lg:order-2"
            >
              <div className="w-16 h-1 bg-[#db2579] mb-6"></div>
              <h3 className="font-bold text-white mb-6" style={{ fontSize: '34px', lineHeight: '1.2' }}>
                <span className="md:text-[41px]">
                  Building an <span className="text-[#db2579]">Empire</span>
                </span>
              </h3>
              <div className="space-y-4 text-white/90 leading-relaxed" style={{ fontSize: '16px' }}>
                <p className="md:text-[18px]">
                  With royal recognition and growing acclaim, Rashmi transformed her artistic passion into an <span className="font-bold text-[#db2579]">entrepreneurial empire</span> that would reshape Qatar's cultural landscape. In <span className="font-semibold text-[#db2579]">2017</span>, she founded <span className="font-bold">MAPS International WLL</span>, a Qatari company registered to support designers, artists, painters, practitioners, and educators across Qatar and globally.
                </p>

                <p className="md:text-[18px] pl-5 border-l-4 border-[#db2579]">
                  <span className="text-[#db2579] mr-2 text-xl">✦</span>
                  MAPS stands as a platform where design, art, and artists grow together. It provides opportunities for <span className="italic text-[#db2579]">professional artists, amateurs, and beginners</span> alike, giving everyone a chance to shine before stepping into the 'real world' as practicing artists.
                </p>

                <p className="md:text-[18px]">
                  Her crown jewel, the <span className="font-bold text-[#db2579]">Qatar International Art Festival (QIAF)</span>, launched its first edition in <span className="font-semibold">2018</span>. What started as a vision has grown into one of <span className="italic text-[#db2579]">Qatar's most prestigious international art events</span>.
                </p>

                <div className="bg-white/10 rounded-xl p-5 border-l-4 border-[#db2579]">
                  <p className="md:text-[18px] font-semibold text-[#db2579] mb-3">
                    QIAF by the Numbers:
                  </p>
                  <ul className="space-y-2 md:text-[18px]">
                    <li><span className="text-[#db2579] mr-2">•</span><span className="font-bold">300+</span> artists from <span className="font-bold">65+ countries</span></li>
                    <li><span className="text-[#db2579] mr-2">•</span>Multiple successful editions bridging cultures</li>
                    <li><span className="text-[#db2579] mr-2">•</span>Partnerships with British Council, UNESCO, and Qatar Government</li>
                    <li><span className="text-[#db2579] mr-2">•</span>Platform for emerging and established artists worldwide</li>
                  </ul>
                </div>

                <p className="md:text-[18px]">
                  From conducting children's workshops to curating international festivals, from designing for royalty to championing emerging artists, from owning the <span className="font-semibold">Oyster Silk Art Gallery</span> (since 2006) to producing large-scale cultural events—Rashmi's journey embodies the <span className="font-bold text-[#db2579]">Qatar dream</span>.
                </p>

                <p className="md:text-[18px] bg-white/10 rounded-xl p-5 border-l-4 border-[#db2579]">
                  <span className="text-[#db2579] text-xl mr-2">🌟</span>
                  Today, she stands as a testament to what's possible when <span className="font-bold text-white">passion meets purpose</span>, where talent, dedication, and Qatar's unwavering support converge to create lasting impact. She continues to inspire the next generation of artists and entrepreneurs across the region and beyond.
                </p>
              </div>
            </motion.div>

            {/* Image - Larger */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:order-1"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#db2579]/30" style={{ aspectRatio: '3/4', minHeight: '600px' }}>
                <Image
                  src="/images/awardgiving-rashmi.jpg"
                  alt="Rashmi Agarwal - Building Legacy at QIAF"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

