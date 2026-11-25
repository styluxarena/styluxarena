import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import { PORTFOLIO_ITEMS, PortfolioItem } from '../data/portfolio';
import { HERO_STACK_ITEMS } from '../data/heroStack';
import { AboutHeroStack } from './AboutHeroStack';
import { VideoStatusWall } from './VideoStatusWall';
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
  MessageCircle,
  ArrowRight,
  Calendar,
} from 'lucide-react';

const PORTFOLIO_VIDEOS = PORTFOLIO_ITEMS.filter((item) => item.type === 'video');
const PORTFOLIO_PHOTOS = PORTFOLIO_ITEMS.filter((item) => item.type === 'image');

export interface LightboxProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onNext?: () => void;
  onPrev?: () => void;
  currentIndex?: number;
  totalCount?: number;
  disableLayoutId?: boolean;
}

export const PortfolioLightboxModal: React.FC<LightboxProps> = ({
  item,
  onClose,
  onNext,
  onPrev,
  currentIndex,
  totalCount,
  disableLayoutId = false,
}) => {
  const { openBooking } = useShop();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!item) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && onNext) onNext();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose, onNext, onPrev]);

  if (!item) return null;

  const whatsappBookingMessage = `Hello Stylux Arena! I would like to book a session for "${item.title}" (${item.subtitle}${
    item.practitioner ? ` · ${item.practitioner}` : ''
  }).`;

  const modalContent = (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] overflow-y-auto overscroll-contain flex items-center justify-center p-2 sm:p-6 lg:p-10">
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
          layoutId={disableLayoutId ? undefined : `portfolio-card-${item.id}`}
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

          {/* Modal Footer Description & Booking Actions */}
          <div className="p-4 sm:p-5 border-t border-white/10 bg-white/[0.02] flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs">
            <div className="space-y-1 max-w-2xl">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#d4af37] font-semibold block">
                {item.subtitle} &bull; {item.practitioner}
              </span>
              <p className="text-[#d0c5af] font-light leading-relaxed">
                {item.description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={`https://wa.me/2347030343722?text=${encodeURIComponent(whatsappBookingMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-bold text-[11px] uppercase tracking-wider shadow-[0_4px_16px_rgba(212,175,55,0.3)] transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Book on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  openBooking('I', item.title);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full liquid-glass-control text-[#FAF7F2] font-semibold text-[11px] uppercase tracking-wider cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>In-App Booking</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );

  return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : null;
};

interface BentoTileProps {
  item: PortfolioItem;
  index: number;
  onSelect: () => void;
}

const BentoTile: React.FC<BentoTileProps> = ({ item, index, onSelect }) => {
  const { theme } = useShop();
  const isLight = theme === 'light';
  const isVideo = item.type === 'video';
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  // Balanced Asymmetric 3-Column Bento Grid Span Logic for Photos & Videos:
  const isHero = index === 0 || (!isVideo && index % 9 === 0) || (isVideo && index % 10 === 6);
  const isWide = !isHero && ((isVideo && index % 3 === 0) || (!isVideo && index % 7 === 4));
  const isTall = !isHero && !isWide && !isVideo && (index % 5 === 2 || index % 11 === 4);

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
          <div
            className={`relative w-full h-full flex items-center justify-center overflow-hidden ${
              isLight ? 'bg-neutral-100' : 'bg-[#0c0c0f]'
            }`}
          >
            <img
              src={item.src}
              alt={item.title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-103"
            />
            <div
              className={`absolute inset-0 pointer-events-none ${
                isLight
                  ? 'bg-gradient-to-t from-black/15 via-transparent to-transparent'
                  : 'bg-gradient-to-t from-[#0e0e12] via-[#0e0e12]/30 to-transparent'
              }`}
            />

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
      <div
        className={`relative z-10 p-6 flex flex-col justify-end transition-colors ${
          isLight
            ? 'bg-white border-t border-black/8'
            : 'theme-dark bg-gradient-to-t from-[#0e0e12] via-[#0e0e12]/95 to-transparent'
        }`}
      >
        <div>
          <span
            className={`text-[10px] uppercase tracking-wider font-semibold block mb-1 ${
              isLight ? 'text-[#997b25]' : 'text-[#d4af37]'
            }`}
          >
            {item.subtitle}
          </span>
          <h3
            className={`font-headline ${isHero ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'} font-normal transition-colors leading-snug mb-1.5 line-clamp-1 ${
              isLight
                ? 'text-[#121216] group-hover:text-[#997b25]'
                : 'text-[#FAF7F2] group-hover:text-[#d4af37]'
            }`}
          >
            {item.title}
          </h3>
          {(isHero || isWide) && (
            <p
              className={`text-xs font-light leading-relaxed line-clamp-2 mb-3 ${
                isLight ? 'text-[#524e45]' : 'text-white/75'
              }`}
            >
              {item.description}
            </p>
          )}
        </div>

        <div
          className={`pt-3 border-t flex items-center justify-between text-[11px] ${
            isLight ? 'border-black/10' : 'border-white/15'
          }`}
        >
          <span className={`font-light ${isLight ? 'text-[#524e45]' : 'text-white/75'}`}>
            By{' '}
            <strong className={`font-medium ${isLight ? 'text-[#121216]' : 'text-white'}`}>
              {item.practitioner}
            </strong>
          </span>
          <span
            className={`text-[10px] uppercase tracking-widest font-semibold group-hover:translate-x-0.5 transition-transform ${
              isLight ? 'text-[#997b25]' : 'text-[#d4af37]'
            }`}
          >
            View Details
          </span>
        </div>
      </div>
    </motion.div>
  );
};

type LightboxSelection =
  | { source: 'photos'; index: number }
  | { source: 'hero'; index: number }
  | null;

export const PortfolioPage: React.FC = () => {
  const { navigateTo } = useShop();
  const [lightbox, setLightbox] = useState<LightboxSelection>(null);

  const activeItems =
    lightbox?.source === 'hero'
      ? HERO_STACK_ITEMS
      : PORTFOLIO_PHOTOS;
  const selectedItem = lightbox !== null ? activeItems[lightbox.index] ?? null : null;

  const handleNext = () => {
    if (lightbox !== null) {
      setLightbox({
        source: lightbox.source,
        index: (lightbox.index + 1) % activeItems.length,
      });
    }
  };

  const handlePrev = () => {
    if (lightbox !== null) {
      setLightbox({
        source: lightbox.source,
        index: (lightbox.index - 1 + activeItems.length) % activeItems.length,
      });
    }
  };

  return (
    <div className="w-full min-h-screen">
      {/* 1. About Stylux Arena Intro & Quick Metrics (Moved to Top) */}
      <section className="w-full pt-10 sm:pt-14 pb-10 sm:pb-14 border-b border-white/10">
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

          <div className="max-w-3xl space-y-5">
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
        </div>
      </section>

      {/* 2. Tilted 3-Row Interactive Sliding Gallery (Moved Below Text Block) */}
      <section className="w-full border-b border-white/10">
        <div className="w-full relative overflow-hidden h-[380px] sm:h-[460px] md:h-[510px] lg:h-[560px]">
          <AboutHeroStack
            onSelectImage={(index) => setLightbox({ source: 'hero', index })}
          />
        </div>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16 py-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono opacity-65">
          <span>Drag, swipe, or scroll horizontally across any row</span>
          <span className="text-[#d4af37]">Click any look for full details &amp; booking</span>
        </div>
      </section>

      {/* 3. How It Helps You (4-Step Customer Guide) */}
      <section className="w-full py-12 sm:py-16 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16 space-y-6">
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
      </section>

      {/* 4. Client Work & Lookbook Gallery: Multi-Reel Video Status Wall + Photo Bento Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16 py-12 sm:py-20 space-y-16">
        <div className="space-y-10">
          <div className="space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37]">
              Real Salon Results
            </span>
            <h2 className="font-headline text-2xl sm:text-4xl font-bold">
              Client Work &amp; Lookbook Gallery
            </h2>
            <p className="text-xs sm:text-sm opacity-70 max-w-2xl">
              Watch our 14 studio motion reels in live status format, then explore all {PORTFOLIO_PHOTOS.length} finished lookbook photos below. Click any reel or photo to view details and book a session for that look.
            </p>
          </div>

          {/* Multi-Reel WhatsApp Status Video Wall (All 14 Videos) */}
          <VideoStatusWall videos={PORTFOLIO_VIDEOS} />
        </div>

        {/* Photo Lookbook Bento Grid (45 Photos Only) */}
        <div className="space-y-8 pt-6 border-t border-white/10">
          <div className="space-y-1.5">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37] font-semibold">
              Finished Lookbook · {PORTFOLIO_PHOTOS.length} Photos
            </span>
            <h3 className="font-headline text-xl sm:text-3xl font-bold">
              Client Photo Archive
            </h3>
            <p className="text-xs sm:text-sm opacity-70 max-w-xl">
              Click any photo below to inspect the styling details and book your own session for that look.
            </p>
          </div>

          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.04 }}
            className="grid grid-flow-dense grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 auto-rows-[340px] sm:auto-rows-[380px] md:auto-rows-[420px]"
          >
            {PORTFOLIO_PHOTOS.map((item, index) => (
              <BentoTile
                key={item.id}
                item={item}
                index={index}
                onSelect={() => setLightbox({ source: 'photos', index })}
              />
            ))}
          </motion.div>
        </div>

        {/* Bottom About Conclusion Banner */}
        <div className="mt-20 p-8 sm:p-12 liquid-glass rounded-3xl text-center max-w-2xl mx-auto space-y-4">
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

      {/* Lightbox Modal with style details & booking actions */}
      {selectedItem && lightbox && (
        <PortfolioLightboxModal
          item={selectedItem}
          onClose={() => setLightbox(null)}
          onNext={handleNext}
          onPrev={handlePrev}
          currentIndex={lightbox.index}
          totalCount={activeItems.length}
          disableLayoutId={lightbox.source !== 'photos'}
        />
      )}
    </div>
  );
};
