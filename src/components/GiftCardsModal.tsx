import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { GiftCard } from '../types';
import {
  X,
  Gift,
  Sparkles,
  CreditCard,
  Heart,
  CheckCircle,
  Copy,
  Check,
  Send,
} from 'lucide-react';

export const GiftCardsModal: React.FC = () => {
  const { isGiftCardsOpen, setIsGiftCardsOpen, purchaseGiftCard, user, addToast } = useShop();

  const amounts = [25, 50, 100, 150, 250, 500];
  const [selectedAmount, setSelectedAmount] = useState<number>(100);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [senderName, setSenderName] = useState(user?.name || '');
  const [message, setMessage] = useState('Enjoy a luxury beauty glam session or raw virgin wig on me! 💖');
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
      title: 'Copied!',
      message: 'Gift card code copied to clipboard.',
      type: 'success',
    });
    setTimeout(() => setCopied(false), 3000);
  };

  const handleClose = () => {
    setIsGiftCardsOpen(false);
    setIssuedCard(null);
  };

  return (
    <div
      id="giftcards-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="bg-white text-slate-900 w-full max-w-2xl rounded-2xl shadow-2xl border border-pink-200 flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 max-h-[92vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-pink-500 via-rose-400 to-pink-600 px-6 py-4 text-white flex items-center justify-between shrink-0 shadow-md">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-white/20 backdrop-blur-md rounded-lg text-white">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest bg-white/20 px-2 py-0.5 rounded-full">
                Enhanced Beauty E-Gift Card
              </span>
              <h2 className="text-base sm:text-lg font-black tracking-tight flex items-center gap-1.5">
                <span>The Gift of Pure Glamour</span>
                <Sparkles className="w-4 h-4 text-amber-200" />
              </h2>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-1.5 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
            aria-label="Close gift cards modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1 bg-pink-50/20">
          {issuedCard ? (
            <div className="text-center py-6 space-y-4 max-w-md mx-auto">
              <div className="w-14 h-14 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mx-auto border-2 border-pink-300">
                <CheckCircle className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 font-serif-lux">
                  Gift Card Activated! 🎉
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  Sent to <strong>{issuedCard.recipientEmail}</strong> for <strong>${issuedCard.amount}</strong>.
                </p>
              </div>

              {/* Gift Card Visual */}
              <div className="bg-gradient-to-br from-pink-500 via-rose-500 to-pink-700 text-white p-5 rounded-2xl shadow-xl space-y-4 text-left border-2 border-pink-300 relative overflow-hidden">
                <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none" />
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-[10px] uppercase font-bold tracking-widest text-pink-200">
                      Enhanced Beauty by June
                    </div>
                    <div className="text-xl font-black font-serif-lux mt-0.5">VIP Gift Card</div>
                  </div>
                  <div className="text-2xl font-black">${issuedCard.amount}</div>
                </div>

                <div className="bg-black/20 backdrop-blur-md p-3 rounded-lg flex items-center justify-between border border-white/20">
                  <span className="font-mono font-bold tracking-widest text-sm text-amber-200">
                    {issuedCard.code}
                  </span>
                  <button
                    onClick={handleCopyCode}
                    className="p-1.5 hover:bg-white/20 rounded transition-colors text-white cursor-pointer"
                    title="Copy code"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                <div className="flex justify-between text-[10px] text-pink-100">
                  <span>To: {issuedCard.recipientName}</span>
                  <span>Expires: {issuedCard.expiryDate}</span>
                </div>
              </div>

              <button
                onClick={handleClose}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handlePurchase} className="space-y-4">
              
              {/* Value Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-pink-900 mb-2">
                  1. Select Card Amount
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {amounts.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        setSelectedAmount(amt);
                        setCustomAmount('');
                      }}
                      className={`py-2 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                        selectedAmount === amt && !customAmount
                          ? 'bg-pink-600 text-white shadow-md'
                          : 'bg-white border border-pink-200 text-slate-700 hover:bg-pink-50'
                      }`}
                    >
                      ${amt}
                    </button>
                  ))}
                </div>

                <div className="mt-2 flex items-center gap-2">
                  <span className="text-xs text-slate-500">Or Custom:</span>
                  <input
                    type="number"
                    min="10"
                    max="2000"
                    placeholder="$ Enter Amount"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      setSelectedAmount(0);
                    }}
                    className="bg-white border border-pink-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-pink-500 w-36"
                  />
                </div>
              </div>

              {/* Recipient & Sender Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Recipient Name *
                  </label>
                  <input
                    type="text"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="Recipient's name"
                    className="w-full bg-white border border-pink-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-pink-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Recipient Email *
                  </label>
                  <input
                    type="email"
                    value={recipientEmail}
                    onChange={(e) => setRecipientEmail(e.target.value)}
                    placeholder="recipient@domain.com"
                    className="w-full bg-white border border-pink-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-pink-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Your Name (Sender) *
                  </label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Your name"
                    className="w-full bg-white border border-pink-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-pink-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Personalized Glam Message
                  </label>
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Add a loving message..."
                    className="w-full bg-white border border-pink-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-pink-500"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 hover:from-pink-600 hover:to-rose-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-pink-500/25 transition-all text-xs tracking-wider uppercase flex items-center justify-center gap-1.5 cursor-pointer mt-4"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Issue & Send ${actualAmount} Gift Card</span>
              </button>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
