import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import {
  X,
  ShieldCheck,
  Truck,
  RotateCcw,
  Calendar,
  Sparkles,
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
      <div className="bg-white text-slate-900 w-full max-w-3xl rounded-3xl shadow-2xl border border-pink-200 flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-[#ff1379] via-[#ff4396] to-pink-500 border-b border-pink-300 px-6 py-4.5 text-white flex items-center justify-between shrink-0 shadow-md">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white/20 backdrop-blur-md rounded-2xl text-white shadow-md">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-white uppercase flex items-center gap-2">
                <span>Store & Salon Policies</span>
                <Sparkles className="w-4 h-4 text-yellow-300" />
              </h2>
              <p className="text-xs text-pink-100 font-medium">
                Transparent booking guidelines, shipping terms & hair care standards
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsPolicyOpen(false)}
            className="p-1.5 text-white hover:bg-white/20 rounded-xl transition-colors cursor-pointer"
            aria-label="Close policies modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Buttons */}
        <div className="flex border-b border-pink-200 bg-pink-50/50 px-6 pt-3 gap-2 overflow-x-auto no-scrollbar">
          {[
            { id: 'appointment', label: 'Salon Booking Policy', icon: <Calendar className="w-3.5 h-3.5" /> },
            { id: 'shipping', label: 'Shipping & Delivery', icon: <Truck className="w-3.5 h-3.5" /> },
            { id: 'returns', label: 'Returns & Hygiene', icon: <RotateCcw className="w-3.5 h-3.5" /> },
            { id: 'hair', label: 'Virgin Hair Guarantee', icon: <Sparkles className="w-3.5 h-3.5" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap uppercase tracking-wider ${
                activeTab === tab.id
                  ? 'border-pink-600 text-pink-600 bg-white rounded-t-2xl shadow-xs'
                  : 'border-transparent text-slate-500 hover:text-pink-600'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs text-slate-700 leading-relaxed bg-[#fff8fa]">
          {activeTab === 'appointment' && (
            <div className="space-y-4">
              <h3 className="text-sm font-black text-slate-900 uppercase flex items-center gap-2">
                <Calendar className="w-4 h-4 text-pink-600" />
                <span>Appointment & Booking Guidelines</span>
              </h3>
              <div className="bg-white p-4.5 rounded-2xl border border-pink-200 space-y-2.5 shadow-xs">
                <p>• <strong className="text-slate-900">Deposit Requirement:</strong> A non-refundable deposit is required to lock in your salon slot and goes towards your total service balance.</p>
                <p>• <strong className="text-slate-900">No Extra Guests:</strong> Due to studio safety and space, please do not bring extra guests or children unless they are also being serviced.</p>
                <p>• <strong className="text-slate-900">Hair Drop-off Policy:</strong> For custom wig customization or coloring, hair must be dropped off at least 48 hours prior to your scheduled install date.</p>
                <p>• <strong className="text-slate-900">Late Policy:</strong> There is a 15-minute grace period. After 15 minutes, a $20 late fee applies. After 25 minutes, appointment may be rescheduled.</p>
              </div>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="space-y-4">
              <h3 className="text-sm font-black text-slate-900 uppercase flex items-center gap-2">
                <Truck className="w-4 h-4 text-pink-600" />
                <span>Shipping & Order Processing</span>
              </h3>
              <div className="bg-white p-4.5 rounded-2xl border border-pink-200 space-y-2.5 shadow-xs">
                <p>• <strong className="text-slate-900">Processing Time:</strong> Ready-to-ship wigs and accessories process within 24-48 hours. Custom made wigs require 3-5 business days.</p>
                <p>• <strong className="text-slate-900">Standard & Express Shipping:</strong> Standard US shipping takes 3-5 business days. Express next-day shipping is available at checkout.</p>
                <p>• <strong className="text-slate-900">Free Shipping:</strong> Enjoy complimentary free shipping on all orders over $30.</p>
                <p>• <strong className="text-slate-900">Tracking Details:</strong> Tracking numbers are emailed instantly once your package is scanned by our carrier.</p>
              </div>
            </div>
          )}

          {activeTab === 'returns' && (
            <div className="space-y-4">
              <h3 className="text-sm font-black text-slate-900 uppercase flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-pink-600" />
                <span>Hygiene, Return & Exchange Policy</span>
              </h3>
              <div className="bg-white p-4.5 rounded-2xl border border-pink-200 space-y-2.5 shadow-xs">
                <p>• <strong className="text-slate-900">Hygiene Compliance:</strong> Due to strict health & hygiene regulations, hair products with cut lace, unraveled bundles, or signs of wear cannot be returned or refunded.</p>
                <p>• <strong className="text-slate-900">Unopened Returns:</strong> Unopened, unworn items with original security tags attached may be returned within 14 days for store credit or replacement.</p>
                <p>• <strong className="text-slate-900">Damaged or Incorrect Items:</strong> If you received a defective or wrong item, please notify us within 48 hours of delivery with photos for an immediate replacement.</p>
              </div>
            </div>
          )}

          {activeTab === 'hair' && (
            <div className="space-y-4">
              <h3 className="text-sm font-black text-slate-900 uppercase flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-pink-600" />
                <span>100% Virgin Human Hair Guarantee</span>
              </h3>
              <div className="bg-white p-4.5 rounded-2xl border border-pink-200 space-y-2.5 shadow-xs">
                <p>• <strong className="text-slate-900">Pure Quality:</strong> All Stylux Arena hair extensions and wigs are crafted from 100% unprocessed virgin human hair with cuticles intact and running in one direction.</p>
                <p>• <strong className="text-slate-900">Dyeing & Bleaching:</strong> Our hair can safely be lifted to blonde (#613) and heat-styled up to 450°F without excessive shedding or tangling.</p>
                <p>• <strong className="text-slate-900">Longevity:</strong> With proper weekly conditioning and satin bonnet protection, our hair units last 2+ years.</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-pink-200 flex justify-end">
          <button
            onClick={() => setIsPolicyOpen(false)}
            className="px-6 py-2.5 bg-gradient-to-r from-pink-500 to-rose-600 text-white font-extrabold rounded-2xl text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer"
          >
            I Understand
          </button>
        </div>

      </div>
    </div>
  );
};
