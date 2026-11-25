import React, { useEffect, useRef } from 'react';
import { HERO_STACK_ITEMS } from '../data/heroStack';
import { useShop } from '../context/ShopContext';

interface AboutHeroStackProps {
  onSelectImage: (index: number) => void;
}

interface IndexedStackItem {
  item: (typeof HERO_STACK_ITEMS)[number];
  originalIndex: number;
}

const buildRowEntries = (indices: number[]): IndexedStackItem[] => {
  const base = indices.map((idx) => ({
    item: HERO_STACK_ITEMS[idx],
    originalIndex: idx,
  }));
  // Repeat twice per half-track so even ultra-wide screens never show an empty gap
  return [...base, ...base];
};

const ROW_1_ENTRIES = buildRowEntries([0, 1, 2, 3, 4]);
const ROW_2_ENTRIES = buildRowEntries([5, 6, 7, 8]);
const ROW_3_ENTRIES = buildRowEntries([9, 10, 11, 12]);

const wrapOffset = (val: number, half: number): number => {
  if (half <= 0) return 0;
  let next = val % half;
  if (next > 0) next -= half;
  return next;
};

interface StackRowProps {
  entries: IndexedStackItem[];
  speedPxPerSec: number; // positive = scroll right, negative = scroll left
  isLight: boolean;
  onSelectImage: (index: number) => void;
  rowLabel: string;
}

const StackRow: React.FC<StackRowProps> = ({
  entries,
  speedPxPerSec,
  isLight,
  onSelectImage,
  rowLabel,
}) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const halfWidthRef = useRef<number>(0);
  const offsetRef = useRef<number>(0);
  const isHoveredRef = useRef<boolean>(false);
  const isDraggingRef = useRef<boolean>(false);
  const didDragRef = useRef<boolean>(false);

  const applyTransform = () => {
    if (!trackRef.current) return;
    offsetRef.current = wrapOffset(offsetRef.current, halfWidthRef.current);
    trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
  };

  // Measure half-track width & run smooth 60fps rAF auto-glide when idle
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateMetrics = () => {
      const nextHalf = track.scrollWidth / 2;
      if (nextHalf > 0) {
        if (halfWidthRef.current === 0) {
          offsetRef.current = -nextHalf / 2;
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

      if (!reducedMotion && !isHoveredRef.current && !isDraggingRef.current && halfWidthRef.current > 0) {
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
  }, [speedPxPerSec]);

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
    didDragRef.current = false;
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
        if (Math.abs(totalDx) > 8) {
          didDragRef.current = true;
        }
        offsetRef.current += dx;
        applyTransform();
      }
    };

    const cleanup = () => {
      isDraggingRef.current = false;
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', cleanup);
      window.removeEventListener('pointercancel', cleanup);
      // Clear drag flag after the click event phase finishes
      requestAnimationFrame(() => {
        didDragRef.current = false;
      });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', cleanup);
    window.addEventListener('pointercancel', cleanup);
  };

  const handleClickCapture = (e: React.MouseEvent) => {
    if (didDragRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const renderCard = (entry: IndexedStackItem, keyPrefix: string, isDuplicate = false) => (
    <button
      key={`${keyPrefix}-${entry.item.id}`}
      type="button"
      tabIndex={isDuplicate ? -1 : 0}
      aria-hidden={isDuplicate || undefined}
      aria-label={isDuplicate ? undefined : `Inspect and book ${entry.item.title}`}
      onClick={() => onSelectImage(entry.originalIndex)}
      className={`group relative shrink-0 w-[175px] sm:w-[230px] md:w-[265px] lg:w-[300px] aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] ${
        isLight
          ? 'bg-white border border-black/10 shadow-[0_12px_28px_-10px_rgba(17,22,36,0.16)] hover:border-[#d4af37]/80'
          : 'bg-[#141418] border border-white/12 shadow-[0_14px_32px_-10px_rgba(0,0,0,0.72)] hover:border-[#d4af37]/80'
      }`}
    >
      <img
        src={entry.item.src}
        alt={isDuplicate ? '' : entry.item.title}
        loading="eager"
        decoding="async"
        draggable={false}
        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105 pointer-events-none"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </button>
  );

  return (
    <div
      ref={rowRef}
      aria-label={rowLabel}
      style={{ touchAction: 'pan-y' }}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      onPointerDown={handlePointerDown}
      onClickCapture={handleClickCapture}
      className="hero-stack-row w-full overflow-visible cursor-grab active:cursor-grabbing"
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        <div className="flex shrink-0 gap-2.5 sm:gap-3.5 pr-2.5 sm:pr-3.5">
          {entries.map((entry, idx) => renderCard(entry, `a-${idx}`, false))}
        </div>
        <div className="flex shrink-0 gap-2.5 sm:gap-3.5 pr-2.5 sm:pr-3.5" aria-hidden="true">
          {entries.map((entry, idx) => renderCard(entry, `b-${idx}`, true))}
        </div>
      </div>
    </div>
  );
};

export const AboutHeroStack: React.FC<AboutHeroStackProps> = ({ onSelectImage }) => {
  const { theme } = useShop();
  const isLight = theme === 'light';

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none transition-colors duration-300 ${
        isLight ? 'bg-[#f5f4f0]' : 'bg-[#08080b]'
      }`}
    >
      {/* Tilted 3-Row Continuous & Scrollable Gallery */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="w-[145vw] sm:w-[135vw] lg:w-[128vw] shrink-0 flex flex-col gap-2.5 sm:gap-3.5 will-change-transform"
          style={{ transform: 'rotate(-11deg)' }}
        >
          {/* Row 1: Auto-glides right, draggable & wheel-scrollable */}
          <StackRow
            entries={ROW_1_ENTRIES}
            speedPxPerSec={40}
            isLight={isLight}
            onSelectImage={onSelectImage}
            rowLabel="Lookbook showcase row 1"
          />

          {/* Row 2: Auto-glides left, draggable & wheel-scrollable */}
          <StackRow
            entries={ROW_2_ENTRIES}
            speedPxPerSec={-46}
            isLight={isLight}
            onSelectImage={onSelectImage}
            rowLabel="Lookbook showcase row 2"
          />

          {/* Row 3: Auto-glides right, draggable & wheel-scrollable */}
          <StackRow
            entries={ROW_3_ENTRIES}
            speedPxPerSec={35}
            isLight={isLight}
            onSelectImage={onSelectImage}
            rowLabel="Lookbook showcase row 3"
          />
        </div>
      </div>

      {/* Top & Bottom Edge Fades so tilted rows blend seamlessly into adjacent sections */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-16 sm:h-24 ${
          isLight
            ? 'bg-gradient-to-b from-[#f5f4f0] via-[#f5f4f0]/45 to-transparent'
            : 'bg-gradient-to-b from-[#0c0c10] via-[#0c0c10]/45 to-transparent'
        }`}
      />
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-24 ${
          isLight
            ? 'bg-gradient-to-t from-[#f5f4f0] via-[#f5f4f0]/55 to-transparent'
            : 'bg-gradient-to-t from-[#0c0c10] via-[#0c0c10]/55 to-transparent'
        }`}
      />
    </div>
  );
};
