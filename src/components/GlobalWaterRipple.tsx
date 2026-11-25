import React, { useEffect, useRef } from 'react';
import { useShop } from '../context/ShopContext';
import { WaterRipple, WaterRippleOptions } from '../utils/waterRipple';

export const WATER_RIPPLE_CONFIG: WaterRippleOptions = {
  hoverRipples: true,
  hoverStrength: 0.024,
  clickStrength: 0.032,
  rippleSpeed: 0.8,
  rippleSize: 40,
  hoverFade: 0.55,
  clickFade: 0.85,
  objectFit: 'cover',
  overlayMode: true,
  eventTarget: 'window',
};

const getThemeColors = (theme: 'dark' | 'light') =>
  theme === 'light'
    ? {
        highlightColor: 'rgba(255, 255, 255, 0.85)',
        troughColor: 'rgba(2, 110, 115, 0.36)',
      }
    : {
        highlightColor: 'rgba(255, 248, 225, 0.72)',
        troughColor: 'rgba(2, 12, 16, 0.52)',
      };

/**
 * Full-viewport WebGL water ripple overlay mounted at the app shell level
 * so every click and hover across all pages produces circular water ripples.
 */
export const GlobalWaterRipple: React.FC = () => {
  const { theme } = useShop();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rippleRef = useRef<WaterRipple | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let instance: WaterRipple | null = null;
    try {
      instance = new WaterRipple(canvas, {
        ...WATER_RIPPLE_CONFIG,
        ...getThemeColors(theme),
      });
      rippleRef.current = instance;
      (window as Window & { __styluxWaterRipple?: WaterRipple }).__styluxWaterRipple = instance;
    } catch {
      // Gracefully degrade when WebGL is unavailable
      rippleRef.current = null;
    }

    return () => {
      if (instance) {
        instance.destroy();
      }
      if (rippleRef.current === instance) {
        rippleRef.current = null;
      }
      const win = window as Window & { __styluxWaterRipple?: WaterRipple };
      if (win.__styluxWaterRipple === instance) {
        delete win.__styluxWaterRipple;
      }
    };
  }, []);

  useEffect(() => {
    rippleRef.current?.updateOptions(getThemeColors(theme));
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-[90]"
    />
  );
};
