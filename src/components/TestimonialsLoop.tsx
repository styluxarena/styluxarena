import React, { useEffect, useRef } from 'react';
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

const wrapOffset = (val: number, half: number): number => {
  if (half <= 0) return 0;
  let next = val % half;
  if (next > 0) next -= half;
  return next;
};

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
        draggable={false}
        className="h-[56px] w-[56px] sm:h-[60px] sm:w-[60px] shrink-0 rounded-[18px] object-cover pointer-events-none"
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

interface MarqueeRowProps {
  items: TestimonialItem[];
  speedPxPerSec: number;
  isLight: boolean;
  isMarqueeHoveredRef: React.MutableRefObject<boolean>;
  className?: string;
}

const TestimonialMarqueeRow: React.FC<MarqueeRowProps> = ({
  items,
  speedPxPerSec,
  isLight,
  isMarqueeHoveredRef,
  className = '',
}) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const halfWidthRef = useRef<number>(0);
  const offsetRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);

  const applyTransform = () => {
    if (!trackRef.current) return;
    offsetRef.current = wrapOffset(offsetRef.current, halfWidthRef.current);
    trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateMetrics = () => {
      const nextHalf = track.scrollWidth / 2;
      if (nextHalf > 0) {
        if (halfWidthRef.current === 0) {
          offsetRef.current = speedPxPerSec > 0 ? -nextHalf / 2 : 0;
        }
        halfWidthRef.current = nextHalf;
        applyTransform();
      }
    };

    updateMetrics();
    const ro = new ResizeObserver(updateMetrics);
    ro.observe(track);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      if (!reducedMotion && !isMarqueeHoveredRef.current && !isDraggingRef.current && halfWidthRef.current > 0) {
        offsetRef.current += speedPxPerSec * dt;
        applyTransform();
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [speedPxPerSec, isMarqueeHoveredRef]);

  // Horizontal trackpad / Shift+wheel scrubbing without blocking vertical page scroll
  useEffect(() => {
    const rowEl = rowRef.current;
    if (!rowEl) return;

    const onWheel = (e: WheelEvent) => {
      const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (!isHorizontal && !e.shiftKey) return;

      e.preventDefault();
      const delta = isHorizontal ? e.deltaX : e.deltaY;
      offsetRef.current -= delta;
      applyTransform();
    };

    rowEl.addEventListener('wheel', onWheel, { passive: false });
    return () => rowEl.removeEventListener('wheel', onWheel);
  }, []);

  // Pointer drag / touch swipe scrubbing (preserves vertical page scroll on touch)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    const startX = e.clientX;
    const startY = e.clientY;
    let lastX = startX;
    let lockedHorizontal = false;
    let lockedVertical = false;
    isDraggingRef.current = true;

    const onPointerMove = (moveEvent: PointerEvent) => {
      const totalDx = moveEvent.clientX - startX;
      const totalDy = moveEvent.clientY - startY;

      if (!lockedHorizontal && !lockedVertical) {
        if (Math.abs(totalDx) < 5 && Math.abs(totalDy) < 5) return;
        if (Math.abs(totalDx) >= Math.abs(totalDy)) {
          lockedHorizontal = true;
        } else {
          lockedVertical = true;
          isDraggingRef.current = false;
          return;
        }
      }

      if (lockedHorizontal) {
        const dx = moveEvent.clientX - lastX;
        lastX = moveEvent.clientX;
        offsetRef.current += dx;
        applyTransform();
      }
    };

    const cleanup = () => {
      isDraggingRef.current = false;
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', cleanup);
      window.removeEventListener('pointercancel', cleanup);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', cleanup);
    window.addEventListener('pointercancel', cleanup);
  };

  return (
    <div
      ref={rowRef}
      style={{ touchAction: 'pan-y' }}
      onPointerDown={handlePointerDown}
      className={`w-full overflow-hidden select-none cursor-grab active:cursor-grabbing ${className}`}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        <div className="flex shrink-0 gap-6 pr-6">
          {items.map((item) => (
            <TestimonialCard key={item.id} item={item} isLight={isLight} />
          ))}
        </div>
        <div className="flex shrink-0 gap-6 pr-6" aria-hidden="true">
          {items.map((item) => (
            <TestimonialCard key={`${item.id}-dup`} item={item} isLight={isLight} />
          ))}
        </div>
      </div>
    </div>
  );
};

export const TestimonialsLoop: React.FC = () => {
  const { theme } = useShop();
  const isLight = theme === 'light';
  const isMarqueeHoveredRef = useRef<boolean>(false);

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

      {/* Centered Marquee Container with Edge Fade Mask & Interactive Horizontal Scroll/Drag */}
      <div className="max-w-[1600px] mx-auto px-0 sm:px-6 lg:px-12">
        <div
          onMouseEnter={() => {
            isMarqueeHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isMarqueeHoveredRef.current = false;
          }}
          className="testimonials-mask overflow-hidden flex flex-col gap-3"
        >
          {/* Top Row: Auto-glides Right-to-Left, horizontally scrollable & draggable */}
          <TestimonialMarqueeRow
            items={TOP_ROW_TESTIMONIALS}
            speedPxPerSec={-38}
            isLight={isLight}
            isMarqueeHoveredRef={isMarqueeHoveredRef}
          />

          {/* Bottom Row: Auto-glides Left-to-Right (Desktop md+ only), horizontally scrollable & draggable */}
          <TestimonialMarqueeRow
            items={BOTTOM_ROW_TESTIMONIALS}
            speedPxPerSec={38}
            isLight={isLight}
            isMarqueeHoveredRef={isMarqueeHoveredRef}
            className="hidden md:block"
          />
        </div>
      </div>
    </section>
  );
};
