import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_ITEMS } from '../data';
import { MenuItem, DishCategory } from '../types';
import { Sparkles, Wine, Flame } from 'lucide-react';

export default function SignatureMenu() {
  const [activeCategory, setActiveCategory] = useState<DishCategory | 'all'>('all');
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  // List of categories
  const categories: { key: DishCategory | 'all'; label: string }[] = [
    { key: 'all', label: 'THE COMPLETE ANTHOLOGY' },
    { key: 'starters', label: 'PRELUDES (STARTERS)' },
    { key: 'mains', label: 'HARMONIES (MAINS)' },
    { key: 'desserts', label: 'FINALES (DESSERTS)' },
    { key: 'drinks', label: 'NECTARS (DRINKS)' },
  ];

  // Filtering menu items
  const filteredItems = MENU_ITEMS.filter((item) => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  return (
    <section
      id="menu-section"
      className="relative min-h-screen w-full bg-[#050505] py-24 md:py-32 px-6 md:px-12 overflow-hidden border-b border-gold-500/10"
    >
      {/* Background Decorative Element */}
      <div className="absolute top-[30%] -right-1/4 w-[60vw] h-[60vh] rounded-full bg-gold-950/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] -left-1/4 w-[60vw] h-[60vh] rounded-full bg-gold-950/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Title with premium lettering */}
        <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[10px] md:text-xs uppercase tracking-[0.5em] text-[#C5A059] font-sans font-medium">
              Sensory Exploration
            </span>
            <span className="h-px w-16 bg-[#C5A059]/40" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-[72px] leading-[0.85] font-serif text-[#E6E1D6] uppercase tracking-tighter font-light">
            Signature <br />
            <span className="font-normal italic text-shine">Creations</span>
          </h2>
          <p className="text-xs text-white/50 font-sans max-w-lg mt-8 tracking-[0.3em] uppercase leading-relaxed font-light">
            A fluid, curated curation of gastronomic rituals meticulously cataloged for our patrons.
          </p>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 mb-16 max-w-5xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`relative px-5 py-3 text-[10px] md:text-xs uppercase tracking-[0.25em] font-sans font-semibold transition-all duration-500 rounded-full overflow-hidden group cursor-pointer ${
                activeCategory === cat.key
                  ? 'text-black font-bold border border-transparent'
                  : 'text-white/60 border border-white/5 bg-white/[0.02] hover:text-white hover:border-gold-500/40'
              }`}
            >
              {/* Active Golden background */}
              {activeCategory === cat.key && (
                <motion.div
                  layoutId="activeCategoryTab"
                  className="absolute inset-0 bg-[#C5A059] -z-10"
                  transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                />
              )}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Interactive Floating Menu Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.3 } }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHoveredCardId(item.id)}
                onMouseLeave={() => setHoveredCardId(null)}
                className="group relative h-[520px] rounded-xs border border-white/5 bg-black/40 overflow-hidden backdrop-blur-md flex flex-col justify-between hover:border-gold-500/40 transition-all duration-500 shadow-xl"
              >
                {/* 1. Card Top: Panoramic Culinary Imagery */}
                <div className="relative h-56 w-full overflow-hidden shrink-0 border-b border-white/5">
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 z-10" />
                  
                  {/* Subtle golden shimmer halo on hover */}
                  <div className="absolute inset-0 bg-gold-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10 mix-blend-screen pointer-events-none" />

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transform duration-1000 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />

                  {/* Absolute Badge: Pricing Tag */}
                  <span className="absolute top-4 right-4 z-20 bg-black/80 border border-gold-500/30 px-3 py-1.5 rounded-sm font-serif text-[11px] md:text-xs text-gold-400 uppercase tracking-widest font-semibold">
                    ${item.price}
                  </span>
                </div>

                {/* 2. Card Bottom: Intellectual Menu Prose */}
                <div className="p-6 md:p-8 flex-grow flex flex-col justify-between relative">
                  <div>
                    {/* Category Label */}
                    <p className="text-[9px] text-gold-500/70 font-sans tracking-[0.3em] uppercase mb-1 flex items-center gap-1.5">
                      <Sparkles className="h-3 w-3 shrink-0" />
                      {item.category}
                    </p>

                    {/* Dish Name */}
                    <h3 className="font-serif text-xl md:text-2xl text-white tracking-wide group-hover:text-gold-200 transition-colors duration-300">
                      {item.name}
                    </h3>

                    {/* Sensory Prose */}
                    <p className="text-xs md:text-sm text-gray-400 font-light font-serif italic mt-3 leading-relaxed">
                      {item.sensoryDescription}
                    </p>
                  </div>

                  {/* Interactive Ingredients & Pairings reveal at the bottom on hover */}
                  <div className="pt-4 mt-4 border-t border-white/5 space-y-3">
                    <div className="flex gap-2 items-center text-xs text-gold-400">
                      <Wine className="h-3.5 w-3.5 shrink-0 text-gold-500" />
                      <span className="font-serif tracking-wide text-[11px]">
                        Pairing: <span className="text-gray-300">{item.winePairing}</span>
                      </span>
                    </div>

                    <div className="flex gap-2 items-center text-xs text-gold-400">
                      <Flame className="h-3.5 w-3.5 shrink-0 text-gold-500" />
                      <span className="font-serif tracking-wide text-[11px]">
                        Chef: <span className="text-gray-300 italic">“{item.chefNotes}”</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Overlay: Smoothly slide up ingredient elements when mouse hovers for ultra luxury detail */}
                <AnimatePresence>
                  {hoveredCardId === item.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 40 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-x-0 bottom-0 top-[220px] bg-black/95 z-30 p-8 flex flex-col justify-between border-t border-gold-500/30"
                    >
                      <div>
                        <h4 className="font-serif text-gold-300 text-sm tracking-[0.2em] uppercase mb-4 flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                          Botanical Composition
                        </h4>
                        
                        <div className="flex flex-wrap gap-2">
                          {item.ingredients.map((ingr, index) => (
                            <span
                              key={index}
                              className="text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-sm border border-gold-500/20 bg-gold-950/20 text-gold-200/90"
                            >
                              {ingr}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-white/5 pt-4">
                        <span className="text-[10.5px] uppercase tracking-[0.2em] font-sans text-gray-400 block mb-1">
                          Wine pairing philosophy
                        </span>
                        <p className="text-xs text-gold-100 font-serif italic">
                          Carefully coordinated alongside top-tier vintages to unlock compound sensory receptor profiles.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
