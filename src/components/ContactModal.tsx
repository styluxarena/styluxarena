import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import {
  X,
  Mail,
  Phone,
  MapPin,
  Clock,
  Sparkles,
  Send,
  MessageCircle,
  Instagram,
  CheckCircle,
} from 'lucide-react';

export const ContactModal: React.FC = () => {
  const { isContactOpen, setIsContactOpen, addToast } = useShop();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Hair Inquiry / Custom Wig Request');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  if (!isContactOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setSent(true);
    addToast({
      title: 'Message Dispatched! 💌',
      message: 'June and the client concierge team will respond within 2-4 hours.',
      type: 'success',
    });
  };

  const handleClose = () => {
    setIsContactOpen(false);
    setSent(false);
  };

  return (
    <div
      id="contact-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="bg-white text-slate-900 w-full max-w-2xl rounded-2xl shadow-2xl border border-pink-200 flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 max-h-[92vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-pink-500 via-rose-400 to-pink-600 px-6 py-4 text-white flex items-center justify-between shrink-0 shadow-md">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-white/20 backdrop-blur-md rounded-lg text-white">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest bg-white/20 px-2 py-0.5 rounded-full">
                Enhanced Beauty Concierge
              </span>
              <h2 className="text-base sm:text-lg font-black tracking-tight flex items-center gap-1.5">
                <span>Connect With June & Studio Team</span>
                <Sparkles className="w-4 h-4 text-amber-200" />
              </h2>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-1.5 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
            aria-label="Close contact modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-pink-50/20">
          {sent ? (
            <div className="text-center py-8 space-y-3 max-w-sm mx-auto">
              <div className="w-14 h-14 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mx-auto border-2 border-pink-300">
                <CheckCircle className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-serif-lux">
                Message Received, Gorgeous! 💖
              </h3>
              <p className="text-xs text-slate-600">
                Thank you for reaching out to Enhanced Beauty. We have sent a copy to <strong>{email}</strong> and will get back to you shortly.
              </p>
              <button
                onClick={handleClose}
                className="mt-4 px-6 py-2.5 bg-pink-600 hover:bg-pink-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Back to Boutique
              </button>
            </div>
          ) : (
            <>
              {/* Studio Info Quick Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="bg-white p-3 rounded-xl border border-pink-200 flex items-start gap-2 text-xs">
                  <MapPin className="w-4 h-4 text-pink-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900">VIP Studio</h4>
                    <p className="text-[11px] text-slate-500">Buckhead Atlanta & Lagos Flagship Suite</p>
                  </div>
                </div>

                <div className="bg-white p-3 rounded-xl border border-pink-200 flex items-start gap-2 text-xs">
                  <Phone className="w-4 h-4 text-pink-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900">Direct VIP Line</h4>
                    <p className="text-[11px] text-slate-500">+1 (404) 890-GLAM</p>
                  </div>
                </div>

                <div className="bg-white p-3 rounded-xl border border-pink-200 flex items-start gap-2 text-xs">
                  <Clock className="w-4 h-4 text-pink-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900">Studio Hours</h4>
                    <p className="text-[11px] text-slate-500">Tue - Sat: 9am - 8pm EST</p>
                  </div>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="bg-white p-4 rounded-xl border border-pink-200 space-y-3 shadow-sm">
                <h3 className="text-xs font-bold uppercase tracking-wider text-pink-900 border-b border-pink-100 pb-2">
                  Send Direct Inquiry to June
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full bg-pink-50/30 border border-pink-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-pink-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane@domain.com"
                      className="w-full bg-pink-50/30 border border-pink-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-pink-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Subject
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-pink-50/30 border border-pink-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-pink-500"
                  >
                    <option value="Hair Inquiry / Custom Wig Request">Hair Inquiry / Custom Wig Request</option>
                    <option value="Appointment Booking Question">Appointment Booking Question</option>
                    <option value="Wholesale & Hair Bundle Orders">Wholesale & Hair Bundle Orders</option>
                    <option value="Order Tracking & Logistics">Order Tracking & Logistics</option>
                    <option value="Press & Collaboration">Press & Collaboration</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Message *
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what beauty or hair service you desire..."
                    className="w-full bg-pink-50/30 border border-pink-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-pink-500 resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-bold py-2.5 rounded-xl shadow-md text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Inquiry</span>
                </button>
              </form>
            </>
          )}
        </div>

      </div>
    </div>
  );
};
