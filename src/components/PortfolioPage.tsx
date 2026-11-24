import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import { PORTFOLIO_ITEMS, PortfolioItem } from '../data/portfolio';
import {
  bentoTileVariants,
  staggerContainerVariants,
  modalVariants,
  backdropVariants,
  bentoHoverPreset,
  buttonTapPreset,
} from '../utils/motion';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ArrowLeft,
  Sparkles,
  Camera,
  Film,
  Scissors,
  MessageCircle,
  ShoppingBag,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

export interface LightboxProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onNext?: () => void;
  onPrev?: () => void;
  currentIndex?: number;
  totalCount?: number;
}

export const PortfolioLightboxModal: React.FC<LightboxProps> = ({
  item,
  onClose,
  onNext,
  onPrev,
  currentIndex,
  totalCount,
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && onNext) onNext();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onNext, onPrev]);

  if (!item) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-2 sm:p-6 lg:p-10">
        {/* Backdrop Overlay with deep blur */}
        <motion.div
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
          aria-hidden="true"
        />

        {/* Modal Content with shared layoutId & Liquid Neomorphic Glass */}
        <motion.div
          layoutId={`portfolio-card-${item.id}`}
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="relative z-10 max-w-5xl w-full max-h-[96vh] sm:max-h-[92vh] liquid-glass-panel rounded-2xl flex flex-col overflow-hidden text-[#FAF7F2] my-auto"
          role="dialog"
          aria-modal="true"
        >
          {/* Modal Header */}
          <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
            <div className="flex items-center gap-3">
              {currentIndex !== undefined && totalCount !== undefined && (
                <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-[#d4af37] liquid-glass-control px-2.5 py-1 rounded-md">
                  {currentIndex + 1} / {totalCount}
                </span>
              )}
              <div>
                <h3 className="font-headline text-base sm:text-lg text-[#FAF7F2] font-normal truncate max-w-xs sm:max-w-md">
                  {item.title}
                </h3>
                <p className="text-[10px] sm:text-xs text-[#8a8474] font-light">
                  {item.subtitle} &bull; Directed by {item.practitioner}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={onClose}
                className="w-8 h-8 rounded-full liquid-glass-control text-[#8a8474] hover:text-[#FAF7F2] flex items-center justify-center cursor-pointer"
                title="Close Lightbox (Esc)"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </motion.button>
            </div>
          </div>

          {/* Media Presentation Viewport (Full uncropped aspect ratio) */}
          <div className="relative flex-1 min-h-[360px] sm:min-h-[500px] max-h-[65vh] bg-[#0c0c0f] flex items-center justify-center overflow-hidden">
            {item.type === 'video' ? (
              <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                {/* Ambient Blurred Video Background */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20 filter blur-2xl scale-110">
                  <video src={item.src} muted loop autoPlay playsInline className="w-full h-full object-cover" />
                </div>
                {/* Uncropped, 100% visible video */}
                <video
                  ref={videoRef}
                  src={item.src}
                  autoPlay
                  controls
                  playsInline
                  className="relative z-10 max-h-[62vh] max-w-full object-contain"
                />
              </div>
            ) : (
              <img
                src={item.src}
                alt={item.title}
                className="max-h-[62vh] max-w-full object-contain"
              />
            )}

            {/* Previous & Next Navigation Arrows */}
            {onPrev && (
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.92 }}
                onClick={onPrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 liquid-glass-control rounded-full text-[#FAF7F2] hover:text-[#d4af37] flex items-center justify-center cursor-pointer shadow-lg z-20"
                title="Previous Transformation"
                aria-label="Previous Transformation"
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>
            )}
            {onNext && (
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.92 }}
                onClick={onNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 liquid-glass-control rounded-full text-[#FAF7F2] hover:text-[#d4af37] flex items-center justify-center cursor-pointer shadow-lg z-20"
                title="Next Transformation"
                aria-label="Next Transformation"
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            )}
          </div>

          {/* Modal Footer Description */}
          <div className="p-4 sm:p-5 border-t border-white/10 bg-white/[0.02] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <p className="text-[#8a8474] font-light max-w-2xl leading-relaxed">
              {item.description}
            </p>
            <span className="text-[11px] uppercase tracking-wider text-[#d4af37] font-semibold whitespace-nowrap">
              Private Atelier Archive
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

interface BentoTileProps {
  item: PortfolioItem;
  index: number;
  onSelect: () => void;
}

const BentoTile: React.FC<BentoTileProps> = ({ item, index, onSelect }) => {
  const isVideo = item.type === 'video';
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  // Spacious, Uncluttered 3-Column Bento Grid Span Logic:
  // - Large hero showcase (2 cols, 2 rows): index 0, or every 8th item if video
  // - Wide horizontal showcase (2 cols, 1 row): videos with wide presence
  // - Tall vertical portrait showcase (1 col, 2 rows): select editorial images
  // - Standard showcase (1 col, 1 row): clean, breathable 420px tall frame
  const isHero = index === 0 || (isVideo && index % 10 === 6);
  const isWide = !isHero && isVideo && index % 3 === 0;
  const isTall = !isHero && !isWide && !isVideo && (index % 7 === 1 || index % 11 === 4);

  const spanClasses = isHero
    ? 'col-span-1 md:col-span-2 row-span-2'
    : isWide
    ? 'col-span-1 md:col-span-2 row-span-1'
    : isTall
    ? 'col-span-1 row-span-2'
    : 'col-span-1 row-span-1';

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <motion.div
      variants={bentoTileVariants}
      {...bentoHoverPreset}
      layoutId={`portfolio-card-${item.id}`}
      onClick={onSelect}
      onMouseMove={handleMouseMove}
      className={`group relative ${spanClasses} rounded-2xl overflow-hidden liquid-glass-bento flex flex-col justify-between cursor-pointer`}
    >
      {/* Dynamic Cursor Spotlight Sheen */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl z-20"
        style={{
          background:
            'radial-gradient(550px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(212, 175, 55, 0.12), transparent 45%)',
        }}
      />

      {/* Top Specular Edge Hairline */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#d4af37]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20" />

      {/* Media Background Viewport (UNCROPPED & FULLY VISIBLE) */}
      <div className="relative w-full h-full flex-1 overflow-hidden bg-[#0c0c0f] flex items-center justify-center">
        {isVideo ? (
          <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-[#0c0c0f]">
            {/* Ambient Blurred Video Background: fills remaining frame with matching organic liquid lighting */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-25 filter blur-2xl scale-110">
              <video
                src={item.src}
                muted
                loop
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              />
            </div>

            {/* The actual video: 100% FULLY VISIBLE & NOT CROPPED */}
            <video
              ref={videoRef}
              src={item.src}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="relative z-10 max-h-full max-w-full object-contain transition-transform duration-700 ease-out group-hover:scale-103"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e12] via-transparent to-transparent pointer-events-none z-10 opacity-70" />

            {/* Video Controls Overlay */}
            <div className="absolute top-4 right-4 flex items-center gap-2 z-20">
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={togglePlay}
                className="w-8 h-8 rounded-full liquid-glass-control text-[#FAF7F2] flex items-center justify-center cursor-pointer shadow-md"
                title={isPlaying ? 'Pause' : 'Play'}
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={toggleMute}
                className="w-8 h-8 rounded-full liquid-glass-control text-[#FAF7F2] flex items-center justify-center cursor-pointer shadow-md"
                title={isMuted ? 'Unmute' : 'Mute'}
                aria-label={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </motion.button>
            </div>

            {/* Live Video Badge with Liquid Glass look */}
            <div className="absolute top-4 left-4 liquid-glass-control px-3 py-1 rounded-full text-[9px] uppercase tracking-widest text-[#d4af37] font-semibold flex items-center gap-1.5 shadow-sm z-20">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse" />
              <span>Motion Reveal</span>
            </div>
          </div>
        ) : (
          <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-[#0c0c0f]">
            <img
              src={item.src}
              alt={item.title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-103"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e12] via-[#0e0e12]/30 to-transparent pointer-events-none" />

            <div className="absolute top-4 left-4 liquid-glass-control px-3 py-1 rounded-full text-[9px] uppercase tracking-widest text-[#FAF7F2] font-semibold shadow-sm z-20">
              Archive #{index + 1}
            </div>

            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity z-20">
              <div className="w-8 h-8 rounded-full liquid-glass-control text-[#FAF7F2] flex items-center justify-center">
                <Maximize2 className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bento Bottom Information Overlay */}
      <div className="relative z-10 p-6 bg-gradient-to-t from-[#0e0e12] via-[#0e0e12]/95 to-transparent flex flex-col justify-end">
        <div>
          <span className="text-[10px] uppercase tracking-wider text-[#d4af37] font-semibold block mb-1">
            {item.subtitle}
          </span>
          <h3 className={`font-headline ${isHero ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'} text-[#FAF7F2] font-normal group-hover:text-[#d4af37] transition-colors leading-snug mb-1.5 line-clamp-1`}>
            {item.title}
          </h3>
          {(isHero || isWide) && (
            <p className="text-xs text-[#8a8474] font-light leading-relaxed line-clamp-2 mb-3">
              {item.description}
            </p>
          )}
        </div>

        <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px]">
          <span className="text-[#8a8474] font-light">
            By <strong className="text-[#FAF7F2] font-medium">{item.practitioner}</strong>
          </span>
          <span className="text-[10px] uppercase tracking-widest text-[#d4af37] font-semibold group-hover:translate-x-0.5 transition-transform">
            View Details
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export const PortfolioPage: React.FC = () => {
  const { navigateTo } = useShop();
  const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(null);

  const selectedItem = selectedItemIndex !== null ? PORTFOLIO_ITEMS[selectedItemIndex] : null;

  const handleNext = () => {
    if (selectedItemIndex !== null) {
      setSelectedItemIndex((selectedItemIndex + 1) % PORTFOLIO_ITEMS.length);
    }
  };

  const handlePrev = () => {
    if (selectedItemIndex !== null) {
      setSelectedItemIndex((selectedItemIndex - 1 + PORTFOLIO_ITEMS.length) % PORTFOLIO_ITEMS.length);
    }
  };

  return (
    <div className="w-full min-h-screen">
      {/* About Stylux Arena Hero & Customer Guide */}
      <section className="w-full pt-12 pb-16 border-b border-white/10 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16">
          {/* Breadcrumb / Back Navigation */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => navigateTo('home')}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#d4af37] hover:underline transition-colors mb-8 cursor-pointer group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </motion.button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-12 border-b border-white/10">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d4af37] font-semibold flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>About Stylux Arena</span>
              </span>
              <h1 className="font-headline text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
                A Hairdressing Salon &amp; Boutique Built Around You.
              </h1>
              <p className="font-body text-sm sm:text-base lg:text-lg opacity-80 leading-relaxed max-w-2xl">
                Stylux Arena brings together professional hair care and curated personal style in one simple platform. Whether you need a clean wig install, silk press, or custom braiding—or want to pick up fine jewelry, watches, bags, and outfits to match your look—we make it effortless to browse, price in Naira (₦), and book or shop right from your phone.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/2347030343722?text=${encodeURIComponent('Hello Stylux Arena! I would like to book a hair session.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-bold text-xs uppercase tracking-wider shadow-[0_6px_20px_rgba(212,175,55,0.3)] transition-all"
                >
                  <span>Book a Session</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => navigateTo('home', 'sanctuary-salon')}
                  className="liquid-glass rounded-full px-6 py-3.5 text-xs font-semibold uppercase tracking-wider cursor-pointer hover:bg-white/15 transition-all"
                >
                  See Hair Styles
                </button>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="liquid-glass rounded-3xl p-6 space-y-2">
                <Scissors className="w-5 h-5 text-[#d4af37]" />
                <div className="font-headline text-2xl font-bold">Hair First</div>
                <p className="text-xs opacity-70 leading-relaxed">
                  Lace melts, custom wigs, silk press, braids &amp; beauty grooming.
                </p>
              </div>
              <div className="liquid-glass rounded-3xl p-6 space-y-2">
                <ShoppingBag className="w-5 h-5 text-[#d4af37]" />
                <div className="font-headline text-2xl font-bold">Full Shop</div>
                <p className="text-xs opacity-70 leading-relaxed">
                  18K jewelry, earrings, watches, handbags &amp; clothing in ₦ NGN.
                </p>
              </div>
              <div className="liquid-glass rounded-3xl p-6 space-y-2">
                <Film className="w-5 h-5 text-[#d4af37]" />
                <div className="font-headline text-2xl font-bold">
                  {PORTFOLIO_ITEMS.filter((i) => i.type === 'video').length} Videos
                </div>
                <p className="text-xs opacity-70 leading-relaxed">
                  Real motion clips of client results before you book.
                </p>
              </div>
              <div className="liquid-glass rounded-3xl p-6 space-y-2">
                <Camera className="w-5 h-5 text-[#d4af37]" />
                <div className="font-headline text-2xl font-bold">
                  {PORTFOLIO_ITEMS.filter((i) => i.type === 'image').length} Photos
                </div>
                <p className="text-xs opacity-70 leading-relaxed">
                  High-resolution gallery of finished salon transformations.
                </p>
              </div>
            </div>
          </div>

          {/* How It Helps You (4-Step Customer Guide) */}
          <div className="pt-12 space-y-6">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37]">
                How It Works
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl font-bold mt-1">
                How Stylux Arena Helps You
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="liquid-glass rounded-3xl p-6 space-y-3">
                <div className="w-10 h-10 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center font-mono text-xs font-bold text-[#d4af37]">
                  01
                </div>
                <h3 className="font-headline text-lg font-bold">Clear Naira Pricing</h3>
                <p className="text-xs opacity-75 leading-relaxed">
                  See every hair service, session duration, and product price clearly in Nigerian Naira (₦) with zero guesswork.
                </p>
              </div>

              <div className="liquid-glass rounded-3xl p-6 space-y-3">
                <div className="w-10 h-10 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center font-mono text-xs font-bold text-[#d4af37]">
                  02
                </div>
                <h3 className="font-headline text-lg font-bold">1-Click WhatsApp Booking</h3>
                <p className="text-xs opacity-75 leading-relaxed">
                  Skip lengthy booking portals. Tap any hair service to open WhatsApp with your selected style ready to send to our team.
                </p>
              </div>

              <div className="liquid-glass rounded-3xl p-6 space-y-3">
                <div className="w-10 h-10 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center font-mono text-xs font-bold text-[#d4af37]">
                  03
                </div>
                <h3 className="font-headline text-lg font-bold">Shop Your Complete Look</h3>
                <p className="text-xs opacity-75 leading-relaxed">
                  Pair your hairstyle with curated earrings, watches, handbags, wigs, and clothes using our seamless shopping bag &amp; checkout.
                </p>
              </div>

              <div className="liquid-glass rounded-3xl p-6 space-y-3">
                <div className="w-10 h-10 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center font-mono text-xs font-bold text-[#d4af37]">
                  04
                </div>
                <h3 className="font-headline text-lg font-bold">Verified Real Results</h3>
                <p className="text-xs opacity-75 leading-relaxed">
                  Browse real videos and photos from our stylists below so you feel 100% confident before booking your visit.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Spacious Asymmetric Bento Grid (Client Gallery) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16 py-12 sm:py-20">
        <div className="mb-10 space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37]">
            Real Salon Results
          </span>
          <h2 className="font-headline text-2xl sm:text-4xl font-bold">
            Client Work &amp; Lookbook Gallery
          </h2>
          <p className="text-xs sm:text-sm opacity-70 max-w-xl">
            Click any photo or video below to inspect our hair installs, silk presses, custom coloring, and grooming work up close.
          </p>
        </div>
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="grid grid-flow-dense grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 auto-rows-[340px] sm:auto-rows-[380px] md:auto-rows-[420px]"
        >
          {PORTFOLIO_ITEMS.map((item, index) => (
            <BentoTile
              key={item.id}
              item={item}
              index={index}
              onSelect={() => setSelectedItemIndex(index)}
            />
          ))}
        </motion.div>

        {/* Bottom About Conclusion Banner */}
        <div className="mt-24 p-8 sm:p-12 liquid-glass rounded-3xl text-center max-w-2xl mx-auto space-y-4">
          <div className="w-11 h-11 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/40 text-[#d4af37] flex items-center justify-center mx-auto">
            <MessageCircle className="w-5 h-5" />
          </div>
          <h3 className="font-headline text-2xl font-bold">
            Ready to Book or Shop?
          </h3>
          <p className="text-xs sm:text-sm opacity-75 leading-relaxed">
            Pick your favorite hairstyle or browse our boutique of jewelry, watches, and apparel.
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`https://wa.me/2347030343722?text=${encodeURIComponent('Hello Stylux Arena! I would like to book a hair session.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer rounded-full shadow-md"
            >
              Book on WhatsApp
            </a>
            <motion.button
              type="button"
              {...buttonTapPreset}
              onClick={() => navigateTo('home', 'sanctuary-boutique')}
              className="px-6 py-3 liquid-glass text-xs uppercase tracking-widest font-semibold transition-colors cursor-pointer rounded-full"
            >
              Shop Boutique
            </motion.button>
          </div>
        </div>
      </section>

      {/* Lightbox Modal with shared element transition */}
      {selectedItem && (
        <PortfolioLightboxModal
          item={selectedItem}
          onClose={() => setSelectedItemIndex(null)}
          onNext={handleNext}
          onPrev={handlePrev}
          currentIndex={selectedItemIndex!}
          totalCount={PORTFOLIO_ITEMS.length}
        />
      )}
    </div>
  );
};
