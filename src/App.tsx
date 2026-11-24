import React, { useEffect } from 'react';
import { motion, AnimatePresence, MotionConfig, useScroll, useSpring } from 'framer-motion';
import { ShopProvider, useShop } from './context/ShopContext';
import { Navbar } from './components/Navbar';
import { HeroCarousel } from './components/HeroCarousel';
import { PortfolioPreviewSection } from './components/PortfolioPreviewSection';
import { PortfolioPage } from './components/PortfolioPage';
import { StackedCategoryCollections } from './components/StackedCategoryCollections';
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
import { WhatsAppChatButton } from './components/WhatsAppChatButton';
import { ToastContainer } from './components/ToastContainer';
import { SearchModal } from './components/SearchModal';
import { Footer } from './components/Footer';
import { pageVariants } from './utils/motion';

const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#997B25] via-[#d4af37] to-[#e5c158] origin-left z-50 pointer-events-none"
    />
  );
};

const MainContent: React.FC = () => {
  const { currentView } = useShop();

  // Clean scroll restoration on view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentView]);

  return (
    <AnimatePresence mode="wait">
      {currentView === 'portfolio' ? (
        <motion.main
          key="portfolio-view"
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="w-full will-change-transform"
        >
          <PortfolioPage />
        </motion.main>
      ) : (
        <motion.main
          key="home-view"
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="w-full will-change-transform"
        >
          <HeroCarousel />
          <PortfolioPreviewSection />
          <StackedCategoryCollections />
        </motion.main>
      )}
    </AnimatePresence>
  );
};

const AppShell: React.FC = () => {
  const { theme } = useShop();

  return (
    <div
      className={`min-h-screen ${
        theme === 'light' ? 'bg-[#f7f6f2] text-[#17161a]' : 'bg-[#121216] text-[#e4e1e7]'
      } font-body antialiased selection:bg-[#d4af37]/20 selection:text-[#d4af37] relative transition-colors duration-300`}
    >
      {/* Subtle Ambient Light Gradients for Glassmorphism Refraction */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10" aria-hidden="true">
        <div
          className={`absolute -top-32 left-1/4 w-[650px] h-[650px] ${
            theme === 'light' ? 'bg-[#d4af37]/12' : 'bg-[#d4af37]/8'
          } rounded-full blur-[140px]`}
        />
        <div
          className={`absolute top-1/3 -right-32 w-[550px] h-[550px] ${
            theme === 'light' ? 'bg-[#e5c158]/10' : 'bg-[#e5c158]/5'
          } rounded-full blur-[160px]`}
        />
        <div
          className={`absolute bottom-1/3 -left-32 w-[600px] h-[600px] ${
            theme === 'light' ? 'bg-[#d4af37]/8' : 'bg-white/[0.025]'
          } rounded-full blur-[160px]`}
        />
        <div
          className={`absolute bottom-10 right-1/4 w-[500px] h-[500px] ${
            theme === 'light' ? 'bg-[#d4af37]/10' : 'bg-[#d4af37]/5'
          } rounded-full blur-[150px]`}
        />
      </div>

      <ScrollProgressBar />
      <Navbar />

      <MainContent />

      <Footer />

      {/* Overlays, Drawers & Modals */}
      <SearchModal />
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
      <WhatsAppChatButton />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ShopProvider>
        <AppShell />
      </ShopProvider>
    </MotionConfig>
  );
}
