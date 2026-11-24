import React from 'react';
import { useShop } from '../context/ShopContext';

interface TestimonialItem {
  id: string;
  name: string;
  roleOrLocation: string;
  avatar: string;
  quote: string;
}

const TOP_ROW_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Adesuwa O.',
    roleOrLocation: 'HD Frontal Lace Melt · Lekki',
    avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=240&q=80',
    quote:
      'The lace literally melted into my skin without looking heavy. Booking on WhatsApp took less than two minutes and my chair was ready when I walked in.',
  },
  {
    id: 't2',
    name: 'Chioma E.',
    roleOrLocation: 'Silk Press & 18K Jewelry · Victoria Island',
    avatar: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&w=240&q=80',
    quote:
      'Best silk press I have ever had in Lagos—bouncy, zero heat damage, and still silky two weeks later. Picked up gold hoop earrings right at checkout too.',
  },
  {
    id: 't3',
    name: 'Kemi D.',
    roleOrLocation: 'Goddess Knotless Braids · Ikoyi',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80',
    quote:
      'Painless parting from start to finish. I loved seeing the exact Naira price and time duration upfront before tapping WhatsApp to lock in my date.',
  },
  {
    id: 't4',
    name: 'Toluwanimi A.',
    roleOrLocation: 'Custom Glueless Wig · Ikeja',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=240&q=80',
    quote:
      'My glueless closure unit fits like a glove and takes 30 seconds to wear every morning. The attention to hairline plucking here is unmatched.',
  },
];

const BOTTOM_ROW_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't5',
    name: 'Omotola K.',
    roleOrLocation: 'Raw Virgin Wig & Wristwatch · Abuja',
    avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=240&q=80',
    quote:
      'Ordered a 24-inch bone straight unit alongside a wristwatch for my sister. Everything arrived neatly packaged and looked even better in person.',
  },
  {
    id: 't6',
    name: 'Zainab B.',
    roleOrLocation: 'Bridal Hair & Accessories · Surulere',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=240&q=80',
    quote:
      'Stylux Arena handled my hair install and matched my look with dainty 18K earrings and a clutch. Having the salon and boutique together saved me so much time.',
  },
  {
    id: 't7',
    name: 'Nkechi M.',
    roleOrLocation: 'Volume Lash Set & Silk Dress · Yaba',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=240&q=80',
    quote:
      'The mobile site made it effortless to pick my lash session and order a silk evening dress on the same day. Super friendly team and calm studio atmosphere.',
  },
  {
    id: 't8',
    name: 'Amaka C.',
    roleOrLocation: 'Hair Care & Leather Handbag · Lekki',
    avatar: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=240&q=80',
    quote:
      'Every time I come in for scalp therapy I end up leaving with something from the boutique. Real quality hair work and genuine luxury pieces.',
  },
];

const TestimonialCard: React.FC<{ item: TestimonialItem; isLight: boolean }> = ({ item, isLight }) => (
  <article
    className={`w-[310px] sm:w-[400px] lg:w-[460px] shrink-0 rounded-[20px] p-5 border flex flex-col gap-4 backdrop-blur-xl transition-colors ${
      isLight
        ? 'border-slate-200/90 bg-gradient-to-b from-white/95 to-slate-100/75 shadow-[inset_0_0_20px_rgba(15,57,43,0.03)]'
        : 'border-white/20 bg-gradient-to-b from-transparent to-[rgba(117,117,117,0.1)] shadow-[inset_0_0_20px_rgba(255,255,255,0.05)]'
    }`}
  >
    {/* Header Row: Squircle Avatar + Identity Stack */}
    <div className="flex items-center gap-3">
      <img
        src={item.avatar}
        alt={item.name}
        loading="lazy"
        className="h-[56px] w-[56px] sm:h-[60px] sm:w-[60px] shrink-0 rounded-[18px] object-cover"
      />
      <div className="min-w-0">
        <h4
          className={`font-headline text-lg sm:text-[22px] font-semibold leading-[1.3] truncate ${
            isLight ? 'text-slate-900' : 'text-white'
          }`}
        >
          {item.name}
        </h4>
        <p
          className={`text-sm sm:text-[16px] font-normal leading-[1.45] truncate ${
            isLight ? 'text-slate-500' : 'text-white/60'
          }`}
        >
          {item.roleOrLocation}
        </p>
      </div>
    </div>

    {/* Horizontal Divider */}
    <div className={`h-px w-full ${isLight ? 'bg-slate-200/80' : 'bg-white/15'}`} />

    {/* Quote Copy */}
    <p
      className={`text-sm sm:text-[16px] font-normal leading-[1.55] ${
        isLight ? 'text-slate-600' : 'text-white/65'
      }`}
    >
      {item.quote}
    </p>
  </article>
);

export const TestimonialsLoop: React.FC = () => {
  const { theme } = useShop();
  const isLight = theme === 'light';

  return (
    <section aria-label="Client Testimonials" className="w-full py-16 sm:py-20 overflow-hidden">
      {/* Left-Aligned Section Header */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16 mb-7">
        <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37] font-semibold block">
          Client Stories
        </span>
        <h3 className="font-headline text-2xl sm:text-4xl font-bold tracking-tight mt-1">
          Loved by Our Salon &amp; Boutique Clients
        </h3>
        <p
          className={`text-sm sm:text-base mt-1 max-w-2xl ${
            isLight ? 'text-slate-600' : 'text-white/60'
          }`}
        >
          Real experiences from women who book their hair sessions and shop their finishing pieces with us.
        </p>
      </div>

      {/* Centered Marquee Container with Edge Fade Mask */}
      <div className="max-w-[1600px] mx-auto px-0 sm:px-6 lg:px-12">
        <div className="testimonials-marquee testimonials-mask overflow-hidden flex flex-col gap-3">
          {/* Top Row: Right-to-Left */}
          <div className="flex w-max testimonials-track-left">
            <div className="flex shrink-0 gap-6 pr-6">
              {TOP_ROW_TESTIMONIALS.map((item) => (
                <TestimonialCard key={item.id} item={item} isLight={isLight} />
              ))}
            </div>
            <div className="flex shrink-0 gap-6 pr-6" aria-hidden="true">
              {TOP_ROW_TESTIMONIALS.map((item) => (
                <TestimonialCard key={`${item.id}-dup`} item={item} isLight={isLight} />
              ))}
            </div>
          </div>

          {/* Bottom Row: Left-to-Right (Desktop md+ only) */}
          <div className="hidden md:flex w-max testimonials-track-right">
            <div className="flex shrink-0 gap-6 pr-6">
              {BOTTOM_ROW_TESTIMONIALS.map((item) => (
                <TestimonialCard key={item.id} item={item} isLight={isLight} />
              ))}
            </div>
            <div className="flex shrink-0 gap-6 pr-6" aria-hidden="true">
              {BOTTOM_ROW_TESTIMONIALS.map((item) => (
                <TestimonialCard key={`${item.id}-dup`} item={item} isLight={isLight} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
