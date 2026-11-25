import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import {
  X,
  Calendar,
  Check,
  User,
  Phone,
  Mail,
  Clock,
  Sparkles,
} from 'lucide-react';

export const BookingModal: React.FC = () => {
  const {
    isBookingOpen,
    setIsBookingOpen,
    bookingDept,
    setBookingDept,
    bookingStyle,
    setBookingStyle,
    bookAppointment,
    addToast,
    user,
  } = useShop();

  const [activeDept, setActiveDept] = useState<'I' | 'II' | 'III'>('I');
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [selectedTime, setSelectedTime] = useState<string>('02:00 PM – Afternoon Salon');
  const [patronName, setPatronName] = useState(user?.name || '');
  const [patronContact, setPatronContact] = useState(user?.email || '');
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [confirmedSummary, setConfirmedSummary] = useState('');

  // Sync when bookingDept changes from an external trigger
  useEffect(() => {
    if (bookingDept) {
      setActiveDept(bookingDept);
    }
  }, [bookingDept, isBookingOpen]);

  if (!isBookingOpen) return null;

  const deptMeta = {
    I: {
      title: 'Department I: Salon & Grooming',
      specialists: 'Matteo Vance / Hélène Rousseau',
      level: 'Level 1 Atelier',
    },
    II: {
      title: 'Department II: Fashion Boutique',
      specialists: 'Milanese Tailoring Specialist',
      level: 'Level 2 Gallery',
    },
    III: {
      title: 'Department III: Fine Jewelry & Horology',
      specialists: 'Thierry Laurent',
      level: 'The Vault',
    },
  };

  const handleClose = () => {
    setIsBookingOpen(false);
    setIsConfirmed(false);
    setBookingDept(null);
    setBookingStyle(null);
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patronName.trim() || !patronContact.trim()) {
      addToast({
        title: 'Missing Patron Information',
        message: 'Please provide your full name and direct contact.',
        type: 'warning',
      });
      return;
    }

    const currentDeptInfo = deptMeta[activeDept];
    const resolvedServiceName = bookingStyle
      ? `${bookingStyle} (${currentDeptInfo.title})`
      : currentDeptInfo.title;
    bookAppointment({
      serviceId: `atelier-${activeDept.toLowerCase()}`,
      serviceName: resolvedServiceName,
      servicePrice: 0,
      depositPaid: 0,
      clientName: patronName.trim(),
      clientEmail: patronContact.includes('@') ? patronContact.trim() : 'concierge@patron.com',
      clientPhone: !patronContact.includes('@') ? patronContact.trim() : '+1 (800) 789-5898',
      date: selectedDate,
      timeSlot: selectedTime,
      stylist: currentDeptInfo.specialists,
      notes: bookingStyle
        ? `Requested style: ${bookingStyle} — ${currentDeptInfo.title} (${currentDeptInfo.level})`
        : `Atelier consultation for ${currentDeptInfo.title} (${currentDeptInfo.level})`,
    });

    setConfirmedSummary(
      `Reserved for ${patronName.trim()} under ${resolvedServiceName} on ${selectedDate} (${selectedTime}). Confirmation dispatched.`
    );
    setIsConfirmed(true);
    addToast({
      title: 'Appointment Registered',
      message: `Your booking for ${resolvedServiceName} has been recorded.`,
      type: 'success',
    });
  };

  const resetForm = () => {
    setIsConfirmed(false);
    setPatronName(user?.name || '');
    setPatronContact(user?.email || '');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
        {/* Dark Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={handleClose}
          className="fixed inset-0 bg-[#0b0b0e]/80 backdrop-blur-md cursor-pointer"
        />

        {/* Slide-over Drawer Panel */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          className="theme-dark relative w-screen max-w-md bg-[#141418]/90 backdrop-blur-2xl border-l border-white/15 shadow-[0_24px_64px_rgba(0,0,0,0.7)] flex flex-col justify-between h-full z-10 text-[#FAF7F2]"
        >
          {/* Drawer Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between shrink-0 bg-white/[0.02]">
            <div className="flex items-center gap-2.5">
              <Calendar className="w-5 h-5 text-[#d4af37]" />
              <span className="font-headline text-lg text-[#FAF7F2] font-normal">
                Book Private Appointment
              </span>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="text-[#a8a192] hover:text-[#FAF7F2] p-1 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {!isConfirmed ? (
            <form onSubmit={handleConfirm} className="flex flex-col flex-grow overflow-hidden">
              {/* Drawer Content */}
              <div className="p-6 overflow-y-auto space-y-6 flex-grow">
                {bookingStyle && (
                  <div className="p-3.5 rounded-xl bg-[#d4af37]/12 border border-[#d4af37]/40 flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#d4af37] font-semibold block">
                        Selected Look
                      </span>
                      <p className="text-sm font-semibold text-[#FAF7F2] mt-0.5">
                        {bookingStyle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBookingStyle(null)}
                      className="text-[10px] uppercase tracking-wider text-[#a8a192] hover:text-[#FAF7F2] cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                )}

                {/* 1. Select Department */}
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#d4af37] font-semibold mb-2">
                    1. Select Department
                  </label>
                  <div className="space-y-2">
                    {/* Dept I */}
                    <label
                      className={`flex items-center justify-between p-3.5 backdrop-blur-md border cursor-pointer transition-all ${
                        activeDept === 'I'
                          ? 'bg-white/[0.08] border-[#d4af37] shadow-sm'
                          : 'bg-white/[0.035] border-white/10 hover:border-[#d4af37]/50 hover:bg-white/[0.06]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="drawer-dept"
                          checked={activeDept === 'I'}
                          onChange={() => setActiveDept('I')}
                          className="accent-[#d4af37] w-4 h-4 cursor-pointer"
                        />
                        <span className="text-xs uppercase tracking-wider text-[#FAF7F2] font-medium">
                          Dept I: Salon &amp; Grooming
                        </span>
                      </div>
                      <span className="text-[11px] text-[#a8a192] font-light">Matteo / Hélène</span>
                    </label>

                    {/* Dept II */}
                    <label
                      className={`flex items-center justify-between p-3.5 backdrop-blur-md border cursor-pointer transition-all ${
                        activeDept === 'II'
                          ? 'bg-white/[0.08] border-[#d4af37] shadow-sm'
                          : 'bg-white/[0.035] border-white/10 hover:border-[#d4af37]/50 hover:bg-white/[0.06]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="drawer-dept"
                          checked={activeDept === 'II'}
                          onChange={() => setActiveDept('II')}
                          className="accent-[#d4af37] w-4 h-4 cursor-pointer"
                        />
                        <span className="text-xs uppercase tracking-wider text-[#FAF7F2] font-medium">
                          Dept II: Fashion Boutique
                        </span>
                      </div>
                      <span className="text-[11px] text-[#a8a192] font-light">Fitting Gallery</span>
                    </label>

                    {/* Dept III */}
                    <label
                      className={`flex items-center justify-between p-3.5 backdrop-blur-md border cursor-pointer transition-all ${
                        activeDept === 'III'
                          ? 'bg-white/[0.08] border-[#d4af37] shadow-sm'
                          : 'bg-white/[0.035] border-white/10 hover:border-[#d4af37]/50 hover:bg-white/[0.06]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="drawer-dept"
                          checked={activeDept === 'III'}
                          onChange={() => setActiveDept('III')}
                          className="accent-[#d4af37] w-4 h-4 cursor-pointer"
                        />
                        <span className="text-xs uppercase tracking-wider text-[#FAF7F2] font-medium">
                          Dept III: Fine Jewelry
                        </span>
                      </div>
                      <span className="text-[11px] text-[#a8a192] font-light">The Vault</span>
                    </label>
                  </div>
                </div>

                {/* 2. Appointment Date */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#a8a192] mb-2 font-light">
                    2. Appointment Date
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    required
                    className="w-full bg-white/[0.04] backdrop-blur-md border border-white/10 text-[#FAF7F2] p-3 text-sm focus:border-[#d4af37] focus:outline-none"
                  />
                </div>

                {/* 3. Time Slot */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#a8a192] mb-2 font-light">
                    3. Preferred Slot
                  </label>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full bg-white/[0.04] backdrop-blur-md border border-white/10 text-[#FAF7F2] p-3 text-sm focus:border-[#d4af37] focus:outline-none cursor-pointer"
                  >
                    <option value="10:30 AM – Morning Tranquility" className="bg-[#17171d]">10:30 AM – Morning Tranquility</option>
                    <option value="02:00 PM – Afternoon Salon" className="bg-[#17171d]">02:00 PM – Afternoon Salon</option>
                    <option value="04:30 PM – Private Suite Viewing" className="bg-[#17171d]">04:30 PM – Private Suite Viewing</option>
                    <option value="07:00 PM – Twilight Fitting" className="bg-[#17171d]">07:00 PM – Twilight Fitting</option>
                  </select>
                </div>

                {/* 4. Patron Information */}
                <div className="space-y-3">
                  <label className="block text-xs uppercase tracking-widest text-[#d4af37] font-semibold">
                    4. Patron Information
                  </label>
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={patronName}
                    onChange={(e) => setPatronName(e.target.value)}
                    required
                    className="w-full bg-white/[0.04] backdrop-blur-md border border-white/10 text-[#FAF7F2] p-3 text-sm focus:border-[#d4af37] focus:outline-none placeholder:text-[#a8a192]/50"
                  />
                  <input
                    type="text"
                    placeholder="Email or Direct Telephone"
                    value={patronContact}
                    onChange={(e) => setPatronContact(e.target.value)}
                    required
                    className="w-full bg-white/[0.04] backdrop-blur-md border border-white/10 text-[#FAF7F2] p-3 text-sm focus:border-[#d4af37] focus:outline-none placeholder:text-[#a8a192]/50"
                  />
                </div>
              </div>

              {/* Drawer Footer Action */}
              <div className="p-6 border-t border-white/10 bg-white/[0.02] shrink-0">
                <button
                  type="submit"
                  className="w-full py-4 bg-[#d4af37] text-[#121216] font-semibold text-xs tracking-[0.2em] uppercase hover:bg-[#e5c158] transition-all cursor-pointer shadow-lg"
                >
                  Confirm Reservation
                </button>
              </div>
            </form>
          ) : (
            /* Confirmed View */
            <div className="p-8 flex flex-col items-center justify-center text-center space-y-4 flex-grow">
              <div className="w-14 h-14 bg-white/[0.05] backdrop-blur-md border border-[#d4af37] flex items-center justify-center text-[#d4af37] shadow-md">
                <Check className="w-7 h-7" />
              </div>
              <h3 className="font-headline text-2xl text-[#FAF7F2] font-normal">
                Appointment Confirmed
              </h3>
              <p className="text-sm text-[#a8a192] font-light leading-relaxed max-w-xs">
                {confirmedSummary}
              </p>
              <div className="p-4 bg-white/[0.035] backdrop-blur-md border border-white/10 w-full text-left text-xs space-y-2 mt-4">
                <div className="flex justify-between text-[#a8a192]">
                  <span>Location:</span>
                  <span className="text-[#FAF7F2] font-medium">742 Luxury Boulevard</span>
                </div>
                <div className="flex justify-between text-[#a8a192]">
                  <span>Attire:</span>
                  <span className="text-[#FAF7F2] font-medium">Smart / Elevated Casual</span>
                </div>
                <div className="flex justify-between text-[#a8a192]">
                  <span>Concierge:</span>
                  <span className="text-[#d4af37] font-medium">+1 (800) 789-5898</span>
                </div>
              </div>
              <button
                type="button"
                onClick={resetForm}
                className="mt-6 px-6 py-2.5 bg-white/[0.05] hover:bg-white/[0.1] backdrop-blur-md border border-white/15 text-xs uppercase tracking-widest text-[#FAF7F2] hover:border-[#d4af37] transition-all cursor-pointer"
              >
                Book Another Service
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
