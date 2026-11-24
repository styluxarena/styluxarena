import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { springPhysics } from '../utils/motion';
import { useShop } from '../context/ShopContext';

const WHATSAPP_NUMBER = '2349163034346';
const PREFILLED_MESSAGE = "Hello Stylux Arena! I’d like to inquire about your services and availability.";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(PREFILLED_MESSAGE)}`;

/**
 * WhatsApp SVG Icon (Precision vector matching official WhatsApp brand guidelines)
 */
const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
  </svg>
);

export const WhatsAppChatButton: React.FC = () => {
  const { theme } = useShop();
  const [isHovered, setIsHovered] = useState(false);
  const triggerRef = useRef<HTMLAnchorElement>(null);

  const updateCoordinates = (e: React.MouseEvent<HTMLAnchorElement>, clamp: boolean = false) => {
    const rect = e.currentTarget.getBoundingClientRect();
    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;
    if (clamp) {
      x = Math.max(0, Math.min(rect.width, x));
      y = Math.max(0, Math.min(rect.height, y));
    }
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    updateCoordinates(e, true);
    setIsHovered(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    updateCoordinates(e, false);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    updateCoordinates(e, true);
    setIsHovered(false);
  };

  return (
    <aside
      aria-label="Direct WhatsApp Concierge"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 select-none pointer-events-auto"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={springPhysics}
        className="relative flex items-center"
      >
        {/* Floating Tooltip Label (Desktop & Tablet) */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, x: 10, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className={`hidden sm:flex items-center gap-2 mr-3 px-3.5 py-2 rounded-xl border shadow-xl text-xs whitespace-nowrap pointer-events-none transition-colors duration-300 ${
                theme === 'light'
                  ? 'bg-white/95 border-black/10 text-[#0f0e11]'
                  : 'liquid-glass-panel border-[#d4af37]/40 text-[#FAF7F2]'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
              <span className={`font-semibold ${theme === 'light' ? 'text-[#0f0e11]' : 'text-[#FAF7F2]'}`}>
                Chat with Stylux Arena
              </span>
              <span
                className={`text-[10px] font-mono tracking-wider font-bold ${
                  theme === 'light' ? 'text-[#997B25]' : 'text-[#d4af37]'
                }`}
              >
                WhatsApp
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* The Action Anchor Trigger */}
        <motion.a
          ref={triggerRef}
          id="whatsapp-chat-trigger"
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Stylux Arena on WhatsApp"
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.93 }}
          onMouseEnter={handleMouseEnter}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={
            {
              '--mouse-x': '50%',
              '--mouse-y': '50%',
            } as React.CSSProperties
          }
          className={`group relative w-13 h-13 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center cursor-pointer transition-all duration-300 ${
            theme === 'light'
              ? 'liquid-glass-control bg-white/95 border border-black/12 hover:border-[#997B25] shadow-[0_10px_28px_rgba(0,0,0,0.1)]'
              : 'liquid-glass-panel border border-[#d4af37]/35 hover:border-[#d4af37] shadow-[0_12px_32px_rgba(0,0,0,0.6)]'
          }`}
        >
          {/* Ambient Specular Outer Glow on Hover */}
          <div
            className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-400 pointer-events-none ${
              theme === 'light' ? 'bg-[#d4af37]/25' : 'bg-[#d4af37]/15'
            }`}
          />

          {/* Base Layer: WhatsApp Icon (Default resting state) */}
          <div
            className={`relative z-0 transition-transform duration-300 group-hover:rotate-6 ${
              theme === 'light'
                ? 'text-[#121216] group-hover:text-[#997B25]'
                : 'text-[#d4af37] group-hover:text-[#FAF7F2]'
            }`}
          >
            <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
          </div>

          {/* Cursor-Anchored Radial Wipe / Reveal Overlay */}
          <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none z-10">
            <div
              className={`absolute inset-0 flex items-center justify-center shadow-inner ${
                theme === 'light'
                  ? 'bg-gradient-to-br from-[#f7dc8d] via-[#d4af37] to-[#bf9722] text-[#000000]'
                  : 'bg-gradient-to-br from-[#f5d77f] via-[#d4af37] to-[#b38e22] text-[#000000]'
              }`}
              style={{
                clipPath: isHovered
                  ? 'circle(160% at var(--mouse-x, 50%) var(--mouse-y, 50%))'
                  : 'circle(0% at var(--mouse-x, 50%) var(--mouse-y, 50%))',
                transition: 'clip-path 400ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* WhatsApp Icon in Pitch Black Foreground */}
              <div className="text-[#000000] transition-transform duration-300 group-hover:rotate-6">
                <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
            </div>
          </div>

          {/* Online Live Status Pulse Beacon (Z-20, preserved on top) */}
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 z-20 pointer-events-none">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75" />
            <span
              className={`relative inline-flex rounded-full h-3.5 w-3.5 bg-[#25D366] border-2 transition-colors duration-300 ${
                theme === 'light' ? 'border-white' : 'border-[#121216]'
              }`}
            />
          </span>
        </motion.a>
      </motion.div>
    </aside>
  );
};
