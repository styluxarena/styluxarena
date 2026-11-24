import { Transition, Variants } from 'framer-motion';

/**
 * Shared Motion Tokens & Presets
 * Calibrated for luxury editorial restraint: smooth, organic spring physics and GPU-only transforms.
 */

// Restrained Spring Physics Token: stiffness 240, damping 28, mass 0.9
export const springPhysics: Transition = {
  type: 'spring',
  stiffness: 240,
  damping: 28,
  mass: 0.9,
};

// Snappy Micro Spring Token for taps and interactive buttons
export const buttonSpring: Transition = {
  type: 'spring',
  stiffness: 400,
  damping: 25,
  mass: 0.5,
};

// Smooth Luxury Cubic Easing Curve
export const luxuryEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const easeTransition: Transition = {
  duration: 0.45,
  ease: luxuryEase,
};

// Page and Route Crossfade + Settle Variants
export const pageVariants: Variants = {
  initial: {
    opacity: 0,
    y: 12,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.42,
      ease: luxuryEase,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: 0.28,
      ease: luxuryEase,
    },
  },
};

// Staggered Container Preset for Sections, Grids, and Lists
export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.04,
    },
  },
};

// Subtle Scroll-Triggered Tile Reveal Preset
export const bentoTileVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: springPhysics,
  },
};

// Fade Up Variant for Headings and Copy
export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: luxuryEase,
    },
  },
};

// Modal & Lightbox Spring Scale Entrance
export const modalVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
    y: 14,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: springPhysics,
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 10,
    transition: {
      duration: 0.22,
      ease: luxuryEase,
    },
  },
};

// Drawer Spring Slide Entrance
export const drawerVariants: Variants = {
  hidden: {
    x: '100%',
    opacity: 0.9,
  },
  visible: {
    x: 0,
    opacity: 1,
    transition: springPhysics,
  },
  exit: {
    x: '100%',
    opacity: 0.9,
    transition: {
      duration: 0.3,
      ease: luxuryEase,
    },
  },
};

// Backdrop Fade Preset
export const backdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.25 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2 },
  },
};

// Micro-Interaction Tap Presets (GPU-only transform)
export const buttonTapPreset = {
  whileHover: { scale: 1.02 },
  whileTap: { scale: 0.98 },
};

export const pillTapPreset = {
  whileHover: { scale: 1.03 },
  whileTap: { scale: 0.95 },
};

export const bentoHoverPreset = {
  whileHover: { y: -4, scale: 1.01 },
  whileTap: { scale: 0.985 },
};
