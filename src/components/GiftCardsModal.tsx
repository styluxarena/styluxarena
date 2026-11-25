import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import { GiftCard } from '../types';
import {
  X,
  Gift,
  CheckCircle,
  Copy,
  Check,
} from 'lucide-react';

export const GiftCardsModal: React.FC = () => {
  const { isGiftCardsOpen, setIsGiftCardsOpen, purchaseGiftCard, user, addToast, formatPrice } = useShop();

  const amounts = [50, 100, 250, 500, 1000];
  const [selectedAmount, setSelectedAmount] = useState<number>(100);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [senderName, setSenderName] = useState(user?.name || '');
  const [message, setMessage] = useState('With compliments, for your private atelier acquisitions.');
  const [issuedCard, setIssuedCard] = useState<GiftCard | null>(null);
  const [copied, setCopied] = useState(false);

  if (!isGiftCardsOpen) return null;

  const actualAmount = customAmount ? parseFloat(customAmount) || 0 : selectedAmount;

  const handlePurchase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientName || !recipientEmail || !senderName || actualAmount <= 0) return;

    const card = purchaseGiftCard({
      recipientName,
      recipientEmail,
      senderName,
      amount: actualAmount,
      message,
    });

    setIssuedCard(card);
  };

  const handleCopyCode = () => {
    if (!issuedCard) return;
    navigator.clipboard.writeText(issuedCard.code);
    setCopied(true);
    addToast({
      title: 'Atelier Gift Voucher Copied',
      message: 'Code copied to clipboard. Redeemable at checkout.',
      type: 'success',
    });
    setTimeout(() => setCopied(false), 3000);
  };

  const handleClose = () => {
    setIsGiftCardsOpen(false);
    setIssuedCard(null);
  };

  return (
    <AnimatePresence>
      <div
        id="giftcards-modal-overlay"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 bg-[#0b0b0e]/80 backdrop-blur-md cursor-pointer"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 15 }}
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          className="theme-dark relative bg-[#141418]/90 backdrop-blur-2xl text-[#FAF7F2] w-full max-w-xl shadow-[0_24px_64px_rgba(0,0,0,0.7)] border border-white/20 flex flex-col overflow-hidden max-h-[92vh] z-10"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-white/[0.02] border-b border-white/10 px-6 py-5 text-[#FAF7F2] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 border border-[#d4af37]/40 flex items-center justify-center bg-white/[0.05] text-[#d4af37] backdrop-blur-sm">
                <Gift className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-headline text-base text-[#FAF7F2] uppercase tracking-wider font-normal">
                  Atelier Gift Voucher
                </h2>
                <p className="text-[11px] text-[#a8a192] font-light">
                  Bespoke gifting for fine jewelry, horology, fashion &amp; salon services
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="p-1 text-[#a8a192] hover:text-[#FAF7F2] transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-white/[0.01]">
            {issuedCard ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 bg-white/[0.05] text-[#d4af37] border border-[#d4af37] flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="font-headline text-xl text-[#FAF7F2] font-normal uppercase">
                  Voucher Issued
                </h3>

                <div className="p-6 bg-white/[0.035] backdrop-blur-md border border-[#d4af37]/50 text-left space-y-3 shadow-md">
                  <div className="flex justify-between items-center pb-2 border-b border-white/10">
                    <span className="font-headline tracking-widest uppercase text-xs font-semibold text-[#d4af37]">
                      Stylux Arena Voucher
                    </span>
                    <span className="font-mono text-base font-semibold text-[#d4af37]">
                      {formatPrice(issuedCard.amount)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between bg-white/[0.04] p-3 border border-white/10 font-mono text-sm">
                    <span className="text-[#FAF7F2]">{issuedCard.code}</span>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="text-[#d4af37] hover:text-white transition-colors cursor-pointer p-1"
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  className="px-6 py-2.5 bg-[#d4af37] text-[#121216] font-semibold text-xs uppercase tracking-widest hover:bg-[#e5c158] transition-colors cursor-pointer shadow-lg"
                >
                  Return to Atelier
                </button>
              </div>
            ) : (
              <form onSubmit={handlePurchase} className="space-y-4 text-xs">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#d4af37] font-semibold mb-2">
                    Select Valuation Amount
                  </label>
                  <div className="grid grid-cols-5 gap-2">
                    {amounts.map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => {
                          setSelectedAmount(amt);
                          setCustomAmount('');
                        }}
                        className={`py-2.5 text-xs font-mono font-semibold transition-all cursor-pointer border backdrop-blur-md ${
                          selectedAmount === amt && !customAmount
                            ? 'bg-[#d4af37] text-[#121216] border-[#d4af37] shadow-sm'
                            : 'bg-white/[0.04] text-[#FAF7F2] border-white/10 hover:border-[#d4af37]/50 hover:bg-white/[0.08]'
                        }`}
                      >
                        {formatPrice(amt)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#a8a192] mb-1 font-light">
                      Recipient Name
                    </label>
                    <input
                      type="text"
                      placeholder="Lady Vivienne"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      required
                      className="w-full bg-white/[0.04] backdrop-blur-md border border-white/10 text-xs text-[#FAF7F2] p-2.5 focus:outline-none focus:border-[#d4af37] placeholder:text-[#a8a192]/50"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#a8a192] mb-1 font-light">
                      Recipient Email
                    </label>
                    <input
                      type="email"
                      placeholder="vivienne@patron.com"
                      value={recipientEmail}
                      onChange={(e) => setRecipientEmail(e.target.value)}
                      required
                      className="w-full bg-white/[0.04] backdrop-blur-md border border-white/10 text-xs text-[#FAF7F2] p-2.5 focus:outline-none focus:border-[#d4af37] placeholder:text-[#a8a192]/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#a8a192] mb-1 font-light">
                    Your Name (Sender)
                  </label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    required
                    className="w-full bg-white/[0.04] backdrop-blur-md border border-white/10 text-xs text-[#FAF7F2] p-2.5 focus:outline-none focus:border-[#d4af37]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#a8a192] mb-1 font-light">
                    Personalized Note
                  </label>
                  <textarea
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-white/[0.04] backdrop-blur-md border border-white/10 text-xs text-[#FAF7F2] p-2.5 focus:outline-none focus:border-[#d4af37]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-semibold text-xs uppercase tracking-[0.2em] transition-all cursor-pointer mt-3 shadow-lg"
                >
                  Issue Gift Voucher ({formatPrice(actualAmount)})
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
