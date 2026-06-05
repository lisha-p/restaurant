import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function AudioEngine() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const intervalRef = useRef<any>(null);

  const startAmbientSound = () => {
    try {
      // 1. Create or resume AudioContext
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;

      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      // 2. Create Master Gain with smooth ramp
      const masterGain = ctx.createGain();
      // Keep it very soft, like a faint premium background sigh
      masterGain.gain.setValueAtTime(0, ctx.currentTime);
      masterGain.connect(ctx.destination);
      masterGainRef.current = masterGain;

      // Fade in master volume
      masterGain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 3);

      // 3. Procedural Warm Ambient Pad (Rich, warm organ-like chords)
      // Chord progression: C Major 9 -> Am 9 -> F Major 9 -> G Sus 4
      const chordNotes = [
        [130.81, 196.00, 261.63, 329.63, 493.88], // C3, G3, C4, E4, B4 (C Maj 9)
        [110.00, 165.00, 220.00, 261.63, 392.00], // A2, E3, A3, C4, G4 (Am 7)
        [87.31, 130.81, 174.61, 218.08, 349.23],  // F2, C3, F3, A3, F4 (F Maj 7)
        [98.00, 146.83, 196.00, 293.66, 392.00],  // G2, D3, G3, D4, G4 (G Sus 4)
      ];

      let currentChordIndex = 0;
      const oscillators: OscillatorNode[] = [];
      const gains: GainNode[] = [];

      // Initialize 5 voices
      for (let i = 0; i < 5; i++) {
        const osc = ctx.createOscillator();
        const vGain = ctx.createGain();
        
        // Gentle warm triangle wave
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(chordNotes[0][i], ctx.currentTime);

        vGain.gain.setValueAtTime(0.01 + (4 - i) * 0.005, ctx.currentTime);

        // Lowpass filter to muffle highs and make it sound like velvet lounge music
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(600 - (i * 50), ctx.currentTime);

        osc.connect(vGain);
        vGain.connect(filter);
        filter.connect(masterGain);

        osc.start();
        oscillators.push(osc);
        gains.push(vGain);
      }

      oscillatorsRef.current = oscillators;

      // Smoothly transition chords every 6 seconds
      intervalRef.current = setInterval(() => {
        if (ctx.state === 'suspended') return;
        currentChordIndex = (currentChordIndex + 1) % chordNotes.length;
        const targetChord = chordNotes[currentChordIndex];
        const now = ctx.currentTime;

        // Smoothly glide frequencies and gains
        for (let i = 0; i < 5; i++) {
          oscillators[i].frequency.exponentialRampToValueAtTime(targetChord[i], now + 4);
          // Modulate volume slightly to sound breathing
          const volumeMod = 0.015 + Math.sin(now + i) * 0.005;
          gains[i].gain.linearRampToValueAtTime(volumeMod, now + 2);
        }

        // Random crystalline clinks (representing luxury restaurant soundscape)
        if (Math.random() > 0.4) {
          triggerCrystalClink(ctx, masterGain);
        }
      }, 6000);

      setIsPlaying(true);
    } catch (e) {
      console.error('Audio initialization failed: ', e);
    }
  };

  // Recreates the bright, beautiful sound of a fine crystal toast
  const triggerCrystalClink = (ctx: AudioContext, destination: AudioNode) => {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'sine';
    // Very high pitch
    const pitch = 2200 + Math.random() * 800;
    osc.frequency.setValueAtTime(pitch, now);

    // Filter to suppress any low elements, leaving only pure high resonance
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(1500, now);

    // Quick attack, slow elegant decay
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.003, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.00001, now + 2.5);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(destination);

    osc.start(now);
    osc.stop(now + 3);
  };

  const stopAmbientSound = () => {
    if (masterGainRef.current && audioCtxRef.current) {
      const now = audioCtxRef.current.currentTime;
      masterGainRef.current.gain.linearRampToValueAtTime(0, now + 1.5);
      
      setTimeout(() => {
        try {
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
          }
          oscillatorsRef.current.forEach(osc => {
            try { osc.stop(); } catch(e) {}
          });
          oscillatorsRef.current = [];
          
          if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
            audioCtxRef.current.close();
          }
          audioCtxRef.current = null;
        } catch (err) {
          console.error(err);
        }
        setIsPlaying(false);
      }, 1600);
    }
  };

  const toggleSound = () => {
    if (isPlaying) {
      stopAmbientSound();
    } else {
      startAmbientSound();
    }
  };

  useEffect(() => {
    const handleVideoUnmute = () => {
      if (isPlaying) {
        stopAmbientSound();
      }
    };

    window.addEventListener('video-audio-unmute', handleVideoUnmute);
    return () => {
      window.removeEventListener('video-audio-unmute', handleVideoUnmute);
    };
  }, [isPlaying]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      oscillatorsRef.current.forEach(osc => {
        try { osc.stop(); } catch(e) {}
      });
    };
  }, []);

  return (
    <button
      onClick={toggleSound}
      id="sound-toggle-btn"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-full border border-gold-500/20 bg-black/60 backdrop-blur-md text-gold-500 hover:text-white hover:border-gold-500/50 transition-all duration-300 group shadow-lg"
      aria-label="Toggle ambient sensory sound"
    >
      <div className="relative flex h-3 w-3 items-center justify-center">
        {isPlaying ? (
          <>
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-500"></span>
          </>
        ) : (
          <span className="relative inline-flex rounded-full h-2 w-2 bg-gray-600"></span>
        )}
      </div>
      
      <span className="text-xs uppercase tracking-widest font-sans font-medium text-gold-500/80 group-hover:text-gold-200 transition-colors">
        {isPlaying ? 'Sensory Audio Active' : 'Sensory Ambient'}
      </span>

      {isPlaying ? (
        <Volume2 className="h-4 w-4 shrink-0 text-gold-400 animate-pulse" />
      ) : (
        <VolumeX className="h-4 w-4 shrink-0 text-gray-500" />
      )}
    </button>
  );
}
