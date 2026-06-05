import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavClick, activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Entrance', id: 'hero-section' },
    { label: 'The Legacy', id: 'story-section' },
    { label: 'Anthology (Menu)', id: 'menu-section' },
    { label: 'Private Seating', id: 'chefs-table-section' },
    { label: 'Visual Poetry', id: 'gallery-section' },
    { label: 'Sanctuary (Book)', id: 'general-reservation-section' },
  ];

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onNavClick(id);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 border-b ${
          isScrolled
            ? 'bg-black/85 border-gold-500/10 py-4 backdrop-blur-xl shadow-lg'
            : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Brand Logo text pairing (Aurum text style) */}
          <button
            onClick={() => handleLinkClick('hero-section')}
            className="flex items-center gap-1.5 cursor-pointer group"
          >
            <span className="text-2xl font-serif text-[#E6E1D6] tracking-[0.4em] font-light uppercase transition-colors group-hover:text-gold-500">
              AURUM
            </span>
          </button>
 
          {/* Desktop Navigation Link options */}
          <nav className="hidden lg:flex items-center gap-10 text-[10px] uppercase tracking-[0.25em] font-sans font-medium text-white/50">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative py-1 cursor-pointer transition-colors hover:text-white ${
                    isActive ? 'text-white font-semibold' : ''
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="navActiveLine"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C5A059]"
                      transition={{ type: 'spring', stiffness: 220, damping: 25 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>
 
          {/* Golden Reserve Trigger button right */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => handleLinkClick('general-reservation-section')}
              className="px-6 py-2 bg-transparent border border-gold-500/40 text-gold-500 hover:text-black hover:bg-[#C5A059] hover:border-[#C5A059] rounded-full uppercase tracking-[0.2em] text-[10px] font-sans font-semibold transition-all duration-500 cursor-pointer"
            >
              Reservations
            </button>
          </div>

          {/* Smartphone hamburger menu */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-gray-300 hover:text-white border border-white/10 p-2.5 rounded-sm bg-black/40 backdrop-blur-sm cursor-pointer"
            aria-label="Toggle Navigation Control"
          >
            {isMobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>

        </div>
      </motion.header>

      {/* FULLSCREEN SMARTPHONE NAVIGATION OVERLAY */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="fixed inset-0 z-30 bg-black/98 backdrop-blur-2xl flex flex-col justify-between p-8 pt-28 border-b border-gold-500/15"
          >
            <nav className="flex flex-col space-y-6 text-xl font-serif text-white/90">
              {navLinks.map((link, idx) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  onClick={() => handleLinkClick(link.id)}
                  className="text-left py-2 hover:text-gold-400 transition-colors uppercase tracking-[0.15em] text-lg cursor-pointer"
                >
                  {link.label}
                </motion.button>
              ))}
            </nav>

            <div className="space-y-6">
              <button
                onClick={() => handleLinkClick('general-reservation-section')}
                className="w-full bg-gold-500 text-black py-4 uppercase tracking-widest text-xs font-sans font-bold"
              >
                Book Restaurant Table
              </button>
              
              <div className="border-t border-white/5 pt-4 text-center">
                <p className="text-[10px] tracking-widest text-gray-500 uppercase">
                  AURUM &bull; METICULOUS ARTISTRY
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
