import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PortfolioItem } from '../data/portfolio';
import { useShop } from '../context/ShopContext';
import { Play, ChevronLeft, ChevronRight, Sparkles, Pause, SkipForward } from 'lucide-react';

interface VideoStatusWallProps {
  videos: PortfolioItem[];
}

interface StatusChannelConfig {
  id: string;
  label: string;
  subtitle: string;
  indices: number[];
  intervalMs: number;
}

const STATUS_CHANNELS: StatusChannelConfig[] = [
  {
    id: 'channel-silk',
    label: 'Silk & Sleek',
    subtitle: 'Raw Virgin & Glass Press',
    indices: [0, 5, 9, 10],
    intervalMs: 6500,
  },
  {
    id: 'channel-color',
    label: 'Color & Balayage',
    subtitle: 'Hand-Painted Dimension',
    indices: [1, 4, 7, 11],
    intervalMs: 7600,
  },
  {
    id: 'channel-lace',
    label: 'Lace & Waves',
    subtitle: 'HD Melts & Blowouts',
    indices: [2, 6, 13],
    intervalMs: 8300,
  },
  {
    id: 'channel-grooming',
    label: 'Grooming & Fades',
    subtitle: 'Precision Taper & Beard',
    indices: [3, 8, 12],
    intervalMs: 7100,
  },
];

interface StatusReelCardProps {
  channel: StatusChannelConfig;
  channelEntries: { item: PortfolioItem; globalIndex: number }[];
  forcedGlobalIndex?: number | null;
  onActiveChange: (channelId: string, globalIndex: number) => void;
  isLight: boolean;
}

const StatusReelCard: React.FC<StatusReelCardProps> = ({
  channel,
  channelEntries,
  forcedGlobalIndex,
  onActiveChange,
  isLight,
}) => {
  const [slotIndex, setSlotIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const elapsedRef = useRef(0);

  const count = channelEntries.length;
  const activeEntry = channelEntries[slotIndex] ?? channelEntries[0];

  // Allow bottom quick-jump pills to switch this reel directly to a chosen video
  useEffect(() => {
    if (forcedGlobalIndex === undefined || forcedGlobalIndex === null) return;
    const matchIdx = channelEntries.findIndex((e) => e.globalIndex === forcedGlobalIndex);
    if (matchIdx !== -1) {
      elapsedRef.current = 0;
      setProgress(0);
      setSlotIndex(matchIdx);
    }
  }, [forcedGlobalIndex, channelEntries]);

  useEffect(() => {
    if (activeEntry) {
      onActiveChange(channel.id, activeEntry.globalIndex);
    }
  }, [channel.id, activeEntry, onActiveChange]);

  useEffect(() => {
    if (count <= 1) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || isPaused) return;

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - lastTs, 100);
      lastTs = now;
      elapsedRef.current += dt;

      const ratio = elapsedRef.current / channel.intervalMs;
      if (ratio >= 1) {
        elapsedRef.current = 0;
        setProgress(0);
        setSlotIndex((prev) => (prev + 1) % count);
      } else {
        setProgress(ratio);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [count, channel.intervalMs, isPaused, slotIndex]);

  if (!activeEntry) return null;

  const jumpToSlot = (nextSlot: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    elapsedRef.current = 0;
    setProgress(0);
    setSlotIndex(((nextSlot % count) + count) % count);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => jumpToSlot(slotIndex + 1)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          jumpToSlot(slotIndex + 1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          jumpToSlot(slotIndex + 1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          jumpToSlot(slotIndex - 1);
        }
      }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label={`${channel.label}: ${activeEntry.item.title}. Click to switch to next video.`}
      className={`group relative aspect-[9/15] rounded-3xl overflow-hidden cursor-pointer select-none transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] ${
        isLight
          ? 'bg-[#0e0e13] border border-black/15 shadow-[0_20px_48px_-14px_rgba(17,22,36,0.28)] hover:border-[#d4af37]'
          : 'bg-[#0b0b0f] border border-white/15 shadow-[0_22px_50px_-14px_rgba(0,0,0,0.8)] hover:border-[#d4af37]/80'
      }`}
    >
      {/* Live Auto-Playing Story Video */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeEntry.item.id}
          initial={{ opacity: 0.35, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.35 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="absolute inset-0 bg-[#0b0b0f]"
        >
          <video
            src={activeEntry.item.src}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-104 pointer-events-none"
          />
        </motion.div>
      </AnimatePresence>

      {/* Top & Bottom Cinema Gradients for Crisp Legibility */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/80 via-black/35 to-transparent z-10" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/95 via-black/65 to-transparent z-10" />

      {/* Top WhatsApp-Status Segmented Progress Bars + Channel Header */}
      <div className="absolute inset-x-0 top-0 p-3.5 sm:p-4 z-20 space-y-3">
        {/* Progress Segments */}
        <div className="flex items-center gap-1.5">
          {channelEntries.map((entry, idx) => {
            const fillPct =
              idx < slotIndex ? 100 : idx === slotIndex ? Math.min(progress * 100, 100) : 0;
            return (
              <button
                key={entry.item.id}
                type="button"
                aria-label={`Switch to story ${idx + 1}: ${entry.item.title}`}
                onClick={(e) => jumpToSlot(idx, e)}
                className="h-[3.5px] flex-1 rounded-full bg-white/25 overflow-hidden cursor-pointer hover:h-[5px] transition-all"
              >
                <div
                  className="h-full bg-[#d4af37] rounded-full"
                  style={{ width: `${fillPct}%` }}
                />
              </button>
            );
          })}
        </div>

        {/* Status Channel Identity Row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            {/* WhatsApp-style segmented status ring */}
            <div className="relative w-9 h-9 rounded-full p-[2px] border-2 border-dashed border-[#d4af37] shrink-0 flex items-center justify-center bg-black/50 backdrop-blur-md">
              <span className="w-full h-full rounded-full bg-[#d4af37]/20 flex items-center justify-center text-[#d4af37]">
                {isPaused ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5 ml-0.5 fill-current" />
                )}
              </span>
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-white truncate tracking-wide">
                {channel.label}
              </div>
              <div className="text-[10px] text-white/70 truncate font-mono">
                {channel.subtitle}
              </div>
            </div>
          </div>

          <span className="shrink-0 px-2 py-0.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[10px] font-mono text-[#d4af37]">
            {slotIndex + 1}/{count}
          </span>
        </div>
      </div>

      {/* Hover Previous / Next Story Stepper Buttons */}
      {count > 1 && (
        <div className="absolute inset-x-2.5 top-1/2 -translate-y-1/2 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-20 pointer-events-none">
          <button
            type="button"
            onClick={(e) => jumpToSlot(slotIndex - 1, e)}
            aria-label={`Previous story in ${channel.label}`}
            className="pointer-events-auto w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white hover:border-[#d4af37] hover:text-[#d4af37] flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={(e) => jumpToSlot(slotIndex + 1, e)}
            aria-label={`Next story in ${channel.label}`}
            className="pointer-events-auto w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white hover:border-[#d4af37] hover:text-[#d4af37] flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Bottom Story Caption */}
      <div className="absolute inset-x-0 bottom-0 p-4 z-20 space-y-2.5">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#d4af37] font-semibold block">
            {activeEntry.item.subtitle}
          </span>
          <h4 className="font-headline text-base sm:text-lg font-bold text-white leading-snug line-clamp-2 mt-0.5 group-hover:text-[#f5d77f] transition-colors">
            {activeEntry.item.title}
          </h4>
          <p className="text-[11px] text-white/70 mt-1">
            By <strong className="text-white font-medium">{activeEntry.item.practitioner}</strong>
          </p>
        </div>

        <div className="pt-2 border-t border-white/15 flex items-center justify-between text-[10px] uppercase tracking-wider font-semibold text-white/90">
          <span className="inline-flex items-center gap-1.5 text-[#d4af37]">
            <SkipForward className="w-3.5 h-3.5" />
            <span>Tap for Next Video</span>
          </span>
          <span className="px-2 py-0.5 rounded-full bg-white/10 text-white/85">
            {isPaused ? 'Paused' : 'Auto'}
          </span>
        </div>
      </div>
    </div>
  );
};

export const VideoStatusWall: React.FC<VideoStatusWallProps> = ({ videos }) => {
  const { theme } = useShop();
  const isLight = theme === 'light';
  const [liveIndicesByChannel, setLiveIndicesByChannel] = useState<Record<string, number>>({});
  const [jumpRequest, setJumpRequest] = useState<{ globalIndex: number; seq: number } | null>(null);

  const handleActiveChange = React.useCallback((channelId: string, globalIndex: number) => {
    setLiveIndicesByChannel((prev) =>
      prev[channelId] === globalIndex ? prev : { ...prev, [channelId]: globalIndex }
    );
  }, []);

  const liveGlobalSet = new Set(Object.values(liveIndicesByChannel));

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37] font-semibold inline-flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Motion Status Reels · {videos.length} Live Stories</span>
          </span>
          <h3 className="font-headline text-xl sm:text-3xl font-bold">
            Live Salon Motion Reels
          </h3>
          <p className="text-xs sm:text-sm opacity-75 max-w-2xl">
            Four synchronized status channels auto-cycle through all {videos.length} studio videos. Hover to pause, or click any reel card to switch to the next video.
          </p>
        </div>
      </div>

      {/* 4 Multi-Reel Vertical Status Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {STATUS_CHANNELS.map((channel) => {
          const entries = channel.indices
            .filter((idx) => videos[idx] !== undefined)
            .map((idx) => ({ item: videos[idx], globalIndex: idx }));

          const isTargetChannel =
            jumpRequest !== null && channel.indices.includes(jumpRequest.globalIndex);

          return (
            <StatusReelCard
              key={channel.id}
              channel={channel}
              channelEntries={entries}
              forcedGlobalIndex={isTargetChannel ? jumpRequest.globalIndex : null}
              onActiveChange={handleActiveChange}
              isLight={isLight}
            />
          );
        })}
      </div>

      {/* All 14 Status Stories Quick-Jump Ring Strip */}
      <div className="pt-2">
        <div className="flex items-center gap-2 mb-2.5">
          <span className="text-[10px] font-mono uppercase tracking-widest opacity-60">
            Jump to Any Video Story ({videos.length})
          </span>
        </div>
        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-2">
          {videos.map((vid, idx) => {
            const isLiveNow = liveGlobalSet.has(idx);
            return (
              <button
                key={vid.id}
                type="button"
                onClick={() => setJumpRequest((prev) => ({ globalIndex: idx, seq: (prev?.seq ?? 0) + 1 }))}
                className={`shrink-0 inline-flex items-center gap-2.5 px-3 py-2 rounded-full border text-left transition-all cursor-pointer ${
                  isLiveNow
                    ? isLight
                      ? 'bg-[#d4af37]/15 border-[#d4af37] text-[#121216] shadow-sm'
                      : 'bg-[#d4af37]/15 border-[#d4af37] text-[#FAF7F2] shadow-sm'
                    : isLight
                    ? 'bg-white/75 border-black/10 text-[#17161a] hover:border-[#d4af37]/60'
                    : 'bg-white/[0.04] border-white/10 text-[#e4e1e7] hover:border-[#d4af37]/60'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-mono font-bold shrink-0 ${
                    isLiveNow
                      ? 'bg-[#d4af37] text-[#121216]'
                      : 'bg-[#d4af37]/15 text-[#d4af37] border border-[#d4af37]/40'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-xs font-medium whitespace-nowrap max-w-[165px] truncate">
                  {vid.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
