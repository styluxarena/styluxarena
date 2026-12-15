import React from 'react';
import { Clock, Phone, Calendar } from 'lucide-react';
import { mediaUrl } from '../lib/media';

const WHATSAPP_NUMBER = '2347030343722';

export const LocationSection: React.FC = () => {
  return (
    <section
      id="salon-location"
      aria-label="Salon Physical Location"
      className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16 pb-12"
    >
      <div className="theme-dark relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl min-h-[480px] sm:min-h-[540px] lg:min-h-[580px] flex flex-col justify-between p-5 sm:p-8 lg:p-10 bg-[#0c0c10]">
        {/* Full-Bleed Storefront Photo Background */}
        <img
          src={mediaUrl('branding/stylux-storefront.jpg')}
          alt="Stylux Arena Salon & Boutique Exterior"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Bottom-Focused Scrim Overlay so upper & center storefront image stays clearly visible */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0f]/90 via-[#0b0b0f]/30 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0b0f]/55 via-transparent to-transparent pointer-events-none" />

        {/* Bottom Row: Visit Info + Compact Side Map */}
        <div className="relative z-10 mt-auto pt-28 sm:pt-40 flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-6">
          {/* Left: Essential Text & CTA */}
          <div className="space-y-3.5 max-w-md">
            <h3 className="font-headline text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              Visit Stylux Arena
            </h3>

            <div className="space-y-1.5 text-xs sm:text-sm text-white/90">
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

          {/* Right: Compact Embedded Google Map */}
          <div className="w-full sm:w-[260px] md:w-[290px] lg:w-[320px] shrink-0">
            <div className="rounded-2xl overflow-hidden border border-white/25 bg-black/60 backdrop-blur-md shadow-2xl">
              <iframe
                title="Stylux Arena Lagos Location Map"
                src="https://maps.google.com/maps?q=Stylux%20Arena%20Lagos%20Nigeria&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="w-full h-36 sm:h-40 border-0"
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
