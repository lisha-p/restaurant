import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, Inbox, Phone, Users, CheckCircle, Sparkles } from 'lucide-react';

export default function ReservationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '20:00',
    guests: '2',
    notes: '',
    dietary: '',
  });
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="general-reservation-section"
      className="relative min-h-screen w-full bg-[#050505] py-24 md:py-32 px-6 md:px-12 overflow-hidden border-b border-gold-500/10"
    >
      {/* Background Soft Lighting Glow Halo */}
      <div className="absolute top-[30%] -left-[10%] w-[50vw] h-[50vh] rounded-full bg-gold-950/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 md:mb-20 flex flex-col items-center">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[10px] md:text-xs uppercase tracking-[0.5em] text-[#C5A059] font-sans font-medium">
              The Ledger of Keys
            </span>
            <span className="h-px w-16 bg-[#C5A059]/40" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-[72px] leading-[0.85] font-serif text-[#E6E1D6] uppercase tracking-tighter font-light">
            Secure a <br />
            <span className="font-normal italic text-shine">Sanctuary</span>
          </h2>
          <p className="text-xs text-white/50 font-sans max-w-lg mt-8 tracking-[0.3em] uppercase leading-relaxed font-light">
            Map your calendar for exclusive table arrangements. For parties larger than six, please dial our concierge desk directly at +1 (212) 555-0190.
          </p>
        </div>

        {/* Dynamic Reservation Panel */}
        <div className="border border-[#C5A059]/15 bg-black/40 rounded-2xl p-6 md:p-12 backdrop-blur-md relative shadow-2xl">
          
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.form
                key="reservation-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Patron Name Input */}
                  <div className="relative group/input">
                    <label className="text-[10.5px] uppercase tracking-[0.2em] text-gray-500 group-focus-within/input:text-gold-400 font-sans transition-colors duration-300">
                      Primary Patron Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g., ADRIEN DE BORDEAUX"
                      className="w-full bg-[#080808] border border-white/5 rounded-xs p-3.5 text-xs text-white uppercase tracking-widest placeholder-gray-700 outline-none focus:border-gold-500/50 transition-all duration-300 mt-1"
                    />
                  </div>

                  {/* Patron Email Input */}
                  <div className="relative group/input">
                    <label className="text-[10.5px] uppercase tracking-[0.2em] text-gray-500 group-focus-within/input:text-gold-400 font-sans transition-colors duration-300">
                      Bespoke Contact Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g., adrien@bordeaux.estate"
                      className="w-full bg-[#080808] border border-white/5 rounded-xs p-3.5 text-xs text-white placeholder-gray-700 outline-none focus:border-gold-500/50 transition-all duration-300 mt-1"
                    />
                  </div>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  {/* Patron Phone Input */}
                  <div className="relative group/input">
                    <label className="text-[10.5px] uppercase tracking-[0.2em] text-gray-500 group-focus-within/input:text-gold-400 font-sans transition-colors duration-300">
                      Direct Concierge Link
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+1 (555) 012-3456"
                      className="w-full bg-[#080808] border border-white/5 rounded-xs p-3.5 text-xs text-white placeholder-gray-700 outline-none focus:border-gold-500/50 transition-all duration-300 mt-1"
                    />
                  </div>

                  {/* Host size select */}
                  <div className="relative group/input">
                    <label className="text-[10.5px] uppercase tracking-[0.2em] text-gray-500 group-focus-within/input:text-gold-400 font-sans transition-colors duration-300">
                      Party Capacity Selection
                    </label>
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleInputChange}
                      className="w-full bg-[#080808] border border-white/5 rounded-xs p-3.5 text-xs text-gold-400 focus:outline-none focus:border-gold-500/50 transition-all duration-300 mt-1 cursor-pointer font-sans tracking-wider"
                    >
                      <option value="1">1 Honored Guest</option>
                      <option value="2">2 Honored Guests (Standard)</option>
                      <option value="3">3 Honored Guests</option>
                      <option value="4">4 Honored Guests</option>
                      <option value="5">5 Honored Guests</option>
                      <option value="6">6 Honored Guests (VIP Lodge)</option>
                    </select>
                  </div>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Prefer Date Input */}
                  <div className="relative group/input">
                    <label className="text-[10.5px] uppercase tracking-[0.2em] text-gray-500 group-focus-within/input:text-gold-400 font-sans transition-colors duration-300">
                      Preferred Culinary Date
                    </label>
                    <input
                      type="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full bg-[#080808] border border-white/5 rounded-xs p-3.5 text-xs text-white outline-none focus:border-gold-500/50 transition-all duration-300 mt-1 font-sans"
                    />
                  </div>

                  {/* Prefer Time Select */}
                  <div className="relative group/input">
                    <label className="text-[10.5px] uppercase tracking-[0.2em] text-gray-500 group-focus-within/input:text-gold-400 font-sans transition-colors duration-300">
                      Preferred Seating Tier Time
                    </label>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      className="w-full bg-[#080808] border border-white/5 rounded-xs p-3.5 text-xs text-gold-400 focus:outline-none focus:border-gold-500/50 transition-all duration-300 mt-1 cursor-pointer font-sans"
                    >
                      <option value="18:00">18:00 &mdash; Pre-Twilight Solstice</option>
                      <option value="19:30">19:30 &mdash; Twilight Seating</option>
                      <option value="20:00">20:00 &mdash; Grand Meridian (Highly Requested)</option>
                      <option value="21:30">21:30 &mdash; Late Nocturnal Echo</option>
                    </select>
                  </div>

                </div>

                {/* Dietary Restriction notes */}
                <div className="relative group/input">
                  <label className="text-[10.5px] uppercase tracking-[0.2em] text-gray-500 group-focus-within/input:text-gold-400 font-sans transition-colors duration-300">
                    Dietary Requirements or Intolerances
                  </label>
                  <input
                    type="text"
                    name="dietary"
                    value={formData.dietary}
                    onChange={handleInputChange}
                    placeholder="e.g., VEGAN, GLUTEN ALLERGY, CITRUS HYPERSENSITIVITY"
                    className="w-full bg-[#080808] border border-white/5 rounded-xs p-3.5 text-xs text-white placeholder-gray-700 outline-none focus:border-gold-500/50 transition-all duration-300 mt-1 uppercase tracking-widest"
                  />
                </div>

                {/* Special requests block */}
                <div className="relative group/input">
                  <label className="text-[10.5px] uppercase tracking-[0.2em] text-gray-500 group-focus-within/input:text-gold-400 font-sans transition-colors duration-300">
                    Special Occasions or Acoustic Preferences
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="e.g., CELEBRATING OUR 25TH HOLIDAY, PREFER SECLUDED ACOUSTIC ANGLE BY CELLAR INLETS..."
                    className="w-full bg-[#080808] border border-white/5 rounded-xs p-3.5 text-xs text-white placeholder-gray-700 outline-none focus:border-gold-500/50 transition-all duration-300 mt-1 resize-none uppercase tracking-wider"
                  />
                </div>

                {/* Submit action button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    data-hover-glow
                    className="w-full relative py-4 bg-[#C5A059] hover:bg-[#C5A059]/85 text-black rounded-full uppercase tracking-[0.3em] text-xs font-sans font-bold transition-all duration-500 cursor-pointer shadow-lg hover:shadow-[0_0_25px_rgba(197,168,128,0.3)]"
                  >
                    Transmit Reservation Mandate
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="success-message"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center py-12 flex flex-col items-center"
              >
                <div className="h-16 w-16 bg-gold-400/20 border border-gold-400 rounded-full flex items-center justify-center text-gold-400 mb-6 animate-pulse">
                  <CheckCircle className="h-8 w-8" />
                </div>

                <h3 className="font-serif text-3xl text-white tracking-wide">
                  Ledger Updated Successfully
                </h3>
                
                <p className="text-sm font-serif italic text-gold-300/90 mt-2">
                  Welcome to the Anthology, <span className="font-sans uppercase text-xs tracking-wider font-semibold text-white">{formData.name}</span>.
                </p>

                <p className="text-xs text-gray-400 max-w-md mx-auto leading-relaxed mt-4 font-sans tracking-wide">
                  Your reservation file for a party of <span className="text-white font-semibold">{formData.guests}</span> has been securely transmitted. A digital confirmation certificate with your custom QR seal has been dispatched to <span className="text-white font-semibold">{formData.email}</span>.
                </p>

                <div className="border border-gold-500/10 bg-[#080808] p-6 rounded-sm w-full max-w-md my-8 text-left space-y-3 font-sans text-xs">
                  <span className="text-[10px] text-gold-500 uppercase tracking-widest font-semibold flex items-center gap-1">
                    <Sparkles className="h-3 w-3" />
                    Patron Registry Bill
                  </span>
                  <div className="h-px bg-white/5 my-2" />
                  <div className="flex justify-between text-gray-500 uppercase tracking-widest text-[9.5px]">
                    <span>Preferred Date:</span>
                    <span className="text-white font-serif">{formData.date}</span>
                  </div>
                  <div className="flex justify-between text-gray-500 uppercase tracking-widest text-[9.5px]">
                    <span>Preferred Hour:</span>
                    <span className="text-white font-serif">{formData.time} Seating</span>
                  </div>
                  {formData.dietary && (
                    <div className="flex justify-between text-gray-500 uppercase tracking-widest text-[9.5px]">
                      <span>Sensory Note:</span>
                      <span className="text-gold-400 font-bold truncate max-w-[200px]">{formData.dietary}</span>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => setIsSuccess(false)}
                  className="px-6 py-2.5 border border-gold-500/20 text-gold-500 hover:border-gold-500 hover:text-white transition-all text-[10px] uppercase tracking-widest font-sans cursor-pointer"
                >
                  Book Another Arrangement
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
