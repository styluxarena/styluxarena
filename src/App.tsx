import React from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { Navbar } from './components/Navbar';
import { WelcomeBanner } from './components/WelcomeBanner';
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
import { BookingModal } from './components/BookingModal';
import { GiftCardsModal } from './components/GiftCardsModal';
import { PolicyModal } from './components/PolicyModal';
import { ContactModal } from './components/ContactModal';
import { LiveChatWidget } from './components/LiveChatWidget';
import { ToastContainer } from './components/ToastContainer';
import { Footer } from './components/Footer';
import {
  Sparkles,
  ShoppingBag,
  RotateCcw,
  Search,
  Gem,
  Shirt,
  Flame,
  Droplets,
  Scissors,
} from 'lucide-react';

const MainCatalog: React.FC = () => {
  const { filteredProducts, filters, resetFilters, setCategory } = useShop();

  return (
    <main className="min-h-screen bg-[#fff8fa] text-slate-900 pb-16">
      <WelcomeBanner />
      <HeroBanner />
      <CategoryBar />
      <FilterControls />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        
        {/* Product Grid (Responsive: 2 cols mobile, 3 sm, 4 md, 5 lg, 6 xl) */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white border border-pink-200 rounded-2xl p-8 text-center space-y-3 max-w-md mx-auto my-12 shadow-md">
            <div className="w-12 h-12 rounded-full bg-pink-50 border border-pink-200 flex items-center justify-center text-pink-500 mx-auto">
              <Search className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900 font-serif-lux">No items match your filter</h3>
              <p className="text-xs text-slate-500">
                Try clearing search terms or adjusting the price range to explore our catalog.
              </p>
            </div>
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 bg-pink-600 hover:bg-pink-700 text-white font-bold px-4 py-2 rounded-xl text-xs transition-colors cursor-pointer shadow-md"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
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
      <div className="min-h-screen bg-[#fff8fa] text-slate-900 font-sans antialiased selection:bg-pink-500 selection:text-white">
        <Navbar />
        <MainCatalog />
        <Footer />

        {/* Overlays, Drawers & Modals */}
        <ProductDetailModal />
        <CartDrawer />
        <WishlistDrawer />
        <CheckoutModal />
        <OrdersModal />
        <AuthModal />
        <BookingModal />
        <GiftCardsModal />
        <PolicyModal />
        <ContactModal />
        <LiveChatWidget />
        <ToastContainer />
      </div>
    </ShopProvider>
  );
}
