import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TABLE_BOOKINGS } from '../data';
import { TableBooking } from '../types';
import { Calendar, Users, Award, ShieldCheck, HelpCircle } from 'lucide-react';

export default function ChefTable() {
  const [selectedTableId, setSelectedTableId] = useState<string>('t1');
  const [selectedDate, setSelectedDate] = useState<number>(new Date().getDate() + 1); // default tomorrow
  const [selectedTime, setSelectedTime] = useState<string>('20:00');
  const [guestsCount, setGuestsCount] = useState<number>(2);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const selectedTable = TABLE_BOOKINGS.find((t) => t.tableId === selectedTableId) || TABLE_BOOKINGS[0];

  // Simulated gorgeous calendar dates (next 7 days starting from tomorrow)
  const calendarData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + 1 + i);
    return {
      dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNumber: d.getDate(),
      month: d.toLocaleDateString('en-US', { month: 'short' }),
      fullDate: d,
    };
  });

  const availableTimes = ['18:00', '19:30', '20:00', '21:30'];

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingConfirmed(true);
  };

  return (
    <section
      id="chefs-table-section"
      className="relative min-h-screen w-full bg-[#030303] py-24 md:py-32 px-6 md:px-12 overflow-hidden border-b border-gold-500/10"
    >
      <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[70vw] h-[50vh] rounded-full bg-gold-950/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Title */}
        <div className="text-center mb-16 md:mb-20 flex flex-col items-center">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[10px] md:text-xs uppercase tracking-[0.5em] text-[#C5A059] font-sans font-medium">
              Private Dining
            </span>
            <span className="h-px w-16 bg-[#C5A059]/40" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-[72px] leading-[0.85] font-serif text-[#E6E1D6] uppercase tracking-tighter font-light">
            Chef’s Table <br />
            <span className="font-normal italic text-shine">Experience</span>
          </h2>
          <p className="text-xs text-white/50 font-sans max-w-lg mt-8 tracking-[0.3em] uppercase leading-relaxed font-light">
            Map your position at the apex of culinary artistry. Real-time interactive seat selection.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT: 3D Perspective Virtual Seating Map (Vector Graphic Room Visualizer) */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="border border-gold-500/20 bg-black/50 rounded-2xl p-6 md:p-8 relative overflow-hidden backdrop-blur-md">
              <span className="text-[10px] text-[#C5A059] font-sans tracking-[0.25em] uppercase block mb-6 font-semibold">
                Interactive Perspective floor plan
              </span>
              
              {/* Virtual Stage Box with 3D Perspective properties */}
              <div
                className="relative h-80 w-full bg-[#070707] border border-white/5 rounded-2xl flex flex-col justify-between p-6 perspective-[800px] overflow-hidden"
              >
                {/* Simulated Culinary Hearth at top of Stage */}
                <div className="absolute top-0 inset-x-0 h-10 bg-gradient-to-b from-orange-950/20 to-transparent flex items-center justify-center border-b border-orange-500/10">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
                    <span className="text-[9px] uppercase tracking-[0.3em] text-orange-400 font-sans font-medium">
                      THE KITCHEN HEARTH & PASS
                    </span>
                  </div>
                </div>

                {/* Perspective seating grid */}
                <div
                  className="w-full h-full pt-12 transform preserve-3d rotate-x-[24deg] translate-z-10 flex items-center justify-around"
                >
                  {TABLE_BOOKINGS.map((table) => {
                    const isSelected = selectedTableId === table.tableId;
                    return (
                      <button
                        key={table.tableId}
                        onClick={() => setSelectedTableId(table.tableId)}
                        className={`relative flex flex-col items-center justify-center transition-all duration-500 transform ${
                          isSelected
                            ? 'scale-110 -translate-y-2'
                            : 'hover:scale-105 hover:-translate-y-1'
                        }`}
                        id={`map-table-${table.tableId}`}
                      >
                        {/* Selected gold aura */}
                        {isSelected && (
                          <div className="absolute inset-x-12 -inset-y-4 bg-gold-400/15 rounded-full blur-md animate-pulse" />
                        )}

                        {/* Interactive Table representation */}
                        <div
                          className={`h-16 w-16 md:h-20 md:w-20 rounded-full border flex items-center justify-center shadow-lg transition-all duration-500 ${
                            isSelected
                              ? 'bg-gold-500/20 border-gold-400 text-white shadow-[0_0_20px_rgba(197,168,128,0.4)]'
                              : 'bg-black/80 border-white/10 text-gray-500 hover:border-gold-500/50 hover:text-gold-400'
                          }`}
                        >
                          <div className="text-center">
                            <span className="text-[10px] block font-sans tracking-wider uppercase">
                              {table.tier === 'Chef\'s Hearth' ? 'Hearth' : table.tier === 'Sommelier Table' ? 'Cellar' : 'Vault'}
                            </span>
                            <span className="text-[9px] block text-gold-500 font-semibold uppercase font-sans mt-0.5">
                              T-{table.tableId.toUpperCase()}
                            </span>
                          </div>
                        </div>

                        {/* Chairs clustered symmetrically around table */}
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 h-4 w-4 rounded-sm bg-neutral-900 border border-white/10" />
                        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 h-4 w-4 rounded-sm bg-neutral-900 border border-white/10" />
                        {table.capacity >= 4 && (
                          <>
                            <div className="absolute -left-3 top-1/2 -translate-y-1/2 h-4 w-4 rounded-sm bg-neutral-900 border border-white/10" />
                            <div className="absolute -right-3 top-1/2 -translate-y-1/2 h-4 w-4 rounded-sm bg-neutral-900 border border-white/10" />
                          </>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Wine Room label at bottom */}
                <div className="absolute bottom-3 right-6 flex items-center gap-1.5 opacity-40">
                  <span className="text-[8px] tracking-[0.25em] font-sans uppercase">Wine Reserve</span>
                </div>
              </div>

              {/* Seating legend */}
              <div className="flex justify-around items-center mt-6 text-[10px] uppercase tracking-widest text-gray-500">
                <span className="flex items-center gap-1.5 font-sans">
                  <span className="h-2 w-2 rounded-full bg-gold-500/30 border border-gold-400" />
                  Selected
                </span>
                <span className="flex items-center gap-1.5 font-sans">
                  <span className="h-2 w-2 rounded-full bg-black border border-white/10" />
                  Available
                </span>
                <span className="flex items-center gap-1.5 font-sans">
                  <span className="h-2 w-2 rounded-full bg-red-950/30 border border-red-500/20" />
                  Reserved
                </span>
              </div>
            </div>

            {/* Table Details Box */}
            <div className="mt-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedTable.tableId}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-gold-500/10 pb-2">
                    <h3 className="font-serif text-2xl text-gold-400">{selectedTable.name}</h3>
                    <span className="text-xs uppercase tracking-widest border border-gold-500/30 px-3 py-1 bg-gold-950/20 text-gold-300">
                      {selectedTable.tier}
                    </span>
                  </div>

                  <p className="text-sm font-serif italic text-gray-300 leading-relaxed">
                    {selectedTable.description}
                  </p>

                  <div className="pt-4">
                    <h4 className="text-xs uppercase tracking-wider text-white font-sans font-bold mb-3">
                      Exclusive Patron Perks Included:
                    </h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {selectedTable.perks.map((perk, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-gray-400">
                          <ShieldCheck className="h-4 w-4 text-gold-500 shrink-0" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT: Calendar & Scheduling Panel */}
          <div className="lg:col-span-6">
            <div className="border border-gold-500/20 bg-black/50 rounded-2xl p-6 md:p-8 backdrop-blur-md relative">
              <span className="text-[10px] text-[#C5A059] font-sans tracking-[0.25em] uppercase block mb-6 font-semibold">
                Bespoke Booking Ledger
              </span>

              {/* Conditional Success Reveal */}
              <AnimatePresence mode="wait">
                {!bookingConfirmed ? (
                  <motion.form key="booking-form" onSubmit={handleBooking} className="space-y-6">
                    {/* Animated custom interactive calendar dates */}
                    <div>
                      <label className="text-xs uppercase tracking-wider text-gray-400 block mb-3 font-sans">
                        1. Select Calendar Date
                      </label>
                      <div className="grid grid-cols-7 gap-2">
                        {calendarData.map((d, index) => {
                          const isSel = selectedDate === d.dayNumber;
                          return (
                            <button
                              key={index}
                              type="button"
                              onClick={() => setSelectedDate(d.dayNumber)}
                              className={`py-3 rounded-sm flex flex-col items-center justify-center border transition-all duration-300 group cursor-pointer ${
                                isSel
                                  ? 'bg-gold-500 border-gold-400 text-black font-semibold'
                                  : 'bg-[#080808] border-white/5 text-gray-400 hover:border-gold-500/40 hover:text-white'
                              }`}
                            >
                              <span className="text-[8px] uppercase tracking-widest">{d.dayName}</span>
                              <span className="text-sm font-serif my-1 font-bold">{d.dayNumber}</span>
                              <span className="text-[8px] uppercase tracking-widest">{d.month}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Time Select Grid */}
                    <div>
                      <label className="text-xs uppercase tracking-wider text-gray-400 block mb-3 font-sans">
                        2. Select Atmosphere Time
                      </label>
                      <div className="grid grid-cols-4 gap-3">
                        {availableTimes.map((t) => {
                          const isSelOpen = selectedTime === t;
                          return (
                            <button
                              key={t}
                              type="button"
                              onClick={() => setSelectedTime(t)}
                              className={`py-2 rounded-sm border text-xs tracking-wider uppercase font-sans font-medium transition-all duration-300 cursor-pointer ${
                                isSelOpen
                                  ? 'bg-gold-500 border-gold-400 text-black'
                                  : 'bg-[#080808] border-white/5 text-gray-400 hover:border-gold-500/40 hover:text-white'
                              }`}
                            >
                              {t}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Host & Patron count */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs uppercase tracking-wider text-gray-400 block mb-2 font-sans">
                          3. Guest Party Size
                        </label>
                        <select
                          value={guestsCount}
                          onChange={(e) => setGuestsCount(Number(e.target.value))}
                          className="w-full bg-[#080808] border border-white/5 rounded-sm p-3 text-xs tracking-wider uppercase font-sans text-gold-300 focus:outline-none focus:border-gold-500"
                        >
                          <option value="1">1 Honored Guest</option>
                          <option value="2">2 Honored Guests</option>
                          <option value="3">3 Honored Guests</option>
                          <option value="4">4 Honored Guests</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-xs uppercase tracking-wider text-gray-400 block mb-2 font-sans">
                          4. Phone Link
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+1 (555) 000-0000"
                          className="w-full bg-[#080808] border border-white/5 rounded-sm p-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-gold-500"
                        />
                      </div>
                    </div>

                    {/* Personal contact */}
                    <div>
                      <label className="text-xs uppercase tracking-wider text-gray-400 block mb-2 font-sans">
                        5. Primary Patron Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="ALEXIS STERLING"
                        className="w-full bg-[#080808] border border-white/5 rounded-sm p-3 text-xs text-white placeholder-gray-600 tracking-widest uppercase focus:outline-none focus:border-gold-500"
                      />
                    </div>

                    {/* Interactive Terms badge */}
                    <div className="bg-gold-500/5 border border-gold-500/10 p-4 rounded-sm flex gap-3">
                      <Award className="h-5 w-5 text-gold-500 shrink-0" />
                      <p className="text-[10px] text-gray-400 leading-normal font-sans tracking-wide">
                        Deposits of $100 per guest are fully transferable or refundable if rescheduled 72 hours prior to your seating.
                      </p>
                    </div>

                    {/* Submit Booking */}
                    <button
                      type="submit"
                      data-hover-glow
                      className="w-full bg-[#C5A059] hover:bg-[#C5A059]/85 text-black py-4 rounded-full uppercase tracking-[0.25em] text-xs font-sans font-bold transition-all duration-300 cursor-pointer shadow-[0_4px_20px_rgba(197,168,128,0.2)]"
                    >
                      Process Sanctuary Seating
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-card"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: 'spring', damping: 25 }}
                    className="text-center py-12 space-y-6 flex flex-col items-center"
                  >
                    <div className="h-16 w-16 rounded-full bg-gold-400/20 border border-gold-400 flex items-center justify-center text-gold-400 mb-2">
                      <ShieldCheck className="h-8 w-8" />
                    </div>

                    <h3 className="font-serif text-3xl text-white tracking-wide">Booking Confirmed</h3>
                    
                    <p className="text-xs text-gray-400 max-w-sm tracking-wide leading-relaxed font-sans mt-2">
                      The ledger is written. A seat has been reserved under your signature at{' '}
                      <span className="text-gold-300 font-semibold">{selectedTable.name}</span> for{' '}
                      <span className="text-gold-300 font-semibold">{selectedDate} June</span> at{' '}
                      <span className="text-gold-300 font-semibold">{selectedTime}</span>.
                    </p>

                    <div className="border border-white/5 bg-[#080808] p-4 rounded-sm w-full max-w-sm text-left text-xs space-y-2">
                      <div className="flex justify-between border-b border-white/5 pb-1">
                        <span className="text-gray-500 uppercase tracking-widest font-sans">Seating</span>
                        <span className="text-white font-serif">{selectedTable.name}</span>
                      </div>
                      <div className="flex justify-between border-b border-white/5 pb-1">
                        <span className="text-gray-500 uppercase tracking-widest font-sans">Tiers</span>
                        <span className="text-gold-400 font-sans">{selectedTable.tier}</span>
                      </div>
                      <div className="flex justify-between border-b border-white/5 pb-1">
                        <span className="text-gray-500 uppercase tracking-widest font-sans">Patrons</span>
                        <span className="text-white font-serif">{guestsCount} Guests</span>
                      </div>
                    </div>

                    <button
                      onClick={() => setBookingConfirmed(false)}
                      className="px-6 py-2 border border-gold-500/20 text-gold-500 font-sans tracking-widest uppercase text-[10px] hover:border-gold-500 hover:text-white transition-all cursor-pointer"
                    >
                      Revise Reservation
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
