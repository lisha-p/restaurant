import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function CursorGlow() {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  
  // Set up motion values for cursor coordinates
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Set up springs to create standard high-end luxury inertia/fluid drag
  const springConfig = { damping: 30, stiffness: 220, mass: 0.6 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    // Listen to luxury hover triggers
    const triggerHoverOn = () => setIsHovered(true);
    const triggerHoverOff = () => setIsHovered(false);

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    const updateHoverListeners = () => {
      const interactiveElements = document.querySelectorAll(
        'button, a, input, select, textarea, [data-hover-glow]'
      );
      interactiveElements.forEach((el) => {
        el.addEventListener('mouseenter', triggerHoverOn);
        el.addEventListener('mouseleave', triggerHoverOff);
      });
    };

    // Periodically search for newly generated buttons/cards to attach mouseovers
    updateHoverListeners();
    const hoverInterval = setInterval(updateHoverListeners, 1500);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      clearInterval(hoverInterval);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* 1. Core soft amber halo orb following the cursor */}
      <motion.div
        id="cursor-glowing-halo"
        className="fixed top-0 left-0 w-10 h-10 -ml-5 -mt-5 rounded-full bg-gold-400/20 border border-gold-500/30 pointer-events-none z-50 mix-blend-screen hidden md:block"
        style={{
          x: cursorX,
          y: cursorY,
        }}
        animate={{
          scale: isHovered ? 1.8 : 1.0,
          backgroundColor: isHovered ? 'rgba(197, 168, 128, 0.45)' : 'rgba(197, 168, 128, 0.15)',
          borderColor: isHovered ? 'rgba(255, 255, 255, 0.8)' : 'rgba(197, 168, 128, 0.4)',
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 250 }}
      />
      {/* 2. Core sharp golden pinpoint */}
      <motion.div
        id="cursor-pinpoint"
        className="fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 rounded-full bg-white pointer-events-none z-50 hidden md:block shadow-[0_0_10px_#fff]"
        style={{
          x: cursorX,
          y: cursorY,
        }}
        animate={{
          scale: isHovered ? 0.5 : 1.0,
          backgroundColor: isHovered ? '#c5a880' : '#ffffff',
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 350 }}
      />
    </>
  );
}
