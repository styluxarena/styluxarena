import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import {
  fadeUpVariants,
  staggerContainerVariants,
  buttonTapPreset,
} from '../utils/motion';

export const HeroBanner: React.FC = () => {
  const { navigateTo } = useShop();

  return (
    <section className="relative w-full pt-16 pb-20 lg:pt-24 lg:pb-28 overflow-hidden bg-[#121216] border-b border-white/5">
      {/* Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#d4af37]/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="w-full px-4 sm:px-6 lg:px-16 max-w-[1440px] mx-auto relative z-10">
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          {/* Left Column: Hero Content */}
          <motion.div
            variants={fadeUpVariants}
            className="lg:col-span-7 flex flex-col p-6 sm:p-10 lg:p-12 liquid-glass-panel rounded-2xl relative overflow-hidden"
          >
            {/* Location Tag */}
            <div className="flex items-center gap-3 mb-6 relative z-10">
              <span className="w-8 h-[1px] bg-[#d4af37]" />
              <span className="text-xs uppercase tracking-[0.2em] text-[#d4af37] font-semibold">
                Manhattan Boutique &amp; Salon
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-headline text-3xl sm:text-5xl lg:text-6xl text-[#FAF7F2] leading-[1.18] sm:leading-[1.14] mb-6 font-normal relative z-10">
              Hair Styling, Tailored Fashion &amp; Fine Jewelry
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base lg:text-lg text-[#d0c5af] max-w-xl font-light leading-relaxed mb-8 sm:mb-10 relative z-10">
              A private New York salon and boutique for hair styling, barbering, tailored clothing, leather goods, and gold jewelry.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 relative z-10 w-full sm:w-auto">
              <motion.button
                type="button"
                {...buttonTapPreset}
                onClick={() => navigateTo('home', 'section-jewelry')}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-[#d4af37] text-[#121216] font-semibold text-xs tracking-[0.16em] uppercase hover:bg-[#e5c158] transition-colors cursor-pointer rounded-lg shadow-md"
              >
                Shop the Collections
              </motion.button>

              <motion.button
                type="button"
                {...buttonTapPreset}
                onClick={() => navigateTo('portfolio')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 liquid-glass-control text-[#FAF7F2] hover:text-[#d4af37] font-semibold text-xs tracking-[0.16em] uppercase transition-colors cursor-pointer rounded-lg shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>View Client Transformations</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Right Column: Visual Showcase */}
          <motion.div
            variants={fadeUpVariants}
            className="lg:col-span-5"
          >
            <div className="relative group overflow-hidden rounded-2xl liquid-glass-panel">
              <div
                className="h-[300px] sm:h-[440px] w-full bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDThdLl6LZwsTbdcLqA-HvWApjTe5pQSbbGch88x82QrZG0LNRr7h5EmY4yGkkurs15aJKv6gvk-vgnHgzOnHxfmX4ye09T1iYUt73AdTGXLL7uxnDsO5oHBEX5I7YDWnmUc8-v9GEtRw-TDqrQGSgo6pPSTDR3BoGqKJjOGbRHaxHi8tcOGiav-rgLuUW322lQD91F1rq6LrCeZmbKk2dyHgOeWBh1ljbgNmygHesU')",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-[#121216]/30 to-transparent" />
              </div>

              {/* Card Footer */}
              <div className="absolute bottom-6 left-6 right-6 p-4 liquid-glass-panel rounded-xl flex items-end justify-between">
                <div>
                  <span className="text-[11px] uppercase tracking-widest text-[#d4af37] block mb-1 font-semibold">
                    New Arrivals
                  </span>
                  <span className="font-headline text-lg text-[#FAF7F2] font-normal">
                    Jewelry, Silks &amp; Wigs
                  </span>
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => navigateTo('home', 'section-clothing')}
                  className="w-9 h-9 rounded-full liquid-glass-control flex items-center justify-center text-[#d4af37] cursor-pointer"
                  title="View Clothing"
                  aria-label="View Clothing"
                >
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
