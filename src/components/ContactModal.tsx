import React, { useState } from 'react';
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
  const [subject, setSubject] = useState('Hair Inquiry / Custom Wig');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  if (!isContactOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setSent(true);
    addToast({
      title: 'Message Sent Successfully',
      message: 'Thank you for reaching out to Stylux Arena! We will respond within 24 hours.',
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
      <div className="bg-white text-slate-900 w-full max-w-2xl rounded-3xl shadow-2xl border border-pink-200 flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 max-h-[92vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-[#ff1379] via-[#ff4396] to-pink-500 border-b border-pink-300 px-6 py-4.5 text-white flex items-center justify-between shrink-0 shadow-md">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white/20 backdrop-blur-md rounded-2xl text-white shadow-md">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-white uppercase flex items-center gap-2">
                <span>Contact Stylux Arena</span>
                <Sparkles className="w-4 h-4 text-yellow-300" />
              </h2>
              <p className="text-xs text-pink-100 font-medium">
                Salon visits, custom wigs, wholesale inquiries & client support
              </p>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-1.5 text-white hover:bg-white/20 rounded-xl transition-colors cursor-pointer"
            aria-label="Close contact modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-[#fff8fa]">
          {sent ? (
            <div className="text-center py-8 space-y-4 max-w-sm mx-auto">
              <div className="w-16 h-16 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mx-auto border-2 border-pink-300 shadow-lg shadow-pink-500/20 animate-bounce">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-slate-900 uppercase">
                Message Received! ✨
              </h3>
              <p className="text-xs text-slate-600">
                Thank you for contacting Stylux Arena. A confirmation has been sent to <strong className="text-pink-600 font-bold">{email}</strong>. Our salon team will get back to you shortly.
              </p>
              <button
                onClick={handleClose}
                className="mt-4 px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white font-extrabold rounded-2xl text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer"
              >
                Back to Shopping
              </button>
            </div>
          ) : (
            <>
              {/* Studio Info Quick Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-white p-3.5 rounded-2xl border border-pink-200 flex items-start gap-2.5 text-xs shadow-xs">
                  <MapPin className="w-4 h-4 text-pink-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900">Studio Location</h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">142 Luxury Lane, Suite 400, NY</p>
                  </div>
                </div>

                <div className="bg-white p-3.5 rounded-2xl border border-pink-200 flex items-start gap-2.5 text-xs shadow-xs">
                  <Phone className="w-4 h-4 text-pink-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900">Direct Phone</h4>
                    <p className="text-[11px] text-slate-500 mt-0.5 font-mono font-bold">+1 (800) 555-GLOW</p>
                  </div>
                </div>

                <div className="bg-white p-3.5 rounded-2xl border border-pink-200 flex items-start gap-2.5 text-xs shadow-xs">
                  <Clock className="w-4 h-4 text-pink-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900">Salon Hours</h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">Mon - Sat: 9:00 AM - 7:00 PM</p>
                  </div>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="bg-white p-5 rounded-2xl border border-pink-200 space-y-3.5 shadow-sm">
                <h3 className="text-xs font-black uppercase tracking-wider text-pink-600 border-b border-pink-100 pb-2.5">
                  Send Us a Direct Message
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jessica Smith"
                      className="w-full bg-pink-50/40 border border-pink-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-pink-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jessica@example.com"
                      className="w-full bg-pink-50/40 border border-pink-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-pink-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Subject / Topic
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-pink-50/40 border border-pink-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-pink-500 font-medium"
                  >
                    <option value="Hair Inquiry / Custom Wig">Hair Inquiry / Custom Wig</option>
                    <option value="Salon Appointment Question">Salon Appointment Question</option>
                    <option value="Jewelry & Perfume Inquiry">Jewelry & Perfume Inquiry</option>
                    <option value="Order Tracking & Shipping">Order Tracking & Shipping</option>
                    <option value="Wholesale & Collaborations">Wholesale & Collaborations</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Your Message *
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about the hair length, lace type, or custom service you need..."
                    className="w-full bg-pink-50/40 border border-pink-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-pink-500 resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 hover:from-pink-600 hover:to-rose-700 text-white font-extrabold py-3.5 rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all shadow-lg shadow-pink-500/25 active:scale-98"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message to Team</span>
                </button>
              </form>
            </>
          )}
        </div>

      </div>
    </div>
  );
};
