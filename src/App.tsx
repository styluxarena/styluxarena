import React from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { Navbar } from './components/Navbar';
import { CategoryBar } from './components/CategoryBar';
import { HeroBanner } from './components/HeroBanner';
import { FilterControls } from './components/FilterControls';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrdersModal } from './components/OrdersModal';
import { AuthModal } from './components/AuthModal';
import { ToastContainer } from './components/ToastContainer';
import { Footer } from './components/Footer';
import {
  Sparkles,
  ShoppingBag,
  RotateCcw,
  Search,
  Gem,
  Shirt,
  Footprints,
  Flame,
  Droplets,
  GlassWater,
  Watch,
} from 'lucide-react';

const MainCatalog: React.FC = () => {
  const { filteredProducts, filters, resetFilters, setCategory } = useShop();

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 pb-12">
      <HeroBanner />
      <CategoryBar />
      <FilterControls />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
        
        {/* Category Spotlight when viewing 'all' with no active search */}
        {filters.category === 'all' && !filters.searchQuery && (
          <section className="mb-6">
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  Featured Departments
                </h3>
              </div>
              <span className="text-[11px] text-slate-500 hidden sm:inline">
                Jewelry, Apparel, Beauty, Watches & Botanical Drinks
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {[
                { id: 'wigs', label: 'Luxury Wigs', icon: <Sparkles className="w-4 h-4" />, desc: 'HD Lace & Virgin Hair' },
                { id: 'clothing', label: 'Couture & Gowns', icon: <Shirt className="w-4 h-4" />, desc: 'Gowns, Knits & Silks' },
                { id: 'jewelry', label: 'Fine Jewelry', icon: <Gem className="w-4 h-4" />, desc: '18k Gold & Moissanite' },
                { id: 'perfume', label: 'Haute Fragrance', icon: <Flame className="w-4 h-4" />, desc: 'Chanel, Kayali & MFK' },
                { id: 'bodycream', label: 'Skin & Creams', icon: <Droplets className="w-4 h-4" />, desc: 'Nivea & Vaseline' },
                { id: 'wristwatch', label: 'Timepieces', icon: <Watch className="w-4 h-4" />, desc: 'Swiss Movement' },
              ].map((dep) => (
                <button
                  key={dep.id}
                  onClick={() => setCategory(dep.id as any)}
                  className="bg-white hover:bg-slate-50 border border-slate-200 hover:border-indigo-300 rounded p-2.5 text-left transition-colors group flex flex-col justify-between h-20 cursor-pointer shadow-2xs"
                >
                  <div className="text-indigo-600 group-hover:scale-110 transition-transform origin-left">
                    {dep.icon}
                  </div>
                  <div>
                    <div className="font-bold text-xs text-slate-900 group-hover:text-indigo-600">
                      {dep.label}
                    </div>
                    <div className="text-[10px] text-slate-500">
                      {dep.desc}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Product Grid (High Density: 2 cols on mobile, 3 on sm, 4 on md, 5 on lg, 6 on xl) */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded p-8 text-center space-y-3 max-w-md mx-auto my-8 shadow-xs">
            <div className="w-12 h-12 rounded bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 mx-auto">
              <Search className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900">No items match your filter</h3>
              <p className="text-xs text-slate-500">
                Try clearing search terms or adjusting the price range to explore our catalog.
              </p>
            </div>
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-3.5 py-1.5 rounded text-xs transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2.5 sm:gap-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

      </div>
    </main>
  );
};

export default function App() {
  return (
    <ShopProvider>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-indigo-500 selection:text-white">
        <Navbar />
        <MainCatalog />
        <Footer />

        {/* Overlays & Drawers */}
        <ProductDetailModal />
        <CartDrawer />
        <WishlistDrawer />
        <CheckoutModal />
        <OrdersModal />
        <AuthModal />
        <ToastContainer />
      </div>
    </ShopProvider>
  );
}
