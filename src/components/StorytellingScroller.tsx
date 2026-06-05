import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Compass, Flame, ShieldAlert, Award } from 'lucide-react';

export default function StorytellingScroller() {
  const [activeStep, setActiveStep] = useState(0);

  const chapters = [
    {
      title: 'Sourcing the Masterpiece',
      concept: 'Miyazaki Wagyu Selection',
      sub: 'Only five absolute heritage carcasses are hand-picked each autumn, graded A5 BMS 12. Complete genetic line tracing ensures flawless marbling consistency.',
      metric: 'BMS 12 / A5 TOP',
      perk: 'Meticulously selected by Kyoto cattle judges.',
      bgGradient: 'from-black via-zinc-950 to-[#0c0a09]',
      glowColor: 'rgba(197, 168, 128, 0.1)',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800'
    },
    {
      title: 'The Solstice Browning Heat',
      concept: 'Flame Combustion Chemistry',
      sub: 'Searing is undertaken at exactly 340°C over Japanese oak embers. This crystallizes surface carbohydrates, synthesizing sweet, nutty Pyrazine complexes.',
      metric: '340°C Oak Embers',
      perk: 'Continuous temperature sensor grids track energy output.',
      bgGradient: 'from-black via-[#140b05] to-zinc-950',
      glowColor: 'rgba(235, 120, 50, 0.1)',
      image: '/src/assets/images/aurum_dish_1780591744748.png'
    },
    {
      title: 'The Aromatic Cloche Dome',
      concept: 'Captured Woodsmoke Enclosure',
      sub: 'A glass bell jar encapsulates cherrywood dust vapour at 45°C. When released beside the diner, the sensory mist primes the olfactory receptors to trigger core appetite memories.',
      metric: '45°C Smoked Oak Cloud',
      perk: 'Aromatic dispersion coordinates culinary nostalgia.',
      bgGradient: 'from-[#050510] via-zinc-950 to-black',
      glowColor: 'rgba(120, 160, 235, 0.1)',
      image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=800'
    }
  ];

  const current = chapters[activeStep];

  return (
    <section
      id="storytelling-showcase"
      className="relative min-h-screen w-full bg-black py-24 md:py-32 px-6 md:px-12 flex flex-col justify-center overflow-hidden border-b border-gold-500/10"
    >
      {/* Dynamic Animated background ambient glow based on chapter selection */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[55vh] rounded-full blur-[140px] pointer-events-none transition-all duration-1000 z-0"
        style={{ backgroundColor: current.glowColor }}
      />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col justify-between h-full">
        
        {/* Module Header */}
        <div className="mb-16 flex flex-col items-start">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[10px] md:text-xs uppercase tracking-[0.5em] text-[#C5A059] font-sans font-medium">
              Choreography of Fire & Steel
            </span>
            <span className="h-px w-16 bg-[#C5A059]/40" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-[72px] leading-[0.85] font-serif text-[#E6E1D6] uppercase tracking-tighter font-light">
            The Golden <br />
            <span className="font-normal italic text-shine">Process</span>
          </h2>
          <p className="text-xs text-[#E6E1D6]/40 font-sans tracking-[0.3em] max-w-xl mt-8 uppercase leading-relaxed font-light">
            A deep-dive analytical view into the microscopic steps behind our signature dish, inspired by elite digital design.
          </p>
        </div>

        {/* Triple Storytelling Chapters Splitting Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[460px]">
          
          {/* LEFT CHOP: Selection controls resembling premium Apple hardware slides */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col gap-4 lg:gap-6 justify-center">
            {chapters.map((ch, idx) => {
              const isCurr = activeStep === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`text-left p-6 rounded-2xl border transition-all duration-500 flex-1 relative overflow-hidden cursor-pointer ${
                    isCurr
                      ? 'bg-white/[0.03] border-[#C5A059]/40 shadow-xl'
                      : 'bg-black/50 border-white/5 opacity-55 hover:opacity-90'
                  }`}
                  id={`process-step-${idx}`}
                >
                  <div className="relative z-10 h-full flex flex-col justify-between gap-3">
                    <div>
                      <span className="text-[9px] font-semibold text-gold-500 tracking-widest uppercase block mb-1">
                        PHASE 0{idx + 1}
                      </span>
                      <h4 className="font-serif text-base text-white tracking-wide">{ch.title}</h4>
                    </div>

                    <div className="h-px w-8 bg-gold-500/30 group-hover:w-16 transition-all" />
                    
                    <span className="text-[9.5px] font-mono text-gold-300 uppercase tracking-widest leading-none">
                      {ch.concept}
                    </span>
                  </div>

                  {/* Sidebar visual loading bar indicator inside active step */}
                  {isCurr && (
                    <motion.div
                      layoutId="storytellingStepLoadingBar"
                      className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-gold-600 to-gold-400"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 7, ease: 'linear' }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* RIGHT CHOP: Prose details of selection and stunning graphical elements */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-black/60 border border-gold-500/10 p-8 rounded-2xl relative overflow-hidden backdrop-blur-xl"
              >
                {/* Visual info column */}
                <div className="space-y-6">
                  <span className="text-xs uppercase tracking-widest border border-gold-500/30 px-3 py-1 bg-gold-950/20 text-gold-400 font-mono">
                    ALCHEMICAL DATA LOG
                  </span>

                  <h3 className="font-serif text-3xl text-white leading-tight font-medium">
                    {current.title}
                  </h3>

                  <p className="text-xs text-gray-400 leading-relaxed font-serif italic">
                    “{current.sub}”
                  </p>

                  <div className="h-px bg-white/5" />

                  {/* Luxury statistics tracker */}
                  <div className="flex gap-8">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-gray-500 block mb-1">
                        Critical Rate
                      </span>
                      <span className="text-gold-400 text-lg font-serif tracking-wider font-semibold">
                        {current.metric}
                      </span>
                    </div>

                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-gray-500 block mb-1">
                        System Quality
                      </span>
                      <span className="text-white text-xs font-sans tracking-wide font-medium">
                        {current.perk}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Picture element column */}
                <div className="h-64 rounded-2xl overflow-hidden border border-white/5 relative group">
                  <img
                    src={current.image}
                    alt={current.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1200ms]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                  
                  {/* Hover micro info details */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center gap-1.5 opacity-60">
                    <Award className="h-3 w-3 text-gold-500" />
                    <span className="text-[8.5px] uppercase tracking-widest text-white font-sans font-light">
                      Gold level verified chromatography
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
