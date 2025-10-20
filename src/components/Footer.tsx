"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePageTransition } from "@/components/transitions/PageTransitionProvider";

/**
 * Footer Component
 * 
 * Comprehensive site footer featuring:
 * - Quick navigation links
 * - Contact information with icons
 * - Social media links (Facebook, Instagram)
 * - Organization affiliations
 * - Animated entrance effects on scroll
 * - Decorative rotating SVG element
 * - Page transitions on navigation
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const router = useRouter();
  const { startTransition } = usePageTransition();

  // Map of routes to display names for transitions
  const pageNames: { [key: string]: string } = {
    '/': 'Home',
    '/about': 'About',
    '/portfolio': 'Portfolio',
    '/awards': 'Awards',
    '/contact': 'Contact',
    '/privacy': 'Privacy Policy',
    '/terms': 'Terms of Use',
  };

  const handleNavigation = async (path: string, e: React.MouseEvent) => {
    e.preventDefault();
    const pageName = pageNames[path] || 'Page';
    
    // Start curtain closing
    startTransition(pageName);
    
    // Navigate while curtain is closing (after 0.5s - midpoint)
    setTimeout(() => {
      router.push(path);
    }, 500);
  };

  return (
    <footer className="relative bg-[#301822] text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* About Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 
              className="text-2xl font-bold mb-4 text-[#db2579]"
            >
              Rashmi Agarwal
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              Artist, Entrepreneur, Designer, and Philanthropist. Creating beauty, inspiring change, and building bridges between cultures through art.
            </p>
            <div className="flex gap-4">
              {/* Social Media Icons */}
              <motion.a
                href="https://www.facebook.com/rashmi.agarwal"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-[#301822] rounded-full flex items-center justify-center transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </motion.a>
              
              <motion.a
                href="https://www.instagram.com/rashmi.agarwal"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-[#301822] rounded-full flex items-center justify-center transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-lg font-bold mb-4 text-[#db2579]">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: "Home", path: "/" },
                { name: "About", path: "/about" },
                { name: "Portfolio", path: "/portfolio" },
                { name: "Awards & Press", path: "/awards" },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => handleNavigation(link.path, e)}
                    className="text-gray-300 hover:text-[#db2579] transition-colors text-sm cursor-pointer"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-bold mb-4 text-[#db2579]">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 text-white mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:rashmi.maps@gmail.com" className="text-gray-300 hover:text-[#db2579] transition-colors">
                  rashmi.maps@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 text-white mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+97455603845" className="text-gray-300 hover:text-[#db2579] transition-colors">
                  +974 5560 3845
                </a>
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 text-white mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                <a href="https://www.rashmiagarwal.net" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-[#db2579] transition-colors">
                  www.rashmiagarwal.net
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Company Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-lg font-bold mb-4 text-[#db2579]">Organizations</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="https://www.mapsqatar.om"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-[#db2579] transition-colors block"
                >
                  <div className="font-semibold">MAPS International WLL</div>
                  <div className="text-xs text-gray-400">Founder & Chairperson</div>
                </a>
              </li>
              <li>
                <a
                  href="https://www.qiaf.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-[#db2579] transition-colors block"
                >
                  <div className="font-semibold">Qatar International Art Festival</div>
                  <div className="text-xs text-gray-400">Founder</div>
                </a>
              </li>
              <li className="text-gray-300">
                <div className="font-semibold">SPIN-USA</div>
                <div className="text-xs text-gray-400">Board Member</div>
              </li>
              <li className="text-gray-300">
                <div className="font-semibold">Human Rights International Federation</div>
                <div className="text-xs text-gray-400">Chairperson - India</div>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#301822] via-[#db2579] to-[#301822]" />

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              © {currentYear} Rashmi Agarwal. All rights reserved.
            </motion.p>
            
            <motion.div
              className="flex gap-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <a 
                href="/privacy" 
                onClick={(e) => handleNavigation('/privacy', e)}
                className="hover:text-[#db2579] transition-colors cursor-pointer"
              >
                Privacy Policy
              </a>
              <a 
                href="/terms" 
                onClick={(e) => handleNavigation('/terms', e)}
                className="hover:text-[#db2579] transition-colors cursor-pointer"
              >
                Terms of Use
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <motion.div
        className="absolute top-20 right-20 w-32 h-32 opacity-5 pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full text-[#db2579]">
          <path 
            d="M50 10 C30 10 10 25 10 45 C10 60 20 70 35 70 C40 70 42 68 42 63 C42 61 41 59 41 57 C41 53 44 50 48 50 C52 50 55 53 55 57 C55 59 54 61 54 63 C54 68 56 70 61 70 C76 70 86 60 86 45 C86 25 66 10 50 10 Z"
            fill="currentColor"
          />
        </svg>
      </motion.div>
    </footer>
  );
}
