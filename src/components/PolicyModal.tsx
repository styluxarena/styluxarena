import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import {
  X,
  ShieldCheck,
  Truck,
  RotateCcw,
  Calendar,
  Sparkles,
  HeartHandshake,
  CheckCircle,
} from 'lucide-react';

export const PolicyModal: React.FC = () => {
  const { isPolicyOpen, setIsPolicyOpen } = useShop();
  const [activeTab, setActiveTab] = useState<'appointment' | 'shipping' | 'returns' | 'hair'>('appointment');

  if (!isPolicyOpen) return null;

  return (
    <div
      id="policy-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="bg-white text-slate-900 w-full max-w-3xl rounded-2xl shadow-2xl border border-pink-200 flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-pink-500 via-rose-400 to-pink-600 px-6 py-4 text-white flex items-center justify-between shrink-0 shadow-md">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-white/20 backdrop-blur-md rounded-lg text-white">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest bg-white/20 px-2 py-0.5 rounded-full">
                Enhanced Beauty by June
              </span>
              <h2 className="text-base sm:text-lg font-black tracking-tight flex items-center gap-1.5">
                <span>Studio, Hair & Order Policies</span>
                <Sparkles className="w-4 h-4 text-amber-200" />
              </h2>
            </div>
          </div>

          <button
            onClick={() => setIsPolicyOpen(false)}
            className="p-1.5 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
            aria-label="Close policies modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Buttons */}
        <div className="flex border-b border-pink-100 bg-pink-50/50 px-6 pt-3 gap-2 overflow-x-auto no-scrollbar">
          {[
            { id: 'appointment', label: 'Appointment Policy', icon: <Calendar className="w-3.5 h-3.5" /> },
            { id: 'shipping', label: 'Shipping & Delivery', icon: <Truck className="w-3.5 h-3.5" /> },
            { id: 'returns', label: 'Returns & Exchanges', icon: <RotateCcw className="w-3.5 h-3.5" /> },
            { id: 'hair', label: '100% Virgin Hair Guarantee', icon: <Sparkles className="w-3.5 h-3.5" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-pink-600 text-pink-600 bg-white rounded-t-lg shadow-sm'
                  : 'border-transparent text-slate-600 hover:text-pink-500'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs text-slate-600 leading-relaxed bg-white">
          {activeTab === 'appointment' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-pink-500" />
                <span>Studio Appointments & Booking Guidelines</span>
              </h3>
              <div className="bg-pink-50/50 p-4 rounded-xl border border-pink-100 space-y-2.5">
                <p>• <strong>Deposit Required:</strong> A deposit is required to secure your slot and is deducted from your total balance on appointment day.</p>
                <p>• <strong>Punctuality & Grace Period:</strong> A 15-minute grace period is granted. After 15 minutes, a $20 late fee applies. After 25 minutes, appointment may be rescheduled.</p>
                <p>• <strong>Wig Drop-Off for Customization:</strong> For frontal wig customization, please drop off or courier your unit 48 hours prior to your scheduled install date.</p>
                <p>• <strong>No Extra Guests:</strong> To maintain an intimate, tranquil studio sanctuary, extra guests without appointments are kindly asked to wait outside.</p>
              </div>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Truck className="w-4 h-4 text-pink-500" />
                <span>Worldwide Express Shipping</span>
              </h3>
              <div className="bg-pink-50/50 p-4 rounded-xl border border-pink-100 space-y-2.5">
                <p>• <strong>Processing Times:</strong> In-stock wigs, gloss, perfumes, and apparel ship within 24-48 business hours.</p>
                <p>• <strong>Custom Units:</strong> Pre-bleached & customized wigs require 3-5 business days craftsmanship before dispatch.</p>
                <p>• <strong>Delivery Speeds:</strong> Standard (3-5 days), Express Courier (1-2 days), International (5-7 days via DHL/FedEx Express).</p>
                <p>• <strong>Tracking:</strong> Real-time tracking numbers are emailed automatically upon dispatch.</p>
              </div>
            </div>
          )}

          {activeTab === 'returns' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-pink-500" />
                <span>Hygiene, Returns & Exchanges</span>
              </h3>
              <div className="bg-pink-50/50 p-4 rounded-xl border border-pink-100 space-y-2.5">
                <p>• <strong>Sanitary Standards:</strong> In compliance with international health and sanitation regulations, wigs whose lace has been cut, bleached, or worn cannot be returned.</p>
                <p>• <strong>30-Day Unopened Guarantee:</strong> Unaltered wigs in original packaging with tags intact are eligible for full refund or exchange within 30 days.</p>
                <p>• <strong>Apparels & Jewelry:</strong> 30-day seamless size exchanges for unworn clothing, robes, and jewelry.</p>
              </div>
            </div>
          )}

          {activeTab === 'hair' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-pink-500" />
                <span>100% Raw Virgin Human Hair Authenticity</span>
              </h3>
              <div className="bg-pink-50/50 p-4 rounded-xl border border-pink-100 space-y-2.5">
                <p>• <strong>Single Donor Raw Sourcing:</strong> All bundles and lace wigs are harvested from single donors with cuticles aligned intact.</p>
                <p>• <strong>Heat & Chemical Resilience:</strong> Safely bleach up to level #613 blonde, perm, color, or hot-tool style up to 450°F without synthetic melting or chemical smell.</p>
                <p>• <strong>Longevity:</strong> With proper weekly conditioning, our hair units last 3-5+ years of daily wear.</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-pink-50/30 border-t border-pink-100 flex justify-end">
          <button
            onClick={() => setIsPolicyOpen(false)}
            className="px-5 py-2 bg-pink-600 hover:bg-pink-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
          >
            I Understand
          </button>
        </div>

      </div>
    </div>
  );
};
