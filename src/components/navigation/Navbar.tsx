'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { usePageTransition } from '@/components/transitions/PageTransitionProvider';

/**
 * Navbar Component
 * 
 * Sticky navigation bar with:
 * - Glass morphism effect on scroll
 * - Responsive mobile menu with hamburger animation
 * - Smooth entrance animations for all nav items
 * - Hover effects with underline animation
 * - Page transition triggers on navigation
 */

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { startTransition } = usePageTransition();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '/about' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Awards', href: '/awards' },
    { name: 'Contact', href: '/contact' },
  ];

  // Handle navigation with transition
  const handleNavigation = async (href: string, name: string, e: React.MouseEvent) => {
    e.preventDefault();
    
    // Don't transition if already on the page
    if (pathname === href) return;
    
    // Close mobile menu if open
    setIsMobileMenuOpen(false);
    
    // Start curtain closing
    startTransition(name);
    
    // Navigate while curtain is closing (after 0.5s - midpoint)
    setTimeout(() => {
      router.push(href);
    }, 500);
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#fae6e6]/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo/Brand */}
          <a 
            href="/"
            onClick={(e) => handleNavigation('/', 'Home', e)}
          >
            <motion.div
              className="flex items-center space-x-3 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              
              <div className="hidden sm:block">
                <h1 
                  className="text-[#301822] font-normal leading-tight tracking-wide"
                  style={{ 
                    fontSize: '35px'
                  }}
                >
                  Rashmi Agarwal
                </h1>

              </div>
            </motion.div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link, index) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={(e) => handleNavigation(link.href, link.name, e)}
              >
                <motion.span
                  className="text-[#2d2d2d] hover:text-[#301822] font-medium cursor-pointer relative group"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#301822] transition-all duration-300 group-hover:w-full" />
                </motion.span>
              </a>
            ))}
          </div>

          {/* CTA Button - Desktop */}
          <motion.div
            className="hidden md:block"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <button 
              onClick={(e) => handleNavigation('/contact', 'Contact', e)}
              className="px-6 py-2 bg-[#301822] text-white rounded-full font-medium hover:bg-[#6d0315] transition-colors duration-300 text-sm"
            >
              Get in Touch
            </button>
          </motion.div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex flex-col items-center justify-center w-10 h-10 space-y-1.5"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <motion.span
              className={`w-6 h-0.5 bg-[#301822] transition-all duration-300 ${
                isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <motion.span
              className={`w-6 h-0.5 bg-[#301822] transition-all duration-300 ${
                isMobileMenuOpen ? 'opacity-0' : ''
              }`}
            />
            <motion.span
              className={`w-6 h-0.5 bg-[#301822] transition-all duration-300 ${
                isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          className={`md:hidden overflow-hidden ${
            isMobileMenuOpen ? 'max-h-96' : 'max-h-0'
          } transition-all duration-300`}
        >
          <div className="py-4 space-y-4">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={(e) => handleNavigation(link.href, link.name, e)}
              >
                <div className="block text-[#2d2d2d] hover:text-[#301822] font-medium py-2 border-b border-[#2d2d2d]/10">
                  {link.name}
                </div>
              </a>
            ))}
            <button
              onClick={(e) => handleNavigation('/contact', 'Contact', e)}
              className="w-full px-6 py-2 bg-[#301822] text-white rounded-full font-medium hover:bg-[#6d0315] transition-colors duration-300 text-sm mt-4"
            >
              Get in Touch
            </button>
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
}
