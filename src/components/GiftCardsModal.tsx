import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { GiftCard } from '../types';
import {
  X,
  Gift,
  Sparkles,
  CheckCircle,
  Copy,
  Check,
} from 'lucide-react';

export const GiftCardsModal: React.FC = () => {
  const { isGiftCardsOpen, setIsGiftCardsOpen, purchaseGiftCard, user, addToast } = useShop();

  const amounts = [25, 50, 75, 100, 150, 200];
  const [selectedAmount, setSelectedAmount] = useState<number>(50);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [senderName, setSenderName] = useState(user?.name || '');
  const [message, setMessage] = useState('Enjoy this gift card for your favorite beauty & style treats!');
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
      title: 'Gift Card Code Copied',
      message: 'Code copied to clipboard. You can paste it at checkout.',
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
      <div className="bg-white text-slate-900 w-full max-w-2xl rounded-3xl shadow-2xl border border-pink-200 flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 max-h-[92vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-[#ff1379] via-[#ff4396] to-pink-500 border-b border-pink-300 px-6 py-4.5 text-white flex items-center justify-between shrink-0 shadow-md">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white/20 backdrop-blur-md rounded-2xl text-white shadow-md">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest font-black text-pink-100">
                Digital Gift Voucher
              </span>
              <h2 className="text-base sm:text-lg font-black text-white uppercase flex items-center gap-2">
                <span>Gift Cards & E-Vouchers</span>
                <Sparkles className="w-4 h-4 text-yellow-300" />
              </h2>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-1.5 text-white hover:bg-white/20 rounded-xl transition-colors cursor-pointer"
            aria-label="Close gift cards modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1 bg-[#fff8fa]">
          {issuedCard ? (
            <div className="text-center py-6 space-y-4 max-w-md mx-auto">
              <div className="w-16 h-16 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mx-auto border-2 border-pink-300 shadow-lg shadow-pink-500/20">
                <CheckCircle className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900 uppercase">
                  Gift Card Generated! ✨
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  Sent electronically to <strong className="text-slate-900">{issuedCard.recipientEmail}</strong> for <strong className="text-pink-600 font-bold">${issuedCard.amount}</strong>.
                </p>
              </div>

              {/* Gift Card Visual */}
              <div className="bg-gradient-to-tr from-[#ff1379] via-[#ff4396] to-pink-400 text-white p-6 rounded-3xl shadow-xl space-y-4 text-left border-2 border-pink-300 relative overflow-hidden">
                <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/20 rounded-full blur-xl pointer-events-none" />
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-pink-100 font-extrabold">
                      Stylux Arena & Style
                    </div>
                    <div className="text-lg font-black mt-0.5 uppercase tracking-wide">E-Gift Certificate</div>
                  </div>
                  <div className="text-3xl font-black text-yellow-200 drop-shadow-sm">${issuedCard.amount}</div>
                </div>

                <div className="bg-black/25 backdrop-blur-md p-3 rounded-2xl flex items-center justify-between border border-white/20">
                  <span className="font-mono font-bold tracking-widest text-sm text-yellow-200">
                    {issuedCard.code}
                  </span>
                  <button
                    onClick={handleCopyCode}
                    className="p-1.5 hover:bg-white/20 rounded-xl transition-colors text-white cursor-pointer"
                    title="Copy code"
                  >
                    {copied ? <Check className="w-4 h-4 text-yellow-300" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                <div className="flex justify-between text-[10px] text-pink-100 font-medium">
                  <span>For: <strong className="text-white">{issuedCard.recipientName}</strong></span>
                  <span>Expires: {issuedCard.expiryDate}</span>
                </div>
              </div>

              <button
                onClick={handleClose}
                className="w-full bg-white hover:bg-pink-50 text-slate-800 border border-pink-200 font-bold py-3 rounded-2xl text-xs uppercase tracking-wider cursor-pointer shadow-xs"
              >
                Back to Shopping
              </button>
            </div>
          ) : (
            <form onSubmit={handlePurchase} className="space-y-4">
              
              {/* Value Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                  1. Select Amount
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
                      className={`py-2 rounded-2xl font-bold text-xs transition-all cursor-pointer ${
                        selectedAmount === amt && !customAmount
                          ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-md ring-2 ring-pink-500/30'
                          : 'bg-white border border-pink-200 text-slate-700 hover:border-pink-300'
                      }`}
                    >
                      ${amt}
                    </button>
                  ))}
                </div>

                <div className="mt-2 flex items-center gap-2">
                  <span className="text-xs text-slate-500 font-medium">Or custom:</span>
                  <input
                    type="number"
                    min="5"
                    max="1000"
                    placeholder="$ Amount"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      setSelectedAmount(0);
                    }}
                    className="bg-white border border-pink-200 rounded-xl px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:border-pink-500 font-mono font-bold w-28"
                  />
                </div>
              </div>

              {/* Recipient & Sender Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Recipient Name *
                  </label>
                  <input
                    type="text"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="Jessica Smith"
                    className="w-full bg-white border border-pink-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-pink-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Recipient Email *
                  </label>
                  <input
                    type="email"
                    value={recipientEmail}
                    onChange={(e) => setRecipientEmail(e.target.value)}
                    placeholder="jessica@example.com"
                    className="w-full bg-white border border-pink-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-pink-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Your Name (Sender) *
                  </label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full bg-white border border-pink-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-pink-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Personal Gift Message
                  </label>
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Add your warm note..."
                    className="w-full bg-white border border-pink-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-pink-500"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 hover:from-pink-600 hover:to-rose-700 text-white font-extrabold py-3.5 rounded-2xl shadow-lg shadow-pink-500/25 transition-all text-xs tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer mt-4 active:scale-98"
              >
                <Sparkles className="w-4 h-4" />
                <span>Issue & Send ${actualAmount} Gift Card</span>
              </button>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
