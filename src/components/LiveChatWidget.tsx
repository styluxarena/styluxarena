import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  ShoppingBag,
  Film,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
}

export const LiveChatWidget: React.FC = () => {
  const { isChatOpen, setIsChatOpen, setCategory, navigateTo } = useShop();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-1',
      sender: 'bot',
      text: 'Good day. Welcome to the Stylux Arena Private Atelier. How may our concierge assist your salon, boutique, or horological consultation today?',
      time: 'Just now',
    },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isChatOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: 'u-' + Date.now(),
      sender: 'user',
      text: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    const lower = input.toLowerCase();
    setInput('');

    setTimeout(() => {
      let reply = "Hi! Thanks for reaching out. How can we help you today? Let us know if you have questions about our products, store hours, or shipping.";
      if (lower.includes('wig') || lower.includes('hair') || lower.includes('lace') || lower.includes('straight')) {
        reply = "We offer raw virgin human hair wigs and bundles with melted HD lace. You can browse lengths and textures in the Wigs & Hair section.";
      } else if (lower.includes('book') || lower.includes('appointment') || lower.includes('salon')) {
        reply = "You can schedule a hair or barbering appointment by clicking 'Book an Appointment' in the menu or footer.";
      } else if (lower.includes('jewelry') || lower.includes('watch') || lower.includes('timepiece') || lower.includes('gold')) {
        reply = "Our jewelry collection features solid 18k gold vermeil, moissanite tennis chains, and automatic watches.";
      } else if (lower.includes('shipping') || lower.includes('deliver') || lower.includes('courier')) {
        reply = "Orders ship within 1-2 business days with tracking. Delivery is free on orders over ₦232,500.";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: 'b-' + Date.now(),
          sender: 'bot',
          text: reply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }, 700);
  };

  return (
    <>
      {/* Floating Chat Trigger Button */}
      <button
        type="button"
        id="floating-live-chat-button"
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="fixed bottom-6 right-6 z-40 w-13 h-13 sm:w-14 sm:h-14 bg-[#121216]/80 backdrop-blur-xl border border-[#d4af37]/60 text-[#d4af37] shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex items-center justify-center transition-all transform hover:scale-105 active:scale-95 cursor-pointer hover:border-[#d4af37]"
        aria-label="Open Stylux Arena atelier concierge"
      >
        {isChatOpen ? (
          <X className="w-5 h-5 text-[#FAF7F2]" />
        ) : (
          <div className="relative">
            <MessageSquare className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#d4af37] rounded-full" />
          </div>
        )}
      </button>

      {/* Chat Popup Drawer / Window */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
            className="fixed bottom-22 right-4 sm:right-6 z-40 w-[92vw] max-w-sm h-[480px] bg-[#141418]/90 backdrop-blur-2xl shadow-[0_24px_64px_rgba(0,0,0,0.7)] border border-white/20 flex flex-col overflow-hidden text-[#FAF7F2]"
          >
            {/* Chat Header */}
            <div className="bg-white/[0.02] p-4 text-[#FAF7F2] flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 bg-white/[0.05] border border-[#d4af37]/40 text-[#d4af37] font-semibold flex items-center justify-center text-xs backdrop-blur-sm">
                  SA
                </div>
                <div>
                  <h4 className="font-headline text-xs flex items-center gap-1.5 uppercase tracking-wider font-normal">
                    <span>Atelier Concierge</span>
                  </h4>
                  <p className="text-[10px] text-[#a8a192] font-light">Online &bull; Private Desk</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsChatOpen(false)}
                className="p-1 text-[#a8a192] hover:text-[#FAF7F2] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Actions Ribbon */}
            <div className="bg-white/[0.015] px-3 py-2 border-b border-white/10 flex items-center gap-2 overflow-x-auto no-scrollbar text-[10px]">
              <button
                type="button"
                onClick={() => {
                  setIsChatOpen(false);
                  navigateTo('portfolio');
                }}
                className="px-3 py-1 bg-white/[0.04] backdrop-blur-md border border-[#d4af37]/40 text-[#d4af37] font-semibold hover:bg-white/[0.08] transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1 uppercase tracking-wider shadow-sm"
              >
                <Film className="w-3 h-3" />
                Portfolio
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsChatOpen(false);
                  navigateTo('home', 'catalog');
                }}
                className="px-3 py-1 bg-white/[0.04] backdrop-blur-md border border-white/10 text-[#FAF7F2] hover:text-[#d4af37] hover:border-[#d4af37]/40 transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1 uppercase tracking-wider"
              >
                <ShoppingBag className="w-3 h-3" />
                View Collection
              </button>
            </div>

            {/* Message History */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-white/[0.01] text-xs font-light">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3 text-xs leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-[#d4af37] text-[#121216] font-semibold shadow-md'
                        : 'bg-white/[0.04] backdrop-blur-md text-[#FAF7F2] border border-white/10 shadow-sm'
                    }`}
                  >
                    {m.text}
                  </div>
                  <span className="text-[9px] text-[#a8a192] mt-1 px-1 font-mono">{m.time}</span>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Box */}
            <form onSubmit={handleSend} className="p-3 bg-white/[0.02] border-t border-white/10 flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Inquire regarding salons, jewels, or fittings..."
                className="flex-1 bg-white/[0.04] backdrop-blur-md border border-white/10 px-3 py-2 text-xs text-[#FAF7F2] placeholder-[#a8a192]/50 focus:outline-none focus:border-[#d4af37]"
              />
              <button
                type="submit"
                className="p-2 bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] transition-colors cursor-pointer shrink-0 shadow-md"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
