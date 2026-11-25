import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import { CheckCircle, Info, AlertTriangle, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useShop();

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            className="theme-dark pointer-events-auto bg-[#17171d]/90 backdrop-blur-xl text-[#FAF7F2] border border-white/20 shadow-[0_16px_40px_rgba(0,0,0,0.5)] p-4 flex items-start gap-3"
          >
            {toast.type === 'success' && (
              <CheckCircle className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
            )}
            {toast.type === 'info' && (
              <Info className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
            )}
            {toast.type === 'warning' && (
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            )}
            {!toast.type && (
              <CheckCircle className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
            )}

            <div className="flex-1 min-w-0">
              <h5 className="font-headline text-xs text-[#FAF7F2] uppercase tracking-wider font-normal">{toast.title}</h5>
              {toast.message && (
                <p className="text-[11px] text-[#a8a192] mt-0.5 font-light truncate">{toast.message}</p>
              )}
            </div>

            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              className="text-[#a8a192] hover:text-[#FAF7F2] p-0.5 transition-colors cursor-pointer"
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
