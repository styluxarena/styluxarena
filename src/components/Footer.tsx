import React from 'react';
import { useShop } from '../context/ShopContext';
import {
  MapPin,
  Clock,
  Phone,
  Calendar,
  MessageCircle,
  Package,
  Gift,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export const Footer: React.FC = () => {
  const {
    setIsPolicyOpen,
    openBooking,
    setIsContactOpen,
    setIsOrdersOpen,
    setIsGiftCardsOpen,
    navigateTo,
  } = useShop();

  return (
    <footer className="theme-dark w-full bg-[#0b0b0e] border-t border-white/10 text-white/80 pb-24 md:pb-0">
      <div className="w-full px-4 sm:px-6 lg:px-16 py-12 sm:py-14 max-w-[1440px] mx-auto">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-white/10">
          {/* Column 1: Brand & Address (5 cols) */}
          <div className="lg:col-span-5 flex flex-col space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full border border-[#d4af37]/40 flex items-center justify-center p-1.5 bg-white/[0.04]">
                <img src="/stylux-logo.png" alt="Stylux Arena" loading="lazy" decoding="async" className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-headline tracking-[0.18em] uppercase font-bold text-white text-sm">
                  STYLUX ARENA
                </span>
                <span className="text-[9px] tracking-[0.28em] uppercase text-[#d4af37] mt-0.5">
                  Life · Style · Refinement
                </span>
              </div>
            </div>
            <p className="text-xs text-white/75 leading-relaxed max-w-md font-light">
              A hairdressing salon and lifestyle boutique for hair styling, wig installs, fine jewelry, watches, and clothing.
            </p>

            <div className="pt-2 space-y-2 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-[#d4af37] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[#d4af37] font-semibold uppercase tracking-wider block text-[10px] mb-0.5">
                    Salon &amp; Boutique
                  </span>
                  <span className="text-white/95 font-normal">Stylux Arena Flagship Studio, Lagos</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <Phone className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                <span className="text-white/75 font-mono text-[11px]">
                  WhatsApp: <strong className="text-white font-medium">+234 703 034 3722</strong>
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Hours & Directory (4 cols) */}
          <div className="lg:col-span-4 flex flex-col space-y-4">
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-[#d4af37]" />
              <span className="text-xs uppercase tracking-widest text-white font-semibold">
                Store &amp; Salon Hours
              </span>
            </div>

            <div className="text-xs space-y-2 text-white/75">
              <div className="flex justify-between border-b border-white/10 pb-1.5 max-w-sm">
                <span className="font-light">Monday – Saturday:</span>
                <span className="text-white font-medium font-mono text-[11px]">10:00 AM – 9:00 PM</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-1.5 max-w-sm">
                <span className="font-light">Sunday:</span>
                <span className="text-white font-medium font-mono text-[11px]">12:00 PM – 6:00 PM</span>
              </div>
              <div className="flex justify-between pb-1 max-w-sm">
                <span className="font-light">Private Fittings:</span>
                <span className="text-[#d4af37] font-medium text-[11px]">By Reservation</span>
              </div>
            </div>

            <div className="p-3 bg-white/[0.04] border border-white/15 space-y-1 text-[11px] rounded-xl">
              <span className="text-[#d4af37] uppercase tracking-wider font-semibold block text-[10px]">
                Building Directory
              </span>
              <p className="text-white/80 font-light">
                Floor 1: Hair &amp; Barbering &bull; Floor 2: Clothing &amp; Bags &bull; Floor 3: Fine Jewelry
              </p>
            </div>
          </div>

          {/* Column 3: Quick Links (3 cols) */}
          <div className="lg:col-span-3 flex flex-col space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" />
              <span className="text-xs uppercase tracking-widest text-white font-semibold">
                Quick Links
              </span>
            </div>

            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('portfolio')}
                  className="flex items-center gap-2 text-white/80 hover:text-[#d4af37] transition-colors cursor-pointer group text-left"
                >
                  <Sparkles className="w-3 h-3 text-[#d4af37] group-hover:scale-110 transition-transform" />
                  <span>About Stylux Arena</span>
                </button>
              </li>
              <li>
                <a
                  href={`https://wa.me/2347030343722?text=${encodeURIComponent('Hello Stylux Arena! I would like to book a hair session.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/80 hover:text-[#d4af37] transition-colors cursor-pointer group text-left"
                >
                  <Calendar className="w-3 h-3 text-[#d4af37] group-hover:scale-110 transition-transform" />
                  <span>Book a Session</span>
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setIsContactOpen(true)}
                  className="flex items-center gap-2 text-white/80 hover:text-[#d4af37] transition-colors cursor-pointer group text-left"
                >
                  <MessageCircle className="w-3 h-3 text-[#d4af37] group-hover:scale-110 transition-transform" />
                  <span>Contact Us</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setIsOrdersOpen(true)}
                  className="flex items-center gap-2 text-white/80 hover:text-[#d4af37] transition-colors cursor-pointer group text-left"
                >
                  <Package className="w-3 h-3 text-[#d4af37] group-hover:scale-110 transition-transform" />
                  <span>Track an Order</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setIsGiftCardsOpen(true)}
                  className="flex items-center gap-2 text-white/80 hover:text-[#d4af37] transition-colors cursor-pointer group text-left"
                >
                  <Gift className="w-3 h-3 text-[#d4af37] group-hover:scale-110 transition-transform" />
                  <span>Gift Cards</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Legal, Policies & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/75">
          <p className="font-light">
            © {new Date().getFullYear()} Stylux Arena. All rights reserved.
            <span className="font-mono text-white/50 text-[10px] ml-2">v1.0.0</span>
          </p>
          <div className="flex items-center gap-6 uppercase tracking-wider text-[11px]">
            <button
              type="button"
              onClick={() => setIsPolicyOpen(true)}
              className="hover:text-[#d4af37] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setIsPolicyOpen(true)}
              className="hover:text-[#d4af37] transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => setIsPolicyOpen(true)}
              className="hover:text-[#d4af37] transition-colors cursor-pointer"
            >
              Shipping &amp; Returns
            </button>
            <button
              type="button"
              onClick={() => navigateTo('admin')}
              className="hover:text-[#d4af37] transition-colors cursor-pointer"
            >
              Admin
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
