import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { REVIEWS } from '../data';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);

  useEffect(() => {
    if (!isAutoplay) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
    }, 8000);
    return () => clearInterval(interval);
  }, [isAutoplay]);

  const prevReview = () => {
    setIsAutoplay(false);
    setActiveIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setIsAutoplay(false);
    setActiveIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  const current = REVIEWS[activeIndex];

  return (
    <section
      id="reviews-section"
      className="relative w-full bg-[#030303] py-24 md:py-32 px-6 md:px-12 overflow-hidden border-b border-gold-500/10"
    >
      {/* Background soft lighting overlays */}
      <div className="absolute top-[50%] left-[10%] -translate-y-1/2 w-[40vw] h-[40vh] rounded-full bg-gold-950/5 blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Quote graphic decorator at top */}
        <div className="flex flex-col items-center text-center">
          <Quote className="h-10 w-10 text-gold-500/30 mb-8" />
          
          {/* Animated slider panel with soft motion blur */}
          <div className="min-h-72 flex items-center justify-center relative w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, filter: 'blur(10px)', y: 15 }}
                animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                exit={{ opacity: 0, filter: 'blur(10px)', y: -15 }}
                transition={{ duration: 0.8, ease: 'easeInOut' }}
                className="flex flex-col items-center"
              >
                {/* Critics Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-500" />
                  ))}
                </div>

                {/* Main Prose Quote */}
                <blockquote className="font-serif text-2xl sm:text-3xl md:text-4xl text-white font-light italic leading-relaxed text-center tracking-wide text-shine">
                  “ {current.quote} ”
                </blockquote>

                {/* Author Credentials */}
                <div className="mt-8 text-center space-y-1">
                  <cite className="font-sans text-xs uppercase tracking-[0.3em] font-semibold text-white/90 block not-italic">
                    {current.author}
                  </cite>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-gold-500 font-sans">
                    {current.source} &bull; <span className="text-gray-500">{current.date}</span>
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls and Slide Indicators */}
          <div className="flex items-center gap-6 mt-12">
            
            {/* Left Button */}
            <button
              onClick={prevReview}
              className="group border border-white/5 bg-white/[0.02] p-3 text-gray-500 hover:text-gold-400 hover:border-gold-500/40 rounded-full transition-all duration-300 cursor-pointer"
              aria-label="Previous Review"
            >
              <ChevronLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
            </button>

            {/* Slide Indicators DOTS */}
            <div className="flex gap-2">
              {REVIEWS.map((r, index) => (
                <button
                  key={r.id}
                  onClick={() => {
                    setIsAutoplay(false);
                    setActiveIndex(index);
                  }}
                  className={`h-1 transition-all duration-500 ${
                    activeIndex === index ? 'w-8 bg-gold-500' : 'w-2 bg-gray-700 hover:bg-gray-500'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Right Button */}
            <button
              onClick={nextReview}
              className="group border border-white/5 bg-white/[0.02] p-3 text-gray-500 hover:text-gold-400 hover:border-gold-500/40 rounded-full transition-all duration-300 cursor-pointer"
              aria-label="Next Review"
            >
              <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
            </button>

          </div>
        </div>
      </div>
    </section>
  );
}
