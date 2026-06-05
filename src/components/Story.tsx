import React from 'react';
import { motion } from 'motion/react';
import { Award, Eye, HeartHandshake, Volume2, VolumeX, Play, Pause } from 'lucide-react';
import { useVideoAudioEngine } from './VideoAudioEngine';

export default function Story() {
  const { videoRef, isPlaying, isMuted, togglePlay, toggleMuted } = useVideoAudioEngine({
    startMuted: true,
    volume: 1,
  });

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section
      id="story-section"
      className="relative min-h-screen w-full bg-[#030303] py-24 md:py-32 px-6 md:px-12 flex items-center justify-center overflow-hidden border-b border-gold-500/10"
    >
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        
        {/* Left Side: Exquisite Video Reveal with subtle parallax effects */}
        <div className="lg:col-span-5 relative group" data-hover-glow>
          {/* Back decorative frame */}
          <div className="absolute -inset-4 border border-gold-500/15 scale-95 pointer-events-none group-hover:scale-100 transition-transform duration-700 ease-[0.16,1,0.3,1]" />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-full relative overflow-hidden aspect-[3/4] border border-gold-500/20 shadow-2xl"
          >
            {/* Grain Texture on video */}
            <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <video
              ref={videoRef}
              src="/src/assets/images/restaurant%20avatar.mp4"
              poster="/src/assets/images/aurum_chef_1780591715354.png"
              className="w-full h-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-105 filter brightness-95"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
            />
            
            {/* Elegant Custom Controls Overlay */}
            <div 
              onClick={togglePlay}
              className="absolute inset-0 z-20 flex items-end justify-center pb-6 cursor-pointer bg-black/5 hover:bg-black/20 transition-colors duration-300"
            >
              {/* Floating Glassmorphic Pill Control Bar */}
              <div
                onClick={(e) => e.stopPropagation()} // Prevent triggering play/pause when interacting with control bar
                className={`flex items-center gap-4 px-5 py-3 rounded-full border border-gold-500/30 bg-black/75 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.5)] transition-all duration-300 hover:border-gold-400/50 ${
                  isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
                }`}
              >
                {/* Play/Pause Button */}
                <button
                  onClick={togglePlay}
                  className="p-1 text-gold-400 hover:text-white hover:scale-110 transition-all duration-200 cursor-pointer"
                  title={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4 fill-current text-gold-400" />
                  ) : (
                    <Play className="h-4 w-4 fill-current translate-x-0.5 text-gold-400" />
                  )}
                </button>

                <span className="h-4 w-px bg-gold-500/30" />

                {/* Mute/Unmute Button */}
                <button
                  onClick={toggleMuted}
                  className="p-1 text-gold-400 hover:text-white hover:scale-110 transition-all duration-200 cursor-pointer"
                  title={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? (
                    <VolumeX className="h-4 w-4 text-gold-400" />
                  ) : (
                    <Volume2 className="h-4 w-4 text-gold-400" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>


        </div>

        {/* Right Side: Editorial Prose Storytelling with Staggered Viewport Entrance */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } },
          }}
          className="lg:col-span-7 flex flex-col justify-center space-y-8"
        >
          {/* Section Marker */}
          <motion.div variants={textVariants} className="flex items-center gap-3">
            <span className="text-[10px] md:text-xs uppercase tracking-[0.5em] text-[#C5A059] font-sans font-medium">
              Our Legacy
            </span>
            <span className="h-px w-16 bg-[#C5A059]/40" />
          </motion.div>

          <motion.h2
            variants={textVariants}
            className="text-4xl sm:text-5xl lg:text-[72px] leading-[0.85] font-serif text-[#E6E1D6] uppercase tracking-tighter font-light"
          >
            Crafting the <br />
            <span className="font-normal italic text-shine">Ineffable</span>
          </motion.h2>

          <motion.p
            variants={textVariants}
            className="text-lg md:text-xl font-serif text-gold-100/90 leading-relaxed font-light first-letter:text-5xl first-letter:font-serif first-letter:float-left first-letter:mr-3 first-letter:text-gold-400"
          >
            AURUM is not a house of food; it is an temple of continuous flavor alchemy. Founded by Master Alchemist Antoine de Riberolles, our mission belongs to absolute culinary purity. 
          </motion.p>

          <motion.div
            variants={textVariants}
            className="text-xs md:text-sm text-gray-400 tracking-wider leading-relaxed space-y-4"
          >
            <p>
              Each menu item is the outcome of months of micro-testing, culinary physics, and delicate botanical mapping. We harvest organic vegetables at dawn, obtain select ocean delicacies from isolated deep-sea fishers, and cure Wagyu beef with old-world dry aging regimes.
            </p>
            <p>
              Under our gold-ringed ceilings, hospitality shifts to sensory choreography. Every glass clink is tuned, every plate placement is synchronized, and each bite is a memory etched in time.
            </p>
          </motion.div>

          {/* Golden Philosophy Milestones */}
          <motion.div
            variants={textVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-gold-500/10"
          >
            <div className="flex gap-4 items-start">
              <Award className="h-6 w-6 text-gold-500 shrink-0" />
              <div>
                <p className="font-serif text-white uppercase tracking-wider text-xs font-bold">Absolute Perfection</p>
                <p className="text-[11px] text-gray-500 mt-1">3 Michelin Stars awarded for relentless artistry.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <Eye className="h-6 w-6 text-gold-500 shrink-0" />
              <div>
                <p className="font-serif text-white uppercase tracking-wider text-xs font-bold">Uncompromising Sight</p>
                <p className="text-[11px] text-gray-500 mt-1">Sourcing only pristine heritage ingredients.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <HeartHandshake className="h-6 w-6 text-gold-500 shrink-0" />
              <div>
                <p className="font-serif text-white uppercase tracking-wider text-xs font-bold">Kinship Service</p>
                <p className="text-[11px] text-gray-500 mt-1">Sincere human connection as the highest ideal.</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
        
      </div>
    </section>
  );
}
