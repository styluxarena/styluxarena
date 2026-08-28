import React from 'react';
import { useShop } from '../context/ShopContext';
import { CATEGORIES_META } from '../data/products';
import { ProductCategory } from '../types';
import {
  Sparkles,
  Crown,
  Gem,
  Shirt,
  Glasses,
  Briefcase,
  Footprints,
  Flame,
  Droplets,
  Feather,
  Watch,
  HeartHandshake,
  GlassWater,
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="w-3.5 h-3.5" />,
  Crown: <Crown className="w-3.5 h-3.5" />,
  Gem: <Gem className="w-3.5 h-3.5" />,
  Shirt: <Shirt className="w-3.5 h-3.5" />,
  Glasses: <Glasses className="w-3.5 h-3.5" />,
  Briefcase: <Briefcase className="w-3.5 h-3.5" />,
  Footprints: <Footprints className="w-3.5 h-3.5" />,
  Flame: <Flame className="w-3.5 h-3.5" />,
  Droplets: <Droplets className="w-3.5 h-3.5" />,
  Feather: <Feather className="w-3.5 h-3.5" />,
  Watch: <Watch className="w-3.5 h-3.5" />,
  HeartHandshake: <HeartHandshake className="w-3.5 h-3.5" />,
  GlassWater: <GlassWater className="w-3.5 h-3.5" />,
};

export const CategoryBar: React.FC = () => {
  const { filters, setCategory, products } = useShop();

  const getCount = (catId: ProductCategory) => {
    if (catId === 'all') return products.length;
    return products.filter((p) => p.category === catId).length;
  };

  return (
    <section className="bg-white/95 backdrop-blur-md border-b border-pink-200 py-3 sticky top-18 sm:top-22 z-30 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
          {CATEGORIES_META.map((cat) => {
            const isActive = filters.category === cat.id;
            const count = getCount(cat.id);

            return (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                id={`cat-btn-${cat.id}`}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer uppercase tracking-wider ${
                  isActive
                    ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-md shadow-pink-500/25 scale-[1.02]'
                    : 'bg-pink-50/80 text-slate-700 hover:bg-pink-100 hover:text-pink-600 border border-pink-200/80'
                }`}
              >
                <span className={isActive ? 'text-white' : 'text-pink-600'}>
                  {iconMap[cat.icon] || <Sparkles className="w-3.5 h-3.5" />}
                </span>
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isActive ? 'bg-white/20 text-white' : 'bg-pink-200 text-pink-800'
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
