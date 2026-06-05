import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown } from 'lucide-react';

interface HeroProps {
  onReserveClick: () => void;
  onExploreClick: () => void;
}

export default function Hero({ onReserveClick, onExploreClick }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Parallax effects for text and background to create depth layers (Gucci/Apple inspired)
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const opacityText = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <div
      ref={containerRef}
      id="hero-section"
      className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center pt-20"
    >
      {/* Cinematic Background Image with Parallax Depth and Custom Overlays */}
      <motion.div
        className="absolute inset-0 z-0 select-none scale-105"
        style={{ y: bgY }}
      >
        <img
          src="/src/assets/images/aurum_hero_1780591698497.png"
          alt="AURUM Dining Experience Background"
          className="w-full h-full object-cover filter brightness-[0.45] contrast-[1.05]"
          referrerPolicy="no-referrer"
        />
        {/* Cinematic rich dark gradients to frame the hero layout */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/30 to-[#050505]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
        
        {/* Soft Radial Ambient Gold Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[60vh] rounded-full bg-gold-950/10 blur-[130px] mix-blend-screen pointer-events-none" />
      </motion.div>

      {/* Floating Sparkling Dust Simulation / Subtle Grid */}
      <div className="absolute inset-0 z-1 pointer-events-none grain-overlay" />

      {/* Inner Elegant Contents */}
      <motion.div
        className="relative z-10 text-center max-w-4xl px-6 flex flex-col items-center justify-center h-full"
        style={{ y: textY, opacity: opacityText }}
      >
        {/* Ultra-Luxury Small Accent Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center gap-1.5 mb-6"
        >
          <span className="text-[11px] uppercase tracking-[0.5em] text-[#C5A059] font-sans font-medium">
            Three Michelin Stars &bull; London
          </span>
          <span className="h-px w-24 bg-[#C5A059]/40 mt-1" />
        </motion.div>

        {/* Cinematic Text Reveal Header - Bold Typography signature layout */}
        <h1 className="text-[64px] sm:text-[90px] md:text-[124px] lg:text-[140px] leading-[0.82] font-serif font-light tracking-tighter mb-6 text-[#E6E1D6] uppercase text-center">
          A TASTE<br/>
          <span className="italic font-normal text-shine">BEYOND</span><br/>
          TIME
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.8 }}
          className="text-sm sm:text-base md:text-lg font-sans text-white/50 tracking-widest max-w-xl mb-12 text-center leading-relaxed font-light"
        >
          An immersive sensory journey through seasonal alchemy. Where modern technique meets ancestral flame.
        </motion.p>

        {/* Magnetic Feel Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row gap-6 items-center"
        >
          {/* Action CTA: Reserve */}
          <button
            onClick={onReserveClick}
            data-hover-glow
            className="group relative px-8 py-3.5 overflow-hidden rounded-full border border-gold-500 bg-gold-500/10 text-gold-50 uppercase tracking-[0.25em] text-[10.5px] font-sans font-semibold transition-all duration-500 hover:text-black cursor-pointer shadow-[0_0_15px_rgba(197,168,128,0.1)] hover:shadow-[0_0_25px_rgba(197,168,128,0.3)]"
          >
            {/* Hover sliding bg */}
            <span className="absolute inset-0 bg-[#C5A059] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1] -z-10" />
            Reserve Table
          </button>

          {/* Action CTA: Explore Menu */}
          <button
            onClick={onExploreClick}
            className="group px-8 py-3.5 overflow-hidden rounded-full border border-white/20 bg-transparent text-white uppercase tracking-[0.25em] text-[10.5px] font-sans font-semibold transition-all duration-300 hover:border-gold-500 hover:text-gold-300 cursor-pointer"
          >
            Explore Menu
          </button>
        </motion.div>
      </motion.div>

      {/* Elegant Bottom Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.6, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut', delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[9px] uppercase tracking-[0.4em] text-gold-500/60 font-sans font-light">
          Scroll Beyond
        </span>
        <ArrowDown className="h-4 w-4 text-gold-500/50 animate-bounce" />
      </motion.div>
    </div>
  );
}
