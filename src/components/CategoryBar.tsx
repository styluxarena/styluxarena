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
  Sparkles: <Sparkles className="w-4 h-4" />,
  Crown: <Crown className="w-4 h-4" />,
  Gem: <Gem className="w-4 h-4" />,
  Shirt: <Shirt className="w-4 h-4" />,
  Glasses: <Glasses className="w-4 h-4" />,
  Briefcase: <Briefcase className="w-4 h-4" />,
  Footprints: <Footprints className="w-4 h-4" />,
  Flame: <Flame className="w-4 h-4" />,
  Droplets: <Droplets className="w-4 h-4" />,
  Feather: <Feather className="w-4 h-4" />,
  Watch: <Watch className="w-4 h-4" />,
  HeartHandshake: <HeartHandshake className="w-4 h-4" />,
  GlassWater: <GlassWater className="w-4 h-4" />,
};

export const CategoryBar: React.FC = () => {
  const { filters, setCategory, products } = useShop();

  const getCount = (catId: ProductCategory) => {
    if (catId === 'all') return products.length;
    return products.filter((p) => p.category === catId).length;
  };

  return (
    <section className="bg-white border-b border-slate-200 py-2 sticky top-14 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
          {CATEGORIES_META.map((cat) => {
            const isActive = filters.category === cat.id;
            const count = getCount(cat.id);

            return (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                id={`cat-btn-${cat.id}`}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200/80'
                }`}
              >
                <span className={isActive ? 'text-white' : 'text-indigo-600'}>
                  {iconMap[cat.icon] || <Sparkles className="w-3.5 h-3.5" />}
                </span>
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isActive
                      ? 'bg-indigo-800 text-white'
                      : 'bg-slate-200/80 text-slate-600'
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
