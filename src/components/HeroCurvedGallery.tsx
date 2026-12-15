import React, { useEffect, useRef } from 'react';
import { mediaUrl } from '../lib/media';

const HERO_STACK_IMAGES: { src: string; alt: string }[] = [
  {
    src: mediaUrl('portfolio/hero-stack/0243f738-4c44-45d2-be18-741a781bd549.webp'),
    alt: 'Stylux Arena signature bohemian knotless braids',
  },
  {
    src: mediaUrl('portfolio/hero-stack/20f06943-cf9c-4aba-bd16-2934c8e21d00.webp'),
    alt: 'Stylux Arena bone-straight silk press and HD lace melt',
  },
  {
    src: mediaUrl('portfolio/hero-stack/2ca888a4-29be-42ca-a650-d70ec5fbd04f.webp'),
    alt: 'Stylux Arena sculpted stitch feed-in braids',
  },
  {
    src: mediaUrl('portfolio/hero-stack/686f5aa4-fe7c-431e-811d-857b872a579b.webp'),
    alt: 'Stylux Arena side-swept goddess braids with gold cuffs',
  },
  {
    src: mediaUrl('portfolio/hero-stack/886d0172-c3bb-406b-87d3-20bb7c44f3a2.webp'),
    alt: 'Stylux Arena voluminous body wave wig installation',
  },
  {
    src: mediaUrl('portfolio/hero-stack/3f4aebe7-833d-4f89-8865-cd9843e27ffc.webp'),
    alt: 'Stylux Arena intricate spiral tribal cornrow artistry',
  },
  {
    src: mediaUrl('portfolio/hero-stack/8f35a2cd-4d8d-41f9-92c8-4bbc1695b865.webp'),
    alt: 'Stylux Arena precision hair styling showcase',
  },
  {
    src: mediaUrl('portfolio/hero-stack/9b5fb15a-62d1-486d-a69b-9121f8f0f771.webp'),
    alt: 'Stylux Arena luxury salon transformation',
  },
  {
    src: mediaUrl('portfolio/hero-stack/9c2c8a93-ad9b-4c33-be54-0a4922a8180f.webp'),
    alt: 'Stylux Arena bespoke braided crown styling',
  },
  {
    src: mediaUrl('portfolio/hero-stack/9d11fe36-0cfa-435e-aa63-bf2284736f1a.webp'),
    alt: 'Stylux Arena custom hairline and silk finish',
  },
  {
    src: mediaUrl('portfolio/hero-stack/b1d81e48-9a4e-4404-b0e2-0a822e4a91ee.webp'),
    alt: 'Stylux Arena signature salon lookbook portrait',
  },
  {
    src: mediaUrl('portfolio/hero-stack/b2f0bca8-4d12-49b9-8995-02fe0c2056a3.webp'),
    alt: 'Stylux Arena editorial hair care and styling',
  },
  {
    src: mediaUrl('portfolio/hero-stack/fef487d9-de74-4653-ad22-db38b9e920a0.webp'),
    alt: 'Stylux Arena virgin hair and refined finish',
  },
];

interface HeroCurvedGalleryProps {
  onCardClick?: () => void;
  className?: string;
}

const TOTAL_CARDS = HERO_STACK_IMAGES.length;

// Symmetric U-shaped concave pitch integral around center d = 0 (s = 0.5):
// Gentle across the middle bowl, widening smoothly on the outer curve
function symmetricIntegral(d: number): number {
  const sign = d < 0 ? -1 : 1;
  const abs = Math.abs(d);
  return 0.78 * d + sign * (0.52 / 3.4) * Math.pow(abs, 3.4);
}

const HALF_SPAN = symmetricIntegral(1); // ~0.9329

function mapSToX(s: number, width: number): number {
  const d = (s - 0.5) * 2;
  return ((symmetricIntegral(d) + HALF_SPAN) / (2 * HALF_SPAN)) * width;
}

// Smooth U-shaped height curve H(s): wide gentle bowl across the center, sweeping smoothly upward on both sides
function curveHeightAtS(s: number, containerH: number): number {
  const dist = Math.min(1.18, Math.abs((s - 0.5) * 2));
  const minH = containerH * 0.44;
  const maxH = containerH * 0.99;
  const curve = Math.pow(dist, 3.1);
  return Math.min(containerH * 1.12, minH + (maxH - minH) * curve);
}

const BASE_SCROLL_SPEED = 0.36; // continuous drift in cards per second
const MAX_MOMENTUM_SPEED = 9.0; // cap inertial flick burst in cards per second
const MOMENTUM_DAMPING = 2.6; // exponential decay factor per second

export const HeroCurvedGallery: React.FC<HeroCurvedGalleryProps> = ({
  onCardClick,
  className = 'h-[310px] sm:h-[385px] lg:h-[460px] xl:h-[500px]',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const phaseRef = useRef<number>(0);
  const momentumRef = useRef<number>(0);
  const dragStateRef = useRef<{
    isDragging: boolean;
    startX: number;
    lastX: number;
    lastMoveTime: number;
    movedPx: number;
    velocitySlotsPerSec: number;
  }>({
    isDragging: false,
    startX: 0,
    lastX: 0,
    lastMoveTime: 0,
    movedPx: 0,
    velocitySlotsPerSec: 0,
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastTime = performance.now();

    const layoutFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!prefersReduced && !dragStateRef.current.isDragging) {
        // Base continuous scroll + inertial swipe momentum that decays smoothly back to base speed
        const effectiveSpeed = BASE_SCROLL_SPEED + momentumRef.current;
        phaseRef.current =
          ((phaseRef.current + dt * effectiveSpeed) % TOTAL_CARDS + TOTAL_CARDS) % TOTAL_CARDS;

        if (Math.abs(momentumRef.current) > 0.01) {
          momentumRef.current *= Math.exp(-MOMENTUM_DAMPING * dt);
        } else {
          momentumRef.current = 0;
        }
      }

      const width = container.clientWidth;
      const height = container.clientHeight;
      if (width > 0 && height > 0) {
        const visibleSlots = width < 640 ? 3.5 : width < 1024 ? 5.2 : 7.0;
        const gapRatio = width < 640 ? 0.045 : 0.042;
        const phase = phaseRef.current;

        for (let i = 0; i < TOTAL_CARDS; i++) {
          const el = cardRefs.current[i];
          if (!el) continue;

          // Wrap slot index cleanly into [-1.8, TOTAL_CARDS - 1.8)
          let t = ((i - phase) % TOTAL_CARDS + TOTAL_CARDS) % TOTAL_CARDS;
          if (t > TOTAL_CARDS - 1.8) {
            t -= TOTAL_CARDS;
          }

          if (t < -1.5 || t > visibleSlots + 1.5) {
            el.style.opacity = '0';
            el.style.pointerEvents = 'none';
            el.style.transform = 'translate3d(-9999px, 0, 0)';
            continue;
          }

          const sStart = t / visibleSlots;
          const sEnd = (t + 1 - gapRatio) / visibleSlots;

          const xLeft = mapSToX(sStart, width);
          const xRight = mapSToX(sEnd, width);
          const cardW = Math.max(36, xRight - xLeft);

          // Sample 6 points across the card width along the smooth U-curve so top & bottom edges curve gracefully
          const SAMPLES = 5;
          const sampleHeights: number[] = [];
          let boxH = 0;
          for (let k = 0; k <= SAMPLES; k++) {
            const sk = sStart + ((sEnd - sStart) * k) / SAMPLES;
            const hk = curveHeightAtS(sk, height);
            sampleHeights.push(hk);
            if (hk > boxH) boxH = hk;
          }

          const yTop = (height - boxH) * 0.5;
          const topPts: string[] = [];
          const botPts: string[] = [];
          for (let k = 0; k <= SAMPLES; k++) {
            const xPct = ((k / SAMPLES) * 100).toFixed(2);
            const hk = sampleHeights[k];
            const topPct = (((boxH - hk) * 0.5) / boxH) * 100;
            const botPct = 100 - topPct;
            topPts.push(`${xPct}% ${topPct.toFixed(2)}%`);
            botPts.unshift(`${xPct}% ${botPct.toFixed(2)}%`);
          }

          const distMid = Math.abs(((sStart + sEnd) * 0.5 - 0.5) * 2);

          el.style.opacity = '1';
          el.style.pointerEvents = 'auto';
          el.style.width = `${cardW.toFixed(2)}px`;
          el.style.height = `${boxH.toFixed(2)}px`;
          el.style.zIndex = `${Math.round(10 + distMid * 20)}`;
          el.style.transform = `translate3d(${xLeft.toFixed(2)}px, ${yTop.toFixed(2)}px, 0)`;
          el.style.clipPath = `polygon(${topPts.join(', ')}, ${botPts.join(', ')})`;
        }
      }

      rafId = requestAnimationFrame(layoutFrame);
    };

    rafId = requestAnimationFrame(layoutFrame);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    momentumRef.current = 0;
    dragStateRef.current = {
      isDragging: true,
      startX: e.clientX,
      lastX: e.clientX,
      lastMoveTime: performance.now(),
      movedPx: 0,
      velocitySlotsPerSec: 0,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.isDragging) return;
    const now = performance.now();
    const dt = Math.max(0.004, (now - dragStateRef.current.lastMoveTime) / 1000);
    const dx = e.clientX - dragStateRef.current.lastX;
    dragStateRef.current.lastX = e.clientX;
    dragStateRef.current.lastMoveTime = now;
    dragStateRef.current.movedPx += Math.abs(dx);

    const width = containerRef.current?.clientWidth || 1200;
    const visibleSlots = width < 640 ? 3.5 : width < 1024 ? 5.2 : 7.0;
    const deltaSlots = (-dx / width) * visibleSlots;
    phaseRef.current = ((phaseRef.current + deltaSlots) % TOTAL_CARDS + TOTAL_CARDS) % TOTAL_CARDS;

    const instantVel = deltaSlots / dt;
    if (dt > 0.12) {
      dragStateRef.current.velocitySlotsPerSec = instantVel;
    } else {
      dragStateRef.current.velocitySlotsPerSec =
        dragStateRef.current.velocitySlotsPerSec * 0.55 + instantVel * 0.45;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.isDragging) return;
    const wasTap = dragStateRef.current.movedPx < 8;
    const timeSinceLastMove = (performance.now() - dragStateRef.current.lastMoveTime) / 1000;
    const rawVel = dragStateRef.current.velocitySlotsPerSec;

    dragStateRef.current.isDragging = false;
    dragStateRef.current.velocitySlotsPerSec = 0;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if capture already released
    }

    if (wasTap && onCardClick) {
      onCardClick();
      return;
    }

    // Apply inertial swipe boost on release so long/hard swipes glide fast then decelerate smoothly
    if (!wasTap) {
      const releaseFactor =
        timeSinceLastMove > 0.08 ? Math.max(0, 1 - (timeSinceLastMove - 0.08) * 10) : 1;
      const boostedVel = rawVel * 1.15 * releaseFactor;
      if (Math.abs(boostedVel) > 0.35) {
        momentumRef.current = Math.max(
          -MAX_MOMENTUM_SPEED,
          Math.min(MAX_MOMENTUM_SPEED, boostedVel)
        );
      }
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      aria-label="Continuous scrolling Stylux Arena lookbook gallery"
      className={`relative w-full ${className} overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing`}
    >
      {HERO_STACK_IMAGES.map((item, idx) => (
        <div
          key={item.src}
          ref={(el) => {
            cardRefs.current[idx] = el;
          }}
          style={{
            willChange: 'transform, width, height, clip-path',
            opacity: 0,
          }}
          className="absolute top-0 left-0 overflow-hidden rounded-none bg-[#f7f2e3]"
        >
          <img
            src={item.src}
            alt={item.alt}
            loading="eager"
            decoding="async"
            draggable={false}
            className="w-full h-full object-cover object-[50%_20%] pointer-events-none select-none"
          />
        </div>
      ))}
    </div>
  );
};
