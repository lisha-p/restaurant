import React from 'react';
import { Mail, MapPin, Phone, Compass, Linkedin, Twitter, Instagram, Sparkles } from 'lucide-react';

interface FooterProps {
  onNavClick: (sectionId: string) => void;
}

export default function Footer({ onNavClick }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="footer-section"
      className="bg-[#020202] text-gray-500 text-xs py-16 md:py-24 px-6 md:px-12 border-t border-gold-500/10 font-sans tracking-wide relative overflow-hidden"
    >
      <div className="absolute bottom-[20%] right-[-10%] w-[30vw] h-[30vh] rounded-full bg-gold-950/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 relative z-10">
        
        {/* Brand Prose Card */}
        <div className="space-y-6">
          <div className="flex items-center gap-2.5">
            <span className="text-xl font-serif text-white tracking-widest font-bold">AURUM</span>
            <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
          </div>
          <p className="text-gray-400 font-serif leading-relaxed italic pr-6 text-sm">
            “A taste beyond time.” Fusing micro-botanical exploration with deep woodfire embers and vintage wine cellaring rituals.
          </p>
          <div className="flex gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-gold-400 transition-colors duration-300"
              aria-label="Instagram Link"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-gold-400 transition-colors duration-300"
              aria-label="Twitter Link"
            >
              <Twitter className="h-4 w-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-gold-400 transition-colors duration-300"
              aria-label="Linkedin Link"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Global Addresses & Locations Grid */}
        <div className="space-y-4">
          <h4 className="text-[10px] uppercase tracking-[0.25em] text-white font-bold flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-gold-500 shrink-0" />
            Global Sanctuaries
          </h4>
          <ul className="space-y-3 font-light text-[11px] leading-relaxed text-gray-400">
            <li>
              <span className="text-gold-400 font-medium block">AURUM NEW YORK</span>
              730 Fifth Avenue, Manhattan NY 10019
            </li>
            <li>
              <span className="text-gold-400 font-medium block">AURUM PARIS</span>
              24 Rue du Faubourg Saint-Honoré, 75008
            </li>
            <li>
              <span className="text-gold-400 font-medium block">AURUM TOKYO</span>
              5-Chome Ginza, Chuo-Ku, Tokyo 104-0061
            </li>
          </ul>
        </div>

        {/* Navigation Anchors Links */}
        <div className="space-y-4">
          <h4 className="text-[10px] uppercase tracking-[0.25em] text-white font-bold flex items-center gap-2">
            <Compass className="h-3.5 w-3.5 text-gold-500 shrink-0" />
            Navigational Guild
          </h4>
          <ul className="space-y-2 uppercase text-[10px] tracking-widest font-medium">
            <li>
              <button
                onClick={() => onNavClick('hero-section')}
                className="text-gray-400 hover:text-gold-300 transition-colors cursor-pointer block"
              >
                Entrance
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavClick('story-section')}
                className="text-gray-400 hover:text-gold-300 transition-colors cursor-pointer block"
              >
                The Legacy
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavClick('menu-section')}
                className="text-gray-400 hover:text-gold-300 transition-colors cursor-pointer block"
              >
                Anthology (Menu)
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavClick('chefs-table-section')}
                className="text-gray-400 hover:text-gold-300 transition-colors cursor-pointer block"
              >
                Private dining (Hearth)
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavClick('gallery-section')}
                className="text-gray-400 hover:text-gold-300 transition-colors cursor-pointer block"
              >
                Visual poetry
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavClick('general-reservation-section')}
                className="text-gray-400 hover:text-gold-300 transition-colors cursor-pointer block"
              >
                Keys (Reservations)
              </button>
            </li>
          </ul>
        </div>

        {/* Concierge desk contact */}
        <div className="space-y-4">
          <h4 className="text-[10px] uppercase tracking-[0.25em] text-white font-bold flex items-center gap-2">
            <Mail className="h-3.5 w-3.5 text-gold-500 shrink-0" />
            Concierge Desk
          </h4>
          <ul className="space-y-3 font-light text-[11px] text-gray-400">
            <li className="flex items-center gap-2.5">
              <Phone className="h-3.5 w-3.5 text-gold-500/50 shrink-0" />
              <span>+1 (212) 555-0190</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-3.5 w-3.5 text-gold-500/50 shrink-0" />
              <span className="break-all">concierge@aurum.culinary</span>
            </li>
          </ul>
          
          <div className="border border-gold-500/10 p-4 bg-white/[0.01]">
            <span className="text-[10px] uppercase text-white font-bold flex items-center gap-1.5 mb-1">
              <Sparkles className="h-3 w-3 text-gold-500" />
              Chronos hours
            </span>
            <p className="text-[10.5px] text-gray-500 leading-relaxed font-sans">
              Tue &mdash; Sat: 17:30 &mdash; 23:30<br />
              Sun &mdash; Mon: Sanctuary Solitude (Closed)
            </p>
          </div>
        </div>

      </div>

      {/* Decorative fine-line border and bottom credit */}
      <div className="max-w-7xl mx-auto border-t border-white/5 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-600 text-[10px]">
        <div className="flex items-center gap-1">
          <span>&copy; {currentYear} AURUM. ALL INTELLECTUAL PATRIMONY SECURED.</span>
        </div>
        <div className="flex gap-4 uppercase tracking-widest font-medium">
          <a href="#" className="hover:text-gold-500 transition-colors">Privacy Codex</a>
          <span>&bull;</span>
          <a href="#" className="hover:text-gold-500 transition-colors">Conventions & terms</a>
        </div>
      </div>
    </footer>
  );
}
