import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import {
  X,
  Phone,
  MapPin,
  Clock,
  Sparkles,
  Send,
  MessageCircle,
  CheckCircle,
} from 'lucide-react';

export const ContactModal: React.FC = () => {
  const { isContactOpen, setIsContactOpen, addToast } = useShop();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Bespoke Salon & Atelier Consultation');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  if (!isContactOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setSent(true);
    addToast({
      title: 'Concierge Inquiry Dispatched',
      message: 'Thank you for contacting Stylux Arena Atelier. Our concierge will reply promptly.',
      type: 'success',
    });
  };

  const handleClose = () => {
    setIsContactOpen(false);
    setSent(false);
  };

  return (
    <AnimatePresence>
      <div
        id="contact-modal-overlay"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 bg-[#0b0b0e]/80 backdrop-blur-md cursor-pointer"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 15 }}
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          className="theme-dark relative bg-[#141418]/90 backdrop-blur-2xl text-[#FAF7F2] w-full max-w-2xl shadow-[0_24px_64px_rgba(0,0,0,0.7)] border border-white/20 flex flex-col overflow-hidden max-h-[92vh] z-10"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-white/[0.02] border-b border-white/10 px-6 py-5 text-[#FAF7F2] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 border border-[#d4af37]/40 flex items-center justify-center bg-white/[0.05] text-[#d4af37] backdrop-blur-sm">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-headline text-base text-[#FAF7F2] uppercase tracking-wider font-normal flex items-center gap-2">
                  <span>Concierge &amp; Private Atelier Inquiries</span>
                </h2>
                <p className="text-[11px] text-[#a8a192] font-light">
                  Salon appointments, private penthouse fittings &amp; horological appraisals
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="p-1 text-[#a8a192] hover:text-[#FAF7F2] transition-colors cursor-pointer"
              aria-label="Close contact modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-white/[0.01]">
            {sent ? (
              <div className="text-center py-8 space-y-4 max-w-sm mx-auto">
                <div className="w-16 h-16 bg-white/[0.05] text-[#d4af37] border border-[#d4af37] flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="font-headline text-xl text-[#FAF7F2] font-normal uppercase">
                  Inquiry Dispatched
                </h3>
                <p className="text-xs text-[#a8a192] font-light leading-relaxed">
                  Our private client concierge will review your request and get in touch within two hours.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-6 py-2.5 bg-[#d4af37] text-[#121216] font-semibold text-xs uppercase tracking-widest hover:bg-[#e5c158] transition-colors cursor-pointer shadow-lg"
                >
                  Return to Atelier
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Contact Info Pills */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3.5 bg-white/[0.035] backdrop-blur-md border border-white/10 space-y-1">
                    <div className="flex items-center gap-2 text-[#d4af37] font-semibold uppercase text-[10px] tracking-wider">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Address</span>
                    </div>
                    <p className="text-xs text-[#FAF7F2] font-light">742 Luxury Boulevard, Fashion District</p>
                  </div>

                  <div className="p-3.5 bg-white/[0.035] backdrop-blur-md border border-white/10 space-y-1">
                    <div className="flex items-center gap-2 text-[#d4af37] font-semibold uppercase text-[10px] tracking-wider">
                      <Phone className="w-3.5 h-3.5" />
                      <span>Concierge Direct</span>
                    </div>
                    <p className="text-xs text-[#FAF7F2] font-light">+1 (800) 789-5898</p>
                  </div>

                  <div className="p-3.5 bg-white/[0.035] backdrop-blur-md border border-white/10 space-y-1">
                    <div className="flex items-center gap-2 text-[#d4af37] font-semibold uppercase text-[10px] tracking-wider">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Atelier Hours</span>
                    </div>
                    <p className="text-xs text-[#FAF7F2] font-light">Mon-Sat: 10AM - 9PM</p>
                  </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#a8a192] mb-1 font-light">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Lady Vivienne Grey"
                        required
                        className="w-full bg-white/[0.04] backdrop-blur-md border border-white/10 text-xs text-[#FAF7F2] p-2.5 focus:outline-none focus:border-[#d4af37] placeholder:text-[#a8a192]/50"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#a8a192] mb-1 font-light">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="concierge@patron.com"
                        required
                        className="w-full bg-white/[0.04] backdrop-blur-md border border-white/10 text-xs text-[#FAF7F2] p-2.5 focus:outline-none focus:border-[#d4af37] placeholder:text-[#a8a192]/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#a8a192] mb-1 font-light">
                      Subject
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-white/[0.04] backdrop-blur-md border border-white/10 text-xs text-[#FAF7F2] p-2.5 focus:outline-none focus:border-[#d4af37] cursor-pointer"
                    >
                      <option value="Bespoke Salon & Atelier Consultation" className="bg-[#17171d]">Bespoke Salon &amp; Atelier Consultation</option>
                      <option value="Private Fashion Fitting Suite" className="bg-[#17171d]">Private Fashion Fitting Suite</option>
                      <option value="Fine Jewelry & Swiss Timepiece Viewing" className="bg-[#17171d]">Fine Jewelry &amp; Swiss Timepiece Viewing</option>
                      <option value="Custom Order & Delivery Inquiry" className="bg-[#17171d]">Custom Order &amp; Delivery Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#a8a192] mb-1 font-light">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Please detail your request or preferred consultation date..."
                      required
                      className="w-full bg-white/[0.04] backdrop-blur-md border border-white/10 text-xs text-[#FAF7F2] p-2.5 focus:outline-none focus:border-[#d4af37] placeholder:text-[#a8a192]/50"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-semibold text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                  >
                    <span>Transmit Message</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
