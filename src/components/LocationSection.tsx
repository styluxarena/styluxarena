import React from 'react';
import { useShop } from '../context/ShopContext';
import { MapPin, Clock, Phone, Navigation, Calendar } from 'lucide-react';

const WHATSAPP_NUMBER = '2347030343722';

export const LocationSection: React.FC = () => {
  const { theme } = useShop();
  const isLight = theme === 'light';

  return (
    <section
      id="salon-location"
      aria-label="Salon Physical Location"
      className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16 pb-12"
    >
      <div className="liquid-glass rounded-3xl p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Storefront Animated GIF Showcase */}
        <div className="lg:col-span-6">
          <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl aspect-[16/10] bg-black/30">
            <img
              src="/Stylux_area_outside overview_gif.gif"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = '/stylux-storefront.jpg';
              }}
              alt="Stylux Arena Salon & Boutique Exterior"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
            <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[10px] font-mono uppercase tracking-widest text-white">
              <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
              <span>Stylux Arena Studio</span>
            </div>
            <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
              <p className="text-xs font-mono text-[#d4af37] uppercase tracking-wider">Walk-Ins &amp; Appointments</p>
              <p className="text-sm font-semibold">Hair Salon · Jewelry · Fashion Boutique</p>
            </div>
          </div>
        </div>

        {/* Studio Address, Hours & Directions */}
        <div className="lg:col-span-6 space-y-5">
          <div className="space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37] font-semibold block">
              Visit Us In Person
            </span>
            <h3 className="font-headline text-2xl sm:text-4xl font-bold tracking-tight">
              Where to Find Stylux Arena
            </h3>
            <p className={`text-sm leading-relaxed ${isLight ? 'text-black/70' : 'text-white/70'}`}>
              Step into our salon and boutique storefront for wig installations, braiding, hair care, and in-person shopping for fine jewelry, watches, and outfits.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div
              className={`p-4 rounded-2xl border space-y-1.5 ${
                isLight ? 'border-black/10 bg-black/[0.03]' : 'border-white/10 bg-white/[0.04]'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#d4af37]">
                <MapPin className="w-4 h-4" />
                <span>Location</span>
              </div>
              <p className="text-xs sm:text-sm font-medium">Stylux Arena Flagship Studio</p>
              <p className={`text-xs ${isLight ? 'text-black/60' : 'text-white/60'}`}>Lagos, Nigeria</p>
            </div>

            <div
              className={`p-4 rounded-2xl border space-y-1.5 ${
                isLight ? 'border-black/10 bg-black/[0.03]' : 'border-white/10 bg-white/[0.04]'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#d4af37]">
                <Clock className="w-4 h-4" />
                <span>Opening Hours</span>
              </div>
              <p className="text-xs font-mono">Mon – Sat: 10:00 AM – 9:00 PM</p>
              <p className="text-xs font-mono">Sunday: 12:00 PM – 6:00 PM</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-xs font-mono">
            <Phone className="w-4 h-4 text-[#d4af37]" />
            <span className={isLight ? 'text-black/70' : 'text-white/75'}>
              Salon Desk &amp; Directions WhatsApp: <strong>+234 703 034 3722</strong>
            </span>
          </div>

          <div className="pt-1 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                'Hello Stylux Arena! Please send me your exact pin location and available times to visit the salon.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-bold text-xs uppercase tracking-wider shadow-[0_6px_20px_rgba(212,175,55,0.3)] transition-all"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Visit (WhatsApp)</span>
            </a>

            <a
              href="https://maps.google.com/?q=Stylux+Arena+Lagos"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-5 py-3.5 rounded-full border text-xs font-semibold uppercase tracking-wider transition-all ${
                isLight
                  ? 'border-black/15 bg-black/[0.04] hover:bg-black/[0.08] text-[#17161a]'
                  : 'border-white/15 bg-white/[0.05] hover:bg-white/[0.1] text-white'
              }`}
            >
              <Navigation className="w-4 h-4 text-[#d4af37]" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
