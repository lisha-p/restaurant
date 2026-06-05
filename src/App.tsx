import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import SignatureMenu from './components/SignatureMenu';
import StorytellingScroller from './components/StorytellingScroller';
import ChefTable from './components/ChefTable';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import ReservationForm from './components/ReservationForm';
import Footer from './components/Footer';
import CursorGlow from './components/CursorGlow';
import AudioEngine from './components/AudioEngine';
import { Sparkles, CalendarRange, MapPin } from 'lucide-react';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero-section');

  // 1. Preloader Timeout
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  // 2. Intersection Observer to track active scrolling section (Apple & Aesop style)
  useEffect(() => {
    if (isLoading) return;

    const sections = [
      'hero-section',
      'story-section',
      'menu-section',
      'storytelling-showcase',
      'chefs-table-section',
      'gallery-section',
      'reviews-section',
      'general-reservation-section',
    ];

    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -40% 0px', // Trigger near screen center
      threshold: 0.1,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => {
      sections.forEach((id) => {
        const element = document.getElementById(id);
        if (element) observer.unobserve(element);
      });
    };
  }, [isLoading]);

  // 3. Smooth inertia scroll handler
  const handleScrollToSection = (sectionId: string) => {
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <>
      {/* 1. Cinematic Luxury Introductory Preloader */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="cinematic-preloader"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              filter: 'blur(30px)',
              scale: 1.05,
              transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
            }}
            className="fixed inset-0 z-50 bg-[#020202] flex flex-col items-center justify-center p-4 select-none overflow-hidden"
          >
            {/* Ambient Background Glow halo behind initial letters */}
            <div className="absolute inset-x-0 h-96 w-96 rounded-full bg-gold-950/25 blur-[120px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

            {/* Micro aesthetic element */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.8, y: 0 }}
              transition={{ delay: 0.4, duration: 1 }}
              className="flex items-center gap-1.5 mb-10"
            >
              <span className="h-px w-6 bg-gold-500/50" />
              <span className="text-[9px] uppercase tracking-[0.45em] text-gold-500 font-sans">
                Michelin Three-Star Culinary
              </span>
              <span className="h-px w-6 bg-gold-500/50" />
            </motion.div>

            {/* Letter-by-letter reveal of AURUM logo */}
            <div className="flex gap-4 md:gap-8 overflow-hidden items-center justify-center">
              {'AURUM'.split('').map((letter, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, y: 40, scale: 0.85 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    delay: 0.6 + idx * 0.15,
                    duration: 1.2,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="font-serif text-5xl sm:text-7xl md:text-8xl tracking-widest text-[#f0f0f0] font-light font-shine"
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* Ambient subtext reveal */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 1.6, duration: 1 }}
              className="text-[10px] md:text-xs text-gold-200/80 uppercase tracking-[0.35em] font-serif italic mt-8 text-center"
            >
              “A Taste Beyond Time”
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Website Structure */}
      {!isLoading && (
        <div 
          className="relative min-h-screen w-full bg-[#050505] text-[#E6E1D6] overflow-x-hidden selection:bg-gold-500 selection:text-black"
          style={{
            backgroundImage: 'radial-gradient(circle at 70% 30%, #2A1F10 0%, transparent 60%), radial-gradient(circle at 10% 80%, #1A1A1A 0%, transparent 50%)',
          }}
        >
          {/* Custom Physical Inertia Cursor Follower (non-touch) */}
          <CursorGlow />

          {/* Sticky Header Nav Options */}
          <Navbar onNavClick={handleScrollToSection} activeSection={activeSection} />

          {/* Core Applet Content Body */}
          <main className="relative z-10">
            {/* Hero Banner Section */}
            <Hero
              onReserveClick={() => handleScrollToSection('general-reservation-section')}
              onExploreClick={() => handleScrollToSection('menu-section')}
            />

            {/* Chef Story Section */}
            <Story />

            {/* Exquisite Category-filtering Menu */}
            <SignatureMenu />

            {/* Apple Product style micro-process story showcase */}
            <StorytellingScroller />

            {/* 3D Perspective map table selection and calendar selection */}
            <ChefTable />

            {/* Masonry image grids + full cinematic detail lightboxes */}
            <Gallery />

            {/* sliding testimonials reviews */}
            <Reviews />

            {/* Reservations request sheet */}
            <ReservationForm />
          </main>

          {/* Procedural Web Audio Ambient lounge music system */}
          <AudioEngine />

          {/* Global contacts, physical locations with michelin badges */}
          <Footer onNavClick={handleScrollToSection} />

          {/* Sticky Miniature Reserv Button specifically for mobile phones */}
          <div className="md:hidden fixed bottom-6 left-6 z-40">
            <button
              onClick={() => handleScrollToSection('general-reservation-section')}
              className="px-5 py-3 rounded-full border border-gold-400 bg-gold-500 text-black uppercase tracking-widest text-[9.5px] font-sans font-bold shadow-[0_4px_15px_rgba(197,168,128,0.4)] flex items-center gap-1.5"
            >
              <CalendarRange className="h-3.5 w-3.5" />
              Book Table
            </button>
          </div>
        </div>
      )}
    </>
  );
}
