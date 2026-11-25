import React from 'react';
import { Clock, Phone, Calendar } from 'lucide-react';

const WHATSAPP_NUMBER = '2347030343722';

export const LocationSection: React.FC = () => {
  return (
    <section
      id="salon-location"
      aria-label="Salon Physical Location"
      className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16 pb-12"
    >
      <div className="theme-dark relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl min-h-[460px] sm:min-h-[500px] flex flex-col justify-between p-5 sm:p-8 lg:p-10 bg-[#0c0c10]">
        {/* Full-Bleed Storefront Photo Background */}
        <img
          src="/stylux-storefront.jpg"
          alt="Stylux Arena Salon & Boutique Exterior"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Multi-Stop Dark Scrim Overlay for Clean Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0f]/95 via-[#0b0b0f]/75 to-[#0b0b0f]/35 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0b0f]/90 via-[#0b0b0f]/55 to-transparent pointer-events-none" />

        {/* Top Badge */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[11px] font-mono uppercase tracking-widest text-white">
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
            <span>Stylux Arena Studio · Lagos</span>
          </div>
        </div>

        {/* Concise Overlay Info + Embedded Google Map */}
        <div className="relative z-10 mt-10 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          {/* Left: Reduced Essential Text & CTAs */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-headline text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              Visit Stylux Arena
            </h3>

            <div className="space-y-1.5 text-xs sm:text-sm text-white/85">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#d4af37] shrink-0" />
                <span>Opening Hours: Mon–Sat 10am–9pm · Sun 12pm–6pm</span>
              </div>
              <div className="flex items-center gap-2 font-mono">
                <Phone className="w-4 h-4 text-[#d4af37] shrink-0" />
                <span>+234 703 034 3722</span>
              </div>
            </div>

            <div className="pt-1 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  'Hello Stylux Arena! Please send me your exact pin location and available times to visit.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-bold text-xs uppercase tracking-wider shadow-[0_6px_20px_rgba(212,175,55,0.35)] transition-all"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Visit</span>
              </a>
            </div>
          </div>

          {/* Right: Embedded Google Map */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden border border-white/20 bg-black/60 backdrop-blur-md shadow-2xl">
              <iframe
                title="Stylux Arena Lagos Location Map"
                src="https://maps.google.com/maps?q=Stylux%20Arena%20Lagos%20Nigeria&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="w-full h-56 sm:h-64 lg:h-72 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
