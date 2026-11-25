import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import { modalVariants, backdropVariants } from '../utils/motion';
import {
  X,
  Package,
  ShoppingBag,
} from 'lucide-react';

export const OrdersModal: React.FC = () => {
  const { isOrdersOpen, setIsOrdersOpen, orders, formatPrice } = useShop();

  return (
    <AnimatePresence>
      {isOrdersOpen && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6"
          id="orders-modal-overlay"
        >
          {/* Backdrop Fade */}
          <motion.div
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setIsOrdersOpen(false)}
            className="fixed inset-0 bg-[#0b0b0e]/80 backdrop-blur-md cursor-pointer"
          />

          {/* Modal */}
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="theme-dark relative bg-[#141418]/90 backdrop-blur-2xl border border-white/20 max-w-3xl w-full overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.7)] text-[#FAF7F2] my-auto max-h-[85vh] flex flex-col z-10"
            onClick={(e) => e.stopPropagation()}
            id="orders-modal"
          >
            {/* Header */}
            <div className="p-5 border-b border-white/10 flex items-center justify-between bg-white/[0.02] shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 border border-[#d4af37]/40 flex items-center justify-center bg-white/[0.05] backdrop-blur-sm">
                  <Package className="w-4 h-4 text-[#d4af37]" />
                </div>
                <div>
                  <h2 className="font-headline text-base text-[#FAF7F2] uppercase tracking-wider font-normal">
                    Order Archives &amp; Delivery Tracking
                  </h2>
                  <p className="text-[11px] text-[#a8a192] font-light">
                    Track consignment status and view digital certificates
                  </p>
                </div>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => setIsOrdersOpen(false)}
                className="p-1 text-[#a8a192] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                id="close-orders-modal-btn"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto space-y-4 flex-1 bg-white/[0.01]">
              {orders.length === 0 ? (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
                  <div className="w-14 h-14 bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#a8a192]">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <h3 className="font-headline text-base text-[#FAF7F2] font-normal">No acquisitions recorded yet</h3>
                  <p className="text-xs text-[#a8a192] max-w-sm font-light">
                    When you reserve timepieces, jewelry, or bespoke salon services, your tracking archive will appear here.
                  </p>
                </div>
              ) : (
                orders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-white/[0.035] hover:bg-white/[0.06] backdrop-blur-md border border-white/10 p-5 space-y-3 hover:border-[#d4af37]/50 transition-all shadow-sm"
                  >
                    {/* Order Meta Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10 text-xs">
                      <div className="flex items-center gap-2.5">
                        <span className="font-semibold text-[#FAF7F2] uppercase tracking-wider">
                          Consignment #{order.orderNumber}
                        </span>
                        <span className="text-[10px] bg-white/[0.05] text-[#a8a192] border border-white/10 px-2 py-0.5 font-mono">
                          {order.createdAt}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono font-semibold text-[#d4af37]">
                          {formatPrice(order.total)}
                        </span>
                        <span
                          className={`text-[10px] px-2.5 py-0.5 uppercase tracking-widest font-semibold ${
                            order.status === 'delivered'
                              ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-800/40'
                              : 'bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/30'
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                    </div>

                    {/* Items */}
                    <div className="space-y-2">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between text-xs font-light text-[#a8a192]">
                          <div className="flex items-center gap-2">
                            <span className="text-[#FAF7F2]">{item.name}</span>
                            <span>× {item.quantity}</span>
                          </div>
                          <span className="font-mono text-[#FAF7F2]">{formatPrice(item.unitPrice * item.quantity)}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between text-[11px] text-[#a8a192]">
                      <span>Tracking: <strong className="text-[#FAF7F2] font-mono">{order.trackingNumber}</strong></span>
                      <span>Delivery: <strong className="text-[#d4af37]">{order.estimatedDelivery}</strong></span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
