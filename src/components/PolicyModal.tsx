import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import {
  X,
  ShieldCheck,
  Truck,
  Calendar,
  Ruler,
  Droplets,
  CheckCircle,
} from 'lucide-react';

export const PolicyModal: React.FC = () => {
  const { isPolicyOpen, setIsPolicyOpen } = useShop();
  const [activeTab, setActiveTab] = useState<'sizing' | 'haircare' | 'appointment' | 'shipping'>('sizing');

  if (!isPolicyOpen) return null;

  return (
    <AnimatePresence>
      <div
        id="policy-modal-overlay"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsPolicyOpen(false)}
          className="fixed inset-0 bg-[#0b0b0e]/80 backdrop-blur-md cursor-pointer"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 15 }}
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          className="relative bg-[#141418]/90 backdrop-blur-2xl text-[#FAF7F2] w-full max-w-4xl shadow-[0_24px_64px_rgba(0,0,0,0.7)] border border-white/20 flex flex-col overflow-hidden max-h-[90vh] z-10"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-white/[0.02] border-b border-white/10 px-6 py-5 text-[#FAF7F2] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 border border-[#d4af37]/40 flex items-center justify-center bg-white/[0.05] text-[#d4af37] backdrop-blur-sm">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-headline text-base sm:text-lg text-[#FAF7F2] uppercase tracking-wider font-normal">
                  Atelier Standards, Sizing &amp; Policies
                </h2>
                <p className="text-xs text-[#a8a192] font-light">
                  Measurement guidelines, preservation rituals &amp; transparent concierge terms
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsPolicyOpen(false)}
              className="p-1 text-[#a8a192] hover:text-[#FAF7F2] transition-colors cursor-pointer"
              aria-label="Close policies modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="flex border-b border-white/10 bg-white/[0.015] px-6 pt-3 gap-2 overflow-x-auto no-scrollbar">
            {[
              { id: 'sizing', label: 'Wig Sizing & Fit Guide', icon: <Ruler className="w-3.5 h-3.5" /> },
              { id: 'haircare', label: 'Preservation & Washing Rituals', icon: <Droplets className="w-3.5 h-3.5" /> },
              { id: 'appointment', label: 'Salon Consultation Guidelines', icon: <Calendar className="w-3.5 h-3.5" /> },
              { id: 'shipping', label: 'White-Glove Shipping & Returns', icon: <Truck className="w-3.5 h-3.5" /> },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-3 text-xs uppercase tracking-widest font-semibold transition-all cursor-pointer whitespace-nowrap border-b-2 ${
                    isActive
                      ? 'text-[#d4af37] border-[#d4af37] bg-white/[0.04] backdrop-blur-md'
                      : 'text-[#a8a192] border-transparent hover:text-[#FAF7F2]'
                  }`}
                >
                  <span className={isActive ? 'text-[#d4af37]' : 'text-[#a8a192]'}>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content Area */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-xs text-[#a8a192] font-light leading-relaxed bg-white/[0.01] flex-1">
            {activeTab === 'sizing' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-headline text-base text-[#FAF7F2] uppercase tracking-wider font-normal mb-2 flex items-center gap-2">
                    <Ruler className="w-4 h-4 text-[#d4af37]" />
                    <span>Head Circumference Sizing Grid</span>
                  </h3>
                  <p>
                    All raw virgin lace pieces are custom constructed with stretch-fit mesh caps and adjustable elastic support bands.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-4 bg-white/[0.035] backdrop-blur-md border border-white/10 space-y-1">
                    <span className="text-[11px] uppercase tracking-wider text-[#d4af37] font-semibold block">Small Cap</span>
                    <p className="text-sm font-semibold text-[#FAF7F2]">21.0&quot; – 21.5&quot;</p>
                    <p className="text-[11px]">Best for petite head shapes or very flat cornrow foundations.</p>
                  </div>
                  <div className="p-4 bg-white/[0.035] backdrop-blur-md border border-[#d4af37]/50 space-y-1 shadow-sm">
                    <span className="text-[11px] uppercase tracking-wider text-[#d4af37] font-semibold block">Medium Cap (Standard)</span>
                    <p className="text-sm font-semibold text-[#FAF7F2]">22.0&quot; – 22.5&quot;</p>
                    <p className="text-[11px]">Universal luxury fit accommodating 85% of clients with natural braiding.</p>
                  </div>
                  <div className="p-4 bg-white/[0.035] backdrop-blur-md border border-white/10 space-y-1">
                    <span className="text-[11px] uppercase tracking-wider text-[#d4af37] font-semibold block">Large Cap</span>
                    <p className="text-sm font-semibold text-[#FAF7F2]">23.0&quot; – 23.5&quot;</p>
                    <p className="text-[11px]">Ideal for thick natural hair foundations or larger head profiles.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'haircare' && (
              <div className="space-y-4">
                <h3 className="font-headline text-base text-[#FAF7F2] uppercase tracking-wider font-normal flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-[#d4af37]" />
                  <span>Virgin Hair Maintenance Ritual</span>
                </h3>
                <div className="space-y-3">
                  <div className="p-4 bg-white/[0.035] backdrop-blur-md border border-white/10 space-y-1">
                    <h4 className="text-xs uppercase tracking-wider text-[#d4af37] font-semibold">1. Cleansing Protocol</h4>
                    <p>Submerge in lukewarm water with sulfate-free restorative shampoo. Comb gently from tip to root with a wide-tooth horn comb.</p>
                  </div>
                  <div className="p-4 bg-white/[0.035] backdrop-blur-md border border-white/10 space-y-1">
                    <h4 className="text-xs uppercase tracking-wider text-[#d4af37] font-semibold">2. Deep Hydration</h4>
                    <p>Apply botanical moisture mask for 25 minutes. Rinse thoroughly in cold water to seal the hair cuticle for mirror luster.</p>
                  </div>
                  <div className="p-4 bg-white/[0.035] backdrop-blur-md border border-white/10 space-y-1">
                    <h4 className="text-xs uppercase tracking-wider text-[#d4af37] font-semibold">3. Nocturnal Protection</h4>
                    <p>Always sleep in a 100% mulberry silk bonnet or on a silk pillowcase to prevent friction and shedding.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'appointment' && (
              <div className="space-y-4">
                <h3 className="font-headline text-base text-[#FAF7F2] uppercase tracking-wider font-normal flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#d4af37]" />
                  <span>Salon Concierge Guidelines</span>
                </h3>
                <div className="space-y-3">
                  <div className="p-4 bg-white/[0.035] backdrop-blur-md border border-white/10">
                    <p className="text-[#FAF7F2] font-normal mb-1">Punctuality &amp; Private Suites</p>
                    <p>We respect your privacy. Please arrive 10 minutes prior to your allocated slot for personalized cloakroom and refreshment service.</p>
                  </div>
                  <div className="p-4 bg-white/[0.035] backdrop-blur-md border border-white/10">
                    <p className="text-[#FAF7F2] font-normal mb-1">Rescheduling Discretion</p>
                    <p>We require 24 hours advance notice for complimentary appointment rescheduling.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div className="space-y-4">
                <h3 className="font-headline text-base text-[#FAF7F2] uppercase tracking-wider font-normal flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#d4af37]" />
                  <span>White-Glove Shipping &amp; Sanitary Returns</span>
                </h3>
                <div className="p-4 bg-white/[0.035] backdrop-blur-md border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-[#d4af37] font-semibold uppercase text-xs">
                    <CheckCircle className="w-4 h-4" />
                    <span>30-Day Sanitary Guarantee</span>
                  </div>
                  <p>
                    Unopened pieces with intact luxury seal tags may be returned within 30 days of arrival for exchange or full atelier refund.
                  </p>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
