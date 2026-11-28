import React, { useEffect } from 'react';
import { motion, AnimatePresence, MotionConfig, useScroll, useSpring } from 'framer-motion';
import { ShopProvider, useShop } from './context/ShopContext';
import { Navbar } from './components/Navbar';
import { SanctuaryHome } from './components/SanctuaryHome';
import { PortfolioPage } from './components/PortfolioPage';
import { AdminPage } from './components/AdminPage';
import { CategoryPage } from './components/CategoryPage';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrdersModal } from './components/OrdersModal';
import { UserDashboardModal } from './components/UserDashboardModal';
import { AuthModal } from './components/AuthModal';
import { BookingModal } from './components/BookingModal';
import { GiftCardsModal } from './components/GiftCardsModal';
import { PolicyModal } from './components/PolicyModal';
import { ContactModal } from './components/ContactModal';
import { WhatsAppChatButton } from './components/WhatsAppChatButton';
import { MobileBottomDock } from './components/MobileBottomDock';
import { ToastContainer } from './components/ToastContainer';
import { SearchModal } from './components/SearchModal';
import { Footer } from './components/Footer';
import { GlobalWaterRipple } from './components/GlobalWaterRipple';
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
      {currentView === 'admin' ? (
        <motion.main
          key="admin-view"
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="w-full will-change-transform"
        >
          <AdminPage />
        </motion.main>
      ) : currentView === 'category' ? (
        <motion.main
          key="category-view"
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="w-full will-change-transform"
        >
          <CategoryPage />
        </motion.main>
      ) : currentView === 'portfolio' ? (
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
          <SanctuaryHome />
        </motion.main>
      )}
    </AnimatePresence>
  );
};

const AppShell: React.FC = () => {
  const {
    theme,
    selectedProduct,
    isCartOpen,
    isCheckoutOpen,
    isWishlistOpen,
    isSearchOpen,
    isDashboardOpen,
    isAuthOpen,
    isOrdersOpen,
    isBookingOpen,
    isGiftCardsOpen,
    isPolicyOpen,
    isContactOpen,
  } = useShop();

  const hasOpenOverlay = Boolean(
    selectedProduct ||
      isCartOpen ||
      isCheckoutOpen ||
      isWishlistOpen ||
      isSearchOpen ||
      isDashboardOpen ||
      isAuthOpen ||
      isOrdersOpen ||
      isBookingOpen ||
      isGiftCardsOpen ||
      isPolicyOpen ||
      isContactOpen
  );

  // Lock background page scroll whenever any modal/drawer is open so inner overscroll never scrolls the page behind
  useEffect(() => {
    if (!hasOpenOverlay) return;
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevHtmlOverscroll = html.style.overscrollBehavior;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyOverscroll = body.style.overscrollBehavior;
    const prevBodyPaddingRight = body.style.paddingRight;

    const scrollbarWidth = window.innerWidth - html.clientWidth;
    html.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';
    body.style.overflow = 'hidden';
    body.style.overscrollBehavior = 'none';
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      html.style.overflow = prevHtmlOverflow;
      html.style.overscrollBehavior = prevHtmlOverscroll;
      body.style.overflow = prevBodyOverflow;
      body.style.overscrollBehavior = prevBodyOverscroll;
      body.style.paddingRight = prevBodyPaddingRight;
    };
  }, [hasOpenOverlay]);

  return (
    <div
      className={`min-h-screen ${
        theme === 'light' ? 'bg-[#f5f4f0] text-[#17161a]' : 'bg-[#0c0c10] text-[#e4e1e7]'
      } font-body antialiased selection:bg-[#d4af37]/25 selection:text-[#d4af37] relative transition-colors duration-300`}
    >
      {/* Subtle Ambient Brand Teal & Gold Light Gradients for Liquid Glass Refraction */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10" aria-hidden="true">
        <div
          className={`absolute -top-32 left-1/4 w-[650px] h-[650px] ${
            theme === 'light' ? 'bg-[#d4af37]/14' : 'bg-[#d4af37]/10'
          } rounded-full blur-[150px]`}
        />
        <div
          className={`absolute top-1/3 -right-32 w-[600px] h-[600px] ${
            theme === 'light' ? 'bg-[#026e73]/10' : 'bg-[#026e73]/12'
          } rounded-full blur-[160px]`}
        />
        <div
          className={`absolute bottom-1/3 -left-32 w-[600px] h-[600px] ${
            theme === 'light' ? 'bg-[#026e73]/8' : 'bg-[#026e73]/8'
          } rounded-full blur-[160px]`}
        />
        <div
          className={`absolute bottom-10 right-1/4 w-[520px] h-[520px] ${
            theme === 'light' ? 'bg-[#d4af37]/12' : 'bg-[#d4af37]/8'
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
      <UserDashboardModal />
      <AuthModal />
      <BookingModal />
      <GiftCardsModal />
      <PolicyModal />
      <ContactModal />
      <WhatsAppChatButton />
      <MobileBottomDock />
      <ToastContainer />
      <GlobalWaterRipple />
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
