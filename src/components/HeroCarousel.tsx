import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CarouselSlide {
  id: string;
  image: string;
  alt: string;
}

const CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    id: 'slide-jewelry',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1920&q=85',
    alt: 'Stylux Arena Fine Jewelry & 18K Gold Atelier',
  },
  {
    id: 'slide-wigs',
    image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1920&q=85',
    alt: 'Stylux Arena Virgin Hair Styling & Extensions',
  },
  {
    id: 'slide-clothing',
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1920&q=85',
    alt: 'Stylux Arena Haute Evening Silks & Tailored Fashion',
  },
  {
    id: 'slide-leather',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1920&q=85',
    alt: 'Stylux Arena Italian Lambskin Handbags & Leather Goods',
  },
  {
    id: 'slide-perfume',
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1920&q=85',
    alt: 'Stylux Arena Botanical Body Care & Luxury Perfumes',
  },
];

export const HeroCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<number | null>(null);

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length);
  };

  useEffect(() => {
    if (isPaused) return;
    timerRef.current = window.setInterval(() => {
      nextSlide();
    }, 4500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIndex, isPaused]);

  const activeSlide = CAROUSEL_SLIDES[currentIndex];

  const handleDragEnd = (_e: any, info: { offset: { x: number }; velocity: { x: number } }) => {
    const swipeThreshold = 50;
    if (info.offset.x < -swipeThreshold || info.velocity.x < -300) {
      nextSlide();
    } else if (info.offset.x > swipeThreshold || info.velocity.x > 300) {
      prevSlide();
    }
  };

  return (
    <section
      id="hero-carousel-pure-visual"
      aria-label="Hero Visual Showcase"
      className="relative w-full overflow-hidden border-b border-white/5 py-4 sm:py-6 lg:py-8"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Centered Editorial Carousel Viewport */}
      <div className="w-full px-4 sm:px-6 lg:px-16 max-w-[1440px] mx-auto">
        <div className="relative w-full h-[360px] sm:h-[460px] md:h-[540px] lg:h-[620px] rounded-3xl overflow-hidden liquid-glass-panel shadow-[0_24px_64px_rgba(0,0,0,0.6)]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeSlide.id}
              custom={direction}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd}
              className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing select-none"
            >
              {/* Layer 1: Ambient Depth Background (Zoom & Blur Layer) */}
              <motion.div
                initial={{ opacity: 0, scale: 1.18 }}
                animate={{ opacity: 0.38, scale: 1.04 }}
                exit={{ opacity: 0, scale: 1.15 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 w-full h-full bg-cover bg-center filter blur-3xl scale-110 pointer-events-none"
                style={{ backgroundImage: `url(${activeSlide.image})` }}
              />

              {/* Layer 2: Primary Subject Media Layer (Parallax, Scale & Depth Transition) */}
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 1.08,
                  x: direction > 0 ? 40 : -40,
                }}
                animate={{
                  opacity: 1,
                  scale: 1.0,
                  x: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.96,
                  x: direction > 0 ? -40 : 40,
                }}
                transition={{
                  duration: 1.0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative z-10 w-full h-full overflow-hidden"
              >
                <img
                  src={activeSlide.image}
                  alt={activeSlide.alt}
                  draggable={false}
                  className="w-full h-full object-cover object-center pointer-events-none"
                />
              </motion.div>

              {/* Layer 3: Specular Liquid Glass Diagonal Sheen Sweep */}
              <motion.div
                key={`sheen-${activeSlide.id}`}
                initial={{ x: '-120%', opacity: 0.9 }}
                animate={{ x: '220%', opacity: 0 }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 z-20 bg-gradient-to-r from-transparent via-[#d4af37]/15 to-transparent skew-x-12 pointer-events-none"
              />

              {/* Layer 4: Architectural Frame & Peripheral Vignette */}
              <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-t from-black/40 via-transparent to-black/20" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent z-30" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent z-30" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
