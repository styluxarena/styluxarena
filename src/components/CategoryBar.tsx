import React from 'react';
import { useShop } from '../context/ShopContext';
import { CATEGORIES_META } from '../data/products';
import { ProductCategory } from '../types';
import {
  Sparkles,
  Crown,
  Gem,
  Shirt,
  Briefcase,
  Flame,
  Droplets,
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="w-3.5 h-3.5" />,
  Crown: <Crown className="w-3.5 h-3.5" />,
  Gem: <Gem className="w-3.5 h-3.5" />,
  Shirt: <Shirt className="w-3.5 h-3.5" />,
  Briefcase: <Briefcase className="w-3.5 h-3.5" />,
  Flame: <Flame className="w-3.5 h-3.5" />,
  Droplets: <Droplets className="w-3.5 h-3.5" />,
};

export const CategoryBar: React.FC = () => {
  const { filters, setCategory, products } = useShop();

  const getCount = (catId: ProductCategory) => {
    if (catId === 'all') return products.length;
    return products.filter((p) => p.category === catId).length;
  };

  return (
    <section className="bg-[#121216]/75 backdrop-blur-xl border-b border-white/10 py-3 sticky top-[98px] md:top-[106px] z-30 shadow-[0_4px_24px_rgba(0,0,0,0.3)]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {CATEGORIES_META.map((cat) => {
            const isActive = filters.category === cat.id;
            const count = getCount(cat.id);

            return (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                id={`cat-btn-${cat.id}`}
                className={`relative flex items-center gap-2 px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer uppercase tracking-[0.16em] transition-all border ${
                  isActive
                    ? 'bg-[#d4af37] text-[#121216] border-[#d4af37] shadow-[0_0_16px_rgba(212,175,55,0.25)]'
                    : 'bg-white/[0.04] backdrop-blur-md text-[#d0c5af] hover:text-[#FAF7F2] border-white/10 hover:border-white/20 hover:bg-white/[0.08]'
                }`}
              >
                <span className={isActive ? 'text-[#121216]' : 'text-[#d4af37]'}>
                  {iconMap[cat.icon] || <Sparkles className="w-3.5 h-3.5" />}
                </span>
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 font-mono ${
                    isActive ? 'bg-[#121216]/20 text-[#121216]' : 'bg-white/[0.06] text-[#8a8474]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
