import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import { HOMEPAGE_PREVIEW_ITEMS } from '../data/portfolio';
import { PortfolioLightboxModal } from './PortfolioPage';
import { ArrowRight, Play, Pause, Sparkles, Volume2, VolumeX, Maximize2 } from 'lucide-react';
import {
  staggerContainerVariants,
  bentoTileVariants,
  bentoHoverPreset,
  buttonTapPreset,
} from '../utils/motion';

export const PortfolioPreviewSection: React.FC = () => {
  const { navigateTo } = useShop();
  const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(null);

  // Video controls for Tile 1 (Hero Video Bento Tile)
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const heroItem = HOMEPAGE_PREVIEW_ITEMS[0];
  const secondaryItem1 = HOMEPAGE_PREVIEW_ITEMS[1];
  const secondaryItem2 = HOMEPAGE_PREVIEW_ITEMS[2];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!heroVideoRef.current) return;
    if (isPlaying) {
      heroVideoRef.current.pause();
      setIsPlaying(false);
    } else {
      heroVideoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!heroVideoRef.current) return;
    heroVideoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const selectedItem = selectedItemIndex !== null ? HOMEPAGE_PREVIEW_ITEMS[selectedItemIndex] : null;

  return (
    <section id="portfolio-preview" className="w-full py-16 sm:py-24 bg-[#0e0e12] border-b border-white/5 relative">
      <div className="w-full px-4 sm:px-6 lg:px-16 max-w-[1440px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 pb-4 border-b border-white/5 gap-4"
        >
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#d4af37] font-semibold flex items-center gap-2 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Client Hair &amp; Barbering</span>
            </span>
            <h2 className="font-headline text-2xl sm:text-3xl lg:text-4xl text-[#FAF7F2] font-normal">
              Recent Transformations
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <p className="text-xs sm:text-sm text-[#8a8474] max-w-md font-light">
              Video reveals and styling sessions from our stylists and barbers in Manhattan.
            </p>
            <motion.button
              type="button"
              {...buttonTapPreset}
              onClick={() => navigateTo('portfolio')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white/[0.04] hover:bg-[#d4af37] text-[#FAF7F2] hover:text-[#121216] border border-[#d4af37]/40 hover:border-[#d4af37] text-xs uppercase tracking-widest font-semibold transition-colors cursor-pointer shrink-0 rounded-lg shadow-sm"
            >
              <span>View All 59 Client Stories</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </motion.div>

        {/* Asymmetric Bento Showcase (1 Hero Motion Tile + 2 Stacked Transformation Tiles) */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-stretch"
        >
          {/* Tile 1: Hero Motion Bento Tile with Liquid Neomorphic Glass */}
          {heroItem && (
            <motion.div
              variants={bentoTileVariants}
              {...bentoHoverPreset}
              layoutId={`portfolio-card-${heroItem.id}`}
              onClick={() => setSelectedItemIndex(0)}
              onMouseMove={handleMouseMove}
              className="group relative lg:col-span-7 rounded-2xl overflow-hidden liquid-glass-bento flex flex-col justify-between cursor-pointer min-h-[420px] sm:min-h-[500px] md:min-h-[540px] will-change-transform"
            >
              {/* Dynamic Cursor Spotlight Sheen */}
              <div
                className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl z-20"
                style={{
                  background:
                    'radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(212, 175, 55, 0.14), transparent 45%)',
                }}
              />
              {/* Top Specular Edge Hairline */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#d4af37]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20" />

              {/* Background Video Viewport (UNCROPPED & FULLY VISIBLE) */}
              <div className="absolute inset-0 overflow-hidden bg-[#0c0c0f] flex items-center justify-center">
                {/* Ambient Blurred Video Reflection */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-25 filter blur-2xl scale-110">
                  <video
                    src={heroItem.src}
                    muted
                    loop
                    autoPlay
                    playsInline
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* 100% visible uncropped video */}
                <video
                  ref={heroVideoRef}
                  src={heroItem.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="relative z-10 max-h-full max-w-full object-contain transition-transform duration-700 ease-out group-hover:scale-103"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e12] via-[#0e0e12]/35 to-black/25 pointer-events-none z-10" />
              </div>

              {/* Top Badges & Neomorphic Controls */}
              <div className="relative z-20 p-6 flex items-center justify-between">
                <div className="liquid-glass-control px-3.5 py-1.5 rounded-full text-[10px] uppercase tracking-widest text-[#d4af37] font-semibold flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse" />
                  <span>Video Reveal</span>
                </div>

                <div className="flex items-center gap-2">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={togglePlay}
                    className="w-9 h-9 rounded-full liquid-glass-control text-[#FAF7F2] flex items-center justify-center cursor-pointer"
                    title={isPlaying ? 'Pause' : 'Play'}
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={toggleMute}
                    className="w-9 h-9 rounded-full liquid-glass-control text-[#FAF7F2] flex items-center justify-center cursor-pointer"
                    title={isMuted ? 'Unmute' : 'Mute'}
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  </motion.button>
                </div>
              </div>

              {/* Bottom Liquid Glass Information Overlay */}
              <div className="relative z-20 p-6 sm:p-8 bg-gradient-to-t from-[#0e0e12] via-[#0e0e12]/95 to-transparent">
                <span className="text-[11px] uppercase tracking-wider text-[#d4af37] font-semibold block mb-1.5">
                  {heroItem.subtitle}
                </span>
                <h3 className="font-headline text-2xl sm:text-3xl text-[#FAF7F2] font-normal group-hover:text-[#d4af37] transition-colors leading-tight mb-2">
                  {heroItem.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#8a8474] font-light leading-relaxed max-w-xl mb-4 line-clamp-2">
                  {heroItem.description}
                </p>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-[#8a8474] font-light">
                    Stylist: <strong className="text-[#FAF7F2] font-medium">{heroItem.practitioner}</strong>
                  </span>
                  <span className="text-xs uppercase tracking-widest text-[#d4af37] font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Watch Reveal</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          {/* Right Column: 2 Stacked Liquid Neomorphic Bento Tiles */}
          <div className="lg:col-span-5 flex flex-col gap-8 justify-between">
            {/* Tile 2 */}
            {secondaryItem1 && (
              <motion.div
                variants={bentoTileVariants}
                {...bentoHoverPreset}
                layoutId={`portfolio-card-${secondaryItem1.id}`}
                onClick={() => setSelectedItemIndex(1)}
                onMouseMove={handleMouseMove}
                className="group relative flex-1 rounded-2xl overflow-hidden liquid-glass-bento flex flex-col sm:flex-row items-stretch cursor-pointer min-h-[220px] will-change-transform"
              >
                {/* Dynamic Spotlight */}
                <div
                  className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl z-20"
                  style={{
                    background:
                      'radial-gradient(500px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(212, 175, 55, 0.12), transparent 45%)',
                  }}
                />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#d4af37]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20" />

                {/* Left/Top Image Preview */}
                <div className="relative w-full sm:w-2/5 min-h-[160px] sm:min-h-full overflow-hidden bg-[#141418] shrink-0">
                  <img
                    src={secondaryItem1.src}
                    alt={secondaryItem1.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-transparent to-[#0e0e12]/80" />
                  <div className="absolute top-3 left-3 liquid-glass-control px-2.5 py-0.5 rounded-full text-[9px] uppercase tracking-widest text-[#FAF7F2] font-semibold">
                    Archive #{secondaryItem1.id.replace('portfolio-', '')}
                  </div>
                </div>

                {/* Right Details */}
                <div className="relative z-10 p-5 sm:p-6 flex flex-col justify-between flex-1">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#d4af37] font-semibold block mb-1">
                      {secondaryItem1.subtitle}
                    </span>
                    <h3 className="font-headline text-lg text-[#FAF7F2] font-normal group-hover:text-[#d4af37] transition-colors leading-snug mb-1.5">
                      {secondaryItem1.title}
                    </h3>
                    <p className="text-xs text-[#8a8474] font-light leading-relaxed line-clamp-2">
                      {secondaryItem1.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] mt-3">
                    <span className="text-[#8a8474] font-light">
                      By <strong className="text-[#FAF7F2] font-medium">{secondaryItem1.practitioner}</strong>
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-[#d4af37] font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      <span>View</span>
                      <Maximize2 className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Tile 3 */}
            {secondaryItem2 && (
              <motion.div
                variants={bentoTileVariants}
                {...bentoHoverPreset}
                layoutId={`portfolio-card-${secondaryItem2.id}`}
                onClick={() => setSelectedItemIndex(2)}
                onMouseMove={handleMouseMove}
                className="group relative flex-1 rounded-2xl overflow-hidden liquid-glass-bento flex flex-col sm:flex-row items-stretch cursor-pointer min-h-[220px] will-change-transform"
              >
                {/* Dynamic Spotlight */}
                <div
                  className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl z-20"
                  style={{
                    background:
                      'radial-gradient(500px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(212, 175, 55, 0.12), transparent 45%)',
                  }}
                />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#d4af37]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20" />

                {/* Left/Top Image Preview */}
                <div className="relative w-full sm:w-2/5 min-h-[160px] sm:min-h-full overflow-hidden bg-[#141418] shrink-0">
                  <img
                    src={secondaryItem2.src}
                    alt={secondaryItem2.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-transparent to-[#0e0e12]/80" />
                  <div className="absolute top-3 left-3 liquid-glass-control px-2.5 py-0.5 rounded-full text-[9px] uppercase tracking-widest text-[#FAF7F2] font-semibold">
                    Archive #{secondaryItem2.id.replace('portfolio-', '')}
                  </div>
                </div>

                {/* Right Details */}
                <div className="relative z-10 p-5 sm:p-6 flex flex-col justify-between flex-1">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#d4af37] font-semibold block mb-1">
                      {secondaryItem2.subtitle}
                    </span>
                    <h3 className="font-headline text-lg text-[#FAF7F2] font-normal group-hover:text-[#d4af37] transition-colors leading-snug mb-1.5">
                      {secondaryItem2.title}
                    </h3>
                    <p className="text-xs text-[#8a8474] font-light leading-relaxed line-clamp-2">
                      {secondaryItem2.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] mt-3">
                    <span className="text-[#8a8474] font-light">
                      By <strong className="text-[#FAF7F2] font-medium">{secondaryItem2.practitioner}</strong>
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-[#d4af37] font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      <span>View</span>
                      <Maximize2 className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Bottom Banner Invitation to Full Portfolio */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="mt-14 p-8 sm:p-10 liquid-glass-panel rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="space-y-1">
            <h4 className="font-headline text-xl text-[#FAF7F2] font-normal">
              Browse the Full Client Gallery
            </h4>
            <p className="text-xs text-[#8a8474] font-light max-w-xl">
              See all 59 videos and photos showing silk presses, taper fades, custom balayage, and glueless lace installs.
            </p>
          </div>
          <motion.button
            type="button"
            {...buttonTapPreset}
            onClick={() => navigateTo('portfolio')}
            className="px-7 py-3.5 bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-semibold text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer shrink-0 rounded-lg shadow-md flex items-center gap-2"
          >
            <span>Open Full Portfolio</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </motion.button>
        </motion.div>
      </div>

      {/* Shared Lightbox Modal for Preview Items */}
      {selectedItem && (
        <PortfolioLightboxModal
          item={selectedItem}
          onClose={() => setSelectedItemIndex(null)}
          onNext={() =>
            setSelectedItemIndex((selectedItemIndex! + 1) % HOMEPAGE_PREVIEW_ITEMS.length)
          }
          onPrev={() =>
            setSelectedItemIndex(
              (selectedItemIndex! - 1 + HOMEPAGE_PREVIEW_ITEMS.length) % HOMEPAGE_PREVIEW_ITEMS.length
            )
          }
          currentIndex={selectedItemIndex!}
          totalCount={HOMEPAGE_PREVIEW_ITEMS.length}
        />
      )}
    </section>
  );
};
