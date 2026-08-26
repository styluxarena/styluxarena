import React, { useState, useRef, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  Heart,
  Scissors,
  CheckCircle,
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
      text: 'Hey gorgeous! 💖 Welcome to Enhanced Beauty by June. How can I assist you with custom wigs, hair styling appointments, or order styling today?',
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
      let reply = "Thank you for asking! June and our glam artists are on standby. Would you like to book a VIP appointment or explore our virgin HD lace collection?";
      if (lower.includes('wig') || lower.includes('hair') || lower.includes('lace') || lower.includes('bone straight')) {
        reply = "Our virgin Brazilian & Vietnamese HD lace wigs are 100% single-donor human hair with pre-bleached micro-knots! You can check our 'Luxury Wigs' department or book a custom install appointment.";
      } else if (lower.includes('book') || lower.includes('appointment') || lower.includes('price') || lower.includes('service')) {
        reply = "You can book directly by clicking 'Book Online' at the top or choosing a time slot in our studio booking calendar!";
      } else if (lower.includes('discount') || lower.includes('coupon') || lower.includes('code') || lower.includes('sale')) {
        reply = "Use exclusive promo code WELCOME15 at checkout for an instant 15% discount on all wigs, apparel, and jewelry!";
      } else if (lower.includes('location') || lower.includes('address') || lower.includes('studio')) {
        reply = "Our VIP flagship suites are located in Buckhead Atlanta, GA and Lagos VIP Studio. We also ship worldwide via insured express!";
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
    }, 800);
  };

  return (
    <>
      {/* Floating Pink Chat Button as shown in the screenshot */}
      <button
        id="floating-live-chat-button"
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="fixed bottom-6 right-6 z-40 w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-pink-600 via-rose-500 to-pink-500 hover:from-pink-500 hover:to-rose-400 text-white shadow-2xl shadow-pink-500/50 flex items-center justify-center transition-all transform hover:scale-110 active:scale-95 cursor-pointer border-2 border-white/80 animate-pulse-glow"
        aria-label="Open beauty concierge chat"
      >
        {isChatOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <div className="relative">
            <MessageSquare className="w-6 h-6 fill-white" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-300 rounded-full ring-2 ring-white" />
          </div>
        )}
      </button>

      {/* Chat Popup Drawer / Window */}
      {isChatOpen && (
        <div className="fixed bottom-22 right-4 sm:right-6 z-40 w-[92vw] max-w-sm h-[480px] bg-white rounded-2xl shadow-2xl border border-pink-200 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-200">
          
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 p-3.5 text-white flex items-center justify-between shadow-md">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="w-9 h-9 rounded-full bg-white/20 border border-white/40 flex items-center justify-center font-bold text-sm">
                  EB
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border border-white rounded-full" />
              </div>
              <div>
                <h4 className="font-bold text-xs flex items-center gap-1">
                  <span>Enhanced Beauty Concierge</span>
                  <Sparkles className="w-3 h-3 text-amber-200" />
                </h4>
                <p className="text-[10px] text-pink-100">Usually replies instantly</p>
              </div>
            </div>

            <button
              onClick={() => setIsChatOpen(false)}
              className="p-1 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Actions Ribbon */}
          <div className="bg-pink-50/70 px-3 py-1.5 border-b border-pink-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar text-[10px]">
            <button
              onClick={() => {
                setIsChatOpen(false);
                setIsBookingOpen(true);
              }}
              className="px-2 py-0.5 bg-white border border-pink-200 rounded-full text-pink-700 font-semibold hover:bg-pink-100 transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1"
            >
              <Scissors className="w-2.5 h-2.5" />
              Book Appointment
            </button>
            <button
              onClick={() => {
                setIsChatOpen(false);
                setCategory('wigs');
              }}
              className="px-2 py-0.5 bg-white border border-pink-200 rounded-full text-pink-700 font-semibold hover:bg-pink-100 transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1"
            >
              <ShoppingBag className="w-2.5 h-2.5" />
              Browse Wigs
            </button>
          </div>

          {/* Message History */}
          <div className="flex-1 p-3.5 overflow-y-auto space-y-3 bg-pink-50/20 text-xs">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                    m.sender === 'user'
                      ? 'bg-pink-600 text-white rounded-br-none'
                      : 'bg-white text-slate-800 border border-pink-100 rounded-bl-none'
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
              placeholder="Ask June about wigs, makeup, booking..."
              className="flex-1 bg-pink-50/50 border border-pink-200 rounded-full px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-pink-500"
            />
            <button
              type="submit"
              className="p-2 bg-pink-600 hover:bg-pink-700 text-white rounded-full shadow-md transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

        </div>
      )}
    </>
  );
};
