import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { CATEGORIES_META } from '../data/products';
import {
  Sparkles,
  ShieldCheck,
  Truck,
  RotateCcw,
  Headphones,
  Mail,
  Send,
  CheckCircle,
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCategory, addToast } = useShop();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    addToast({
      title: 'Welcome to Stylux Arena Circle',
      message: 'You have been enrolled for exclusive private sales and 15% off.',
      type: 'success',
    });
    setEmail('');
  };

  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600 pt-8 pb-6">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 space-y-8">
        
        {/* Value Props Ribbon */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-6 border-b border-slate-200">
          <div className="flex items-start gap-2.5">
            <div className="p-2 rounded bg-slate-50 border border-slate-200 text-indigo-600">
              <Truck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-xs">Insured Global Delivery</h4>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                Tracked temperature-safe express shipping worldwide.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <div className="p-2 rounded bg-slate-50 border border-slate-200 text-indigo-600">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-xs">Authenticity Guaranteed</h4>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                18k solid vermeil, genuine calf leather & botanicals.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <div className="p-2 rounded bg-slate-50 border border-slate-200 text-indigo-600">
              <RotateCcw className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-xs">30-Day Hassle-Free Returns</h4>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                Seamless size exchanges on jewelry and apparel.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <div className="p-2 rounded bg-slate-50 border border-slate-200 text-indigo-600">
              <Headphones className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-xs">White-Glove Support</h4>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                Dedicated concierge assistance via chat & phone.
              </p>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center gap-1.5">
              <span className="text-base font-black tracking-tight text-slate-900">
                STYLUX
              </span>
              <span className="px-1.5 py-0.2 text-[9px] uppercase font-bold tracking-widest bg-indigo-50 text-indigo-700 rounded border border-indigo-200">
                ARENA
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              Your premier boutique destination for handcrafted fine jewelry, couture apparel, luxury handbags, footwear, French perfumes, skin-illuminating creams, powders, watches, soaps, and sparkling botanical drinks.
            </p>

            {/* Newsletter */}
            <div className="pt-1">
              <h5 className="font-bold text-xs text-slate-900 uppercase tracking-wider mb-1.5">
                Join the Private Circle (15% Off)
              </h5>
              {subscribed ? (
                <div className="flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 p-2 rounded">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>You're subscribed! Use promo code <strong>STYLUX15</strong>.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-1.5 max-w-sm">
                  <div className="relative flex-1">
                    <input
                      type="email"
                      required
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-slate-50 text-slate-900 text-xs pl-7 pr-2.5 py-1.5 rounded border border-slate-300 focus:outline-none focus:border-indigo-500 placeholder:text-slate-400"
                    />
                    <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2.5 pointer-events-none" />
                  </div>
                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-3 py-1.5 rounded text-xs flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>Join</span>
                    <Send className="w-3 h-3" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Department Categories 1 */}
          <div className="space-y-2">
            <h5 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Apparel & Jewelry</h5>
            <ul className="space-y-1.5 text-xs text-slate-500">
              <li>
                <button onClick={() => setCategory('jewelry')} className="hover:text-indigo-600 transition-colors">
                  Fine Jewelry & Pendants
                </button>
              </li>
              <li>
                <button onClick={() => setCategory('clothing')} className="hover:text-indigo-600 transition-colors">
                  Silk Dresses & Blazers
                </button>
              </li>
              <li>
                <button onClick={() => setCategory('handbags')} className="hover:text-indigo-600 transition-colors">
                  Leather Totes & Clutches
                </button>
              </li>
              <li>
                <button onClick={() => setCategory('shoes')} className="hover:text-indigo-600 transition-colors">
                  Heels, Loafers & Sneakers
                </button>
              </li>
              <li>
                <button onClick={() => setCategory('accessories')} className="hover:text-indigo-600 transition-colors">
                  Sunglasses & Silk Scarves
                </button>
              </li>
            </ul>
          </div>

          {/* Department Categories 2 */}
          <div className="space-y-2">
            <h5 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Beauty, Bath & Provisions</h5>
            <ul className="space-y-1.5 text-xs text-slate-500">
              <li>
                <button onClick={() => setCategory('perfume')} className="hover:text-indigo-600 transition-colors">
                  Eau de Parfum & Arabian Oud
                </button>
              </li>
              <li>
                <button onClick={() => setCategory('bodycream')} className="hover:text-indigo-600 transition-colors">
                  Raw Shea & Ceramide Creams
                </button>
              </li>
              <li>
                <button onClick={() => setCategory('powder')} className="hover:text-indigo-600 transition-colors">
                  Translucent & Mineral Powders
                </button>
              </li>
              <li>
                <button onClick={() => setCategory('soap')} className="hover:text-indigo-600 transition-colors">
                  Artisan Goat Milk Soaps
                </button>
              </li>
              <li>
                <button onClick={() => setCategory('drink')} className="hover:text-indigo-600 transition-colors">
                  Sparkling Zobo & Tonics
                </button>
              </li>
              <li>
                <button onClick={() => setCategory('wristwatch')} className="hover:text-indigo-600 transition-colors">
                  Gold & Swiss Timepieces
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Service & Support */}
          <div className="space-y-2">
            <h5 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Customer Care</h5>
            <ul className="space-y-1.5 text-xs text-slate-500">
              <li className="hover:text-slate-800 cursor-pointer">Track Order Status</li>
              <li className="hover:text-slate-800 cursor-pointer">Shipping & Delivery Policy</li>
              <li className="hover:text-slate-800 cursor-pointer">30-Day Returns & Exchanges</li>
              <li className="hover:text-slate-800 cursor-pointer">Authenticity Certificates</li>
              <li className="hover:text-slate-800 cursor-pointer">Gift Packaging & Notes</li>
              <li className="hover:text-slate-800 cursor-pointer">Concierge Support</li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Stylux Arena Boutique & Provisions. All rights reserved.
          </div>
          <div className="flex items-center gap-3 text-[11px]">
            <span className="hover:text-slate-800 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-800 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-slate-800 cursor-pointer">Security Preferences</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
