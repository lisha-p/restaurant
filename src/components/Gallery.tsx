import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Gallery() {
  const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'dish' | 'ambiance' | 'craft'>('all');

  // Filter gallery items
  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (activeTab === 'all') return true;
    return item.category === activeTab;
  });

  const openModal = (id: string) => {
    const index = GALLERY_ITEMS.findIndex((item) => item.id === id);
    if (index !== -1) setSelectedItemIndex(index);
  };

  const closeModal = () => setSelectedItemIndex(null);

  const prevItem = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedItemIndex !== null) {
      setSelectedItemIndex((prev) => (prev === 0 ? GALLERY_ITEMS.length - 1 : prev! - 1));
    }
  };

  const nextItem = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedItemIndex !== null) {
      setSelectedItemIndex((prev) => (prev === GALLERY_ITEMS.length - 1 ? 0 : prev! + 1));
    }
  };

  const currentItem = selectedItemIndex !== null ? GALLERY_ITEMS[selectedItemIndex] : null;

  return (
    <section
      id="gallery-section"
      className="relative min-h-screen w-full bg-[#050505] py-24 md:py-32 px-6 md:px-12 overflow-hidden border-b border-gold-500/10"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-16 md:mb-20 flex flex-col items-center">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[10px] md:text-xs uppercase tracking-[0.5em] text-[#C5A059] font-sans font-medium">
              Aesthete Album
            </span>
            <span className="h-px w-16 bg-[#C5A059]/40" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-[72px] leading-[0.85] font-serif text-[#E6E1D6] uppercase tracking-tighter font-light">
            Visual <br />
            <span className="font-normal italic text-shine">Poetry</span>
          </h2>
          <p className="text-xs text-white/50 font-sans max-w-lg mt-8 tracking-[0.3em] uppercase leading-relaxed font-light">
            A window into the silent rituals of roasting, resting, and hosting.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex justify-center items-center gap-4 mb-12">
          {(['all', 'dish', 'ambiance', 'craft'] as const).map((tab) => (
            <button
               key={tab}
               onClick={() => setActiveTab(tab)}
               className={`text-[10px] md:text-xs uppercase tracking-[0.25em] font-sans h-8 px-4 transition-all duration-300 relative cursor-pointer ${
                 activeTab === tab ? 'text-gold-300 font-bold' : 'text-gray-500 hover:text-gray-300'
               }`}
            >
               {tab}
               {activeTab === tab && (
                 <motion.div
                   layoutId="activeGalleryTabUnderline"
                   className="absolute bottom-0 inset-x-4 h-px bg-[#C5A059]"
                   transition={{ type: 'spring', damping: 20, stiffness: 200 }}
                 />
               )}
            </button>
          ))}
        </div>

        {/* Masonry / Justified Aesthetic Grid with Parallax Hover and Glow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                onClick={() => openModal(item.id)}
                className="group relative overflow-hidden aspect-[4/3] rounded-2xl border border-white/5 bg-[#0a0a0a] cursor-pointer shadow-lg hover:border-gold-500/30 transition-all duration-500"
              >
                {/* Image item wrapping */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105 filter brightness-95 group-hover:brightness-100"
                  referrerPolicy="no-referrer"
                />

                {/* Glass Blur overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                
                {/* Delicate gold frame hovering glow */}
                <div className="absolute inset-3 border border-gold-500/0 scale-95 group-hover:scale-100 group-hover:border-gold-500/20 transition-all duration-500 pointer-events-none" />

                {/* Central Zoom Badge */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black/80 p-3 rounded-full border border-gold-500/20 text-gold-400 scale-50 opacity-0 group-hover:scale-110 group-hover:opacity-100 transition-all duration-500 z-20">
                  <ZoomIn className="h-5 w-5" />
                </div>

                {/* Bottom text description overlay */}
                <div className="absolute bottom-4 left-6 right-6 z-10 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                  <span className="text-[8px] uppercase tracking-[0.3em] text-gold-400 font-sans block mb-1">
                    {item.category}
                  </span>
                  <h4 className="font-serif text-lg text-white font-medium">
                    {item.title}
                  </h4>
                  <p className="text-[10px] text-gray-400 font-sans tracking-wide mt-1 hidden group-hover:block">
                    {item.subtitle}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* CINEMATIC LIGHTBOX MODAL */}
        <AnimatePresence>
          {currentItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="fixed inset-0 bg-black/95 z-50 flex flex-col items-center justify-center p-4 md:p-8 backdrop-blur-md"
            >
              {/* Close Button top absolute */}
              <button
                onClick={closeModal}
                className="absolute top-6 right-6 z-50 text-gray-400 hover:text-white bg-black/50 border border-white/10 p-3 rounded-full transition-all duration-300"
                aria-label="Close Lightbox"
              >
                <X className="h-6 w-6" />
              </button>

              {/* Prev / Next controls */}
              <button
                onClick={prevItem}
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gold-400 bg-black/50 p-4 border border-white/15 rounded-full transition-all duration-300 z-50 cursor-pointer"
                aria-label="Previous view"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <button
                onClick={nextItem}
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gold-400 bg-black/50 p-4 border border-white/15 rounded-full transition-all duration-300 z-50 cursor-pointer"
                aria-label="Next view"
              >
                <ChevronRight className="h-6 w-6" />
              </button>

              {/* Main lightbox container */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                onClick={(e) => e.stopPropagation()} // Stop clicking inside from closing
                className="max-w-5xl w-full flex flex-col md:flex-row bg-[#080808] border border-gold-500/20 shadow-2xl rounded-sm overflow-hidden"
              >
                {/* Images layout left side */}
                <div className="md:w-2/3 h-[50vh] md:h-[70vh] bg-black relative">
                  <img
                    src={currentItem.image}
                    alt={currentItem.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>

                {/* Prose Text explanation right side */}
                <div className="md:w-1/3 p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-gold-500/20">
                  <div className="space-y-4">
                    <span className="text-[10px] uppercase font-sans font-medium tracking-[0.35em] text-gold-500">
                      {currentItem.category} category
                    </span>
                    <h3 className="font-serif text-3xl text-white font-medium">{currentItem.title}</h3>
                    <div className="h-px w-12 bg-gold-500/30" />
                    <p className="text-sm text-gray-400 leading-relaxed font-serif italic">
                      “{currentItem.subtitle}” — Captured as a testament to the continuous pursuit of perfect food craft at AURUM.
                    </p>
                  </div>

                  <div className="text-[10px] font-mono text-gray-500">
                    AURUM DIGITAL FLAGSHIP GALLERY RECORD INDEX #{currentItem.id.toUpperCase()}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
