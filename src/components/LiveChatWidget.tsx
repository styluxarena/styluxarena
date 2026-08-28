import React, { useState, useRef, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  Scissors,
  ShoppingBag,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
}

export const LiveChatWidget: React.FC = () => {
  const { isChatOpen, setIsChatOpen, setIsBookingOpen, setCategory } = useShop();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-1',
      sender: 'bot',
      text: 'Hey gorgeous! 💕 Welcome to Stylux Arena! How can I help you slay today? Ask about our 100% virgin wigs, salon booking slots, or order details!',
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
      let reply = "Thanks for asking, babe! Our beauty specialists are ready to assist. Would you like to book a salon install or view our latest virgin wigs?";
      if (lower.includes('wig') || lower.includes('hair') || lower.includes('lace') || lower.includes('bone straight')) {
        reply = "All our wigs are 100% unprocessed virgin human hair with pre-plucked HD lace frontals. Check out our 'Virgin Wigs' collection for our hottest drops!";
      } else if (lower.includes('book') || lower.includes('appointment') || lower.includes('price') || lower.includes('service')) {
        reply = "You can easily book a salon appointment with our top stylists! Click the 'Book Salon' button to choose your date & styling slot.";
      } else if (lower.includes('discount') || lower.includes('coupon') || lower.includes('code') || lower.includes('sale')) {
        reply = "Use discount code GLOW10 at checkout for 10% OFF your entire cart, or GLOW20 for orders over $150! 💖";
      } else if (lower.includes('shipping') || lower.includes('deliver') || lower.includes('track')) {
        reply = "We offer free US shipping on orders over $30! Packages arrive within 2-4 business days with tracking included.";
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
      {/* Floating Chat Trigger Button (Matching Pink Chat from reference image) */}
      <button
        id="floating-live-chat-button"
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="fixed bottom-6 right-6 z-40 w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-tr from-[#ff1379] to-[#ff4d9d] text-white shadow-xl shadow-pink-500/40 flex items-center justify-center transition-all transform hover:scale-105 active:scale-95 cursor-pointer border-2 border-white/80"
        aria-label="Open Stylux Arena live assistant"
      >
        {isChatOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <div className="relative">
            <MessageSquare className="w-6 h-6 fill-white text-white" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-300 rounded-full ring-2 ring-pink-600 animate-pulse" />
          </div>
        )}
      </button>

      {/* Chat Popup Drawer / Window */}
      {isChatOpen && (
        <div className="fixed bottom-22 right-4 sm:right-6 z-40 w-[92vw] max-w-sm h-[480px] bg-white rounded-3xl shadow-2xl border border-pink-200 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-200">
          
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-[#ff1379] to-[#ff4d9d] p-3.5 text-white flex items-center justify-between shadow-md">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-white text-pink-600 font-extrabold flex items-center justify-center text-xs shadow-sm">
                  EB
                </div>
                <span className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-400 border border-white rounded-full" />
              </div>
              <div>
                <h4 className="font-extrabold text-xs flex items-center gap-1.5 uppercase tracking-wide">
                  <span>Beauty Stylist Chat</span>
                  <Sparkles className="w-3 h-3 text-yellow-300 fill-yellow-300" />
                </h4>
                <p className="text-[10px] text-pink-100 font-medium">Online & ready to assist ✨</p>
              </div>
            </div>

            <button
              onClick={() => setIsChatOpen(false)}
              className="p-1 text-pink-100 hover:text-white hover:bg-white/20 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Actions Ribbon */}
          <div className="bg-pink-50 px-3 py-2 border-b border-pink-100 flex items-center gap-2 overflow-x-auto no-scrollbar text-[10px]">
            <button
              onClick={() => {
                setIsChatOpen(false);
                setIsBookingOpen(true);
              }}
              className="px-2.5 py-1 bg-white border border-pink-200 rounded-full text-pink-600 font-bold hover:bg-pink-100 transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1 shadow-xs"
            >
              <Scissors className="w-2.5 h-2.5 text-pink-500" />
              Book Salon
            </button>
            <button
              onClick={() => {
                setIsChatOpen(false);
                setCategory('wigs');
              }}
              className="px-2.5 py-1 bg-white border border-pink-200 rounded-full text-pink-600 font-bold hover:bg-pink-100 transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1 shadow-xs"
            >
              <ShoppingBag className="w-2.5 h-2.5 text-pink-500" />
              View Wigs
            </button>
          </div>

          {/* Message History */}
          <div className="flex-1 p-3.5 overflow-y-auto space-y-3 bg-[#fff9fb] text-xs">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed shadow-xs ${
                    m.sender === 'user'
                      ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-br-none font-medium'
                      : 'bg-white text-slate-800 rounded-bl-none border border-pink-200 font-medium'
                  }`}
                >
                  {m.text}
                </div>
                <span className="text-[9px] text-slate-400 mt-1 px-1">{m.time}</span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Box */}
          <form onSubmit={handleSend} className="p-2.5 bg-white border-t border-pink-100 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about hair & bookings..."
              className="flex-1 bg-pink-50/60 border border-pink-200 rounded-xl px-3.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-pink-500"
            />
            <button
              type="submit"
              className="p-2 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white rounded-xl shadow-md transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

        </div>
      )}
    </>
  );
};
