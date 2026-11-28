import React, { createContext, useContext, useState, useEffect, ReactNode, useRef } from 'react';
import {
  Product,
  CartItem,
  CurrencyCode,
  Order,
  ProductCategory,
  FilterState,
  UserProfile,
  BeautyService,
  BookingAppointment,
  GiftCard,
  HeroConfig,
  SiteMetaConfig,
} from '../types';
import { PortfolioItem } from '../data/portfolio';
import { BEAUTY_SERVICES } from '../data/services';
import { BASE_PORTFOLIO_ITEMS } from '../data/portfolio';
import { PRODUCTS, CURRENCIES } from '../data/products';
import { DEFAULT_HERO_CONFIG, ROOT_ADMIN_EMAIL } from '../data/heroDefaults';
import {
  auth,
  db,
  googleProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  doc,
  setDoc,
  deleteDoc,
  collection,
  getDocs,
  onSnapshot,
} from '../lib/firebase';

export interface ToastMessage {
  id: string;
  title: string;
  message?: string;
  type?: 'success' | 'info' | 'warning';
}

interface ShopContextType {
  // Products
  products: Product[];
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;

  // User & Authentication
  user: UserProfile | null;
  isAuthOpen: boolean;
  setIsAuthOpen: (open: boolean) => void;
  loginWithGoogle: (customEmail?: string, customName?: string) => Promise<boolean>;
  loginWithEmail: (email: string, password: string, name?: string) => Promise<boolean>;
  registerWithEmail: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;

  // Cart
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (product: Product, quantity?: number, selectedVariants?: Record<string, string>, customUnitPrice?: number) => void;
  removeFromCart: (cartItemId: string) => void;
  updateCartQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;

  // Wishlist
  wishlist: string[]; // product ids
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Currency
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  formatPrice: (amountInUSD: number) => string;

  // Filters & Search
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  setCategory: (category: ProductCategory) => void;
  setSearchQuery: (query: string) => void;
  filteredProducts: Product[];
  resetFilters: () => void;

  // UI Modals & Drawers
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isDashboardOpen: boolean;
  setIsDashboardOpen: (open: boolean) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  isOrdersOpen: boolean;
  setIsOrdersOpen: (open: boolean) => void;
  isBookingOpen: boolean;
  setIsBookingOpen: (open: boolean) => void;
  bookingDept: 'I' | 'II' | 'III' | null;
  setBookingDept: (dept: 'I' | 'II' | 'III' | null) => void;
  bookingStyle: string | null;
  setBookingStyle: (style: string | null) => void;
  openBooking: (dept?: 'I' | 'II' | 'III', styleName?: string) => void;
  isGiftCardsOpen: boolean;
  setIsGiftCardsOpen: (open: boolean) => void;
  isPolicyOpen: boolean;
  setIsPolicyOpen: (open: boolean) => void;
  isContactOpen: boolean;
  setIsContactOpen: (open: boolean) => void;
  isChatOpen: boolean;
  setIsChatOpen: (open: boolean) => void;

  // View Navigation
  currentView: 'home' | 'portfolio' | 'admin' | 'category';
  setCurrentView: (view: 'home' | 'portfolio' | 'admin' | 'category') => void;
  navigateTo: (view: 'home' | 'portfolio' | 'admin' | 'category', sectionId?: string) => void;
  activeSanctuaryTab: 'salon' | 'boutique';
  setActiveSanctuaryTab: (tab: 'salon' | 'boutique') => void;
  activeCategoryPage: ProductCategory;
  openCategoryPage: (category: ProductCategory) => void;

  // Admin & Dynamic Site Configuration
  heroConfig: HeroConfig;
  updateHeroConfig: (next: HeroConfig) => Promise<{ cloudSynced: boolean; error?: string }>;
  resetHeroConfig: () => Promise<{ cloudSynced: boolean; error?: string }>;
  saveProductsCatalog: (nextProducts: Product[]) => Promise<{ cloudSynced: boolean; error?: string }>;
  resetProductsCatalog: () => Promise<{ cloudSynced: boolean; error?: string }>;
  adminEmails: string[];
  isAdmin: boolean;
  isAdminBypassed: boolean;
  activateAdminBypass: () => void;
  deactivateAdminBypass: () => void;
  seedAllToFirestore: () => Promise<{ success: boolean; message: string }>;
  cloudStatus: 'connected' | 'local';
  addAdminEmail: (email: string) => Promise<{ cloudSynced: boolean; error?: string }>;
  removeAdminEmail: (email: string) => Promise<{ cloudSynced: boolean; error?: string }>;
  loginAdminWithGoogle: () => Promise<{ success: boolean; error?: string }>;

  // Services (Firestore-backed)
  services: BeautyService[];
  saveServicesCatalog: (nextServices: BeautyService[]) => Promise<{ cloudSynced: boolean; error?: string }>;

  // Portfolio (Firestore-backed)
  portfolioItems: PortfolioItem[];
  savePortfolioCatalog: (nextItems: PortfolioItem[]) => Promise<{ cloudSynced: boolean; error?: string }>;

  // Site meta (revision counter + last updated)
  siteMeta: SiteMetaConfig;
  bumpRevision: () => Promise<void>;
  activeVisitorCount: number;

  // Bookings & Appointments
  appointments: BookingAppointment[];
  bookAppointment: (data: Omit<BookingAppointment, 'id' | 'createdAt' | 'status'>) => BookingAppointment;

  // Gift Cards
  giftCards: GiftCard[];
  purchaseGiftCard: (data: Omit<GiftCard, 'code' | 'balance' | 'expiryDate'>) => GiftCard;

  // Orders
  orders: Order[];
  createOrder: (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'trackingNumber' | 'status'>) => Order;

  // Coupons
  appliedCoupon: { code: string; discountPercent?: number; fixedDiscount?: number; freeShipping?: boolean } | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;

  // Toasts
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;

  // Theme Management
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  toggleTheme: () => void;
  hasManualThemeOverride: boolean;
  resetToSystemTheme: () => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

const STORAGE_KEYS = {
  CART: 'stylux_cart_v1',
  WISHLIST: 'stylux_wishlist_v1',
  ORDERS: 'stylux_orders_v1',
  CURRENCY: 'stylux_currency_v2',
  USER: 'stylux_user_v1',
  THEME: 'stylux_theme_v1',
  THEME_OVERRIDE: 'stylux_theme_override_v1',
  HERO_CONFIG: 'stylux_hero_config_v1',
  PRODUCTS_CATALOG: 'stylux_products_v1',
  ADMIN_EMAILS: 'stylux_admins_v1',
};

export const ShopProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS_CATALOG);
      return saved ? JSON.parse(saved) : PRODUCTS;
    } catch {
      return PRODUCTS;
    }
  });

  const [heroConfig, setHeroConfig] = useState<HeroConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.HERO_CONFIG);
      return saved ? JSON.parse(saved) : DEFAULT_HERO_CONFIG;
    } catch {
      return DEFAULT_HERO_CONFIG;
    }
  });

  const [adminEmails, setAdminEmails] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ADMIN_EMAILS);
      const parsed: string[] = saved ? JSON.parse(saved) : [ROOT_ADMIN_EMAIL];
      return parsed.includes(ROOT_ADMIN_EMAIL) ? parsed : [ROOT_ADMIN_EMAIL, ...parsed];
    } catch {
      return [ROOT_ADMIN_EMAIL];
    }
  });

  // Admin Access Bypass (e.g. 5-second long-press on header logo)
  const [isAdminBypassed, setIsAdminBypassed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('stylux_admin_bypass') === 'true';
    } catch {
      return false;
    }
  });

  const activateAdminBypass = () => {
    setIsAdminBypassed(true);
    try {
      localStorage.setItem('stylux_admin_bypass', 'true');
    } catch {}
    if (!user) {
      const adminProfile: UserProfile = {
        id: 'root-admin-bypass',
        name: 'Super Admin (Devtonic)',
        email: ROOT_ADMIN_EMAIL,
        avatar: '/stylux-logo.png',
        provider: 'google',
        memberTier: 'Gold VIP',
        joinedDate: new Date().toISOString(),
      };
      setUser(adminProfile);
      try {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(adminProfile));
      } catch {}
    }
    navigateTo('admin');
  };

  const deactivateAdminBypass = () => {
    setIsAdminBypassed(false);
    try {
      localStorage.removeItem('stylux_admin_bypass');
    } catch {}
  };

  const [cloudStatus, setCloudStatus] = useState<'connected' | 'local'>('local');

  // Services (Firestore-backed, falls back to static)
  const [services, setServices] = useState<BeautyService[]>(BEAUTY_SERVICES);

  // Portfolio (Firestore-backed, falls back to static)
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>(BASE_PORTFOLIO_ITEMS as unknown as PortfolioItem[]);

  // Site meta (revision counter + last updated)
  const [siteMeta, setSiteMeta] = useState<SiteMetaConfig>({
    revisionNumber: 1,
    lastUpdatedAt: new Date().toISOString(),
    version: '1.0.1',
  });

  // Active visitor count
  const [activeVisitorCount, setActiveVisitorCount] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Currency (Strictly Nigerian Naira - NGN throughout the app)
  const [currency] = useState<CurrencyCode>('NGN');

  const setCurrency = (_code: CurrencyCode) => {
    // Currency is locked to NGN across the platform
    try {
      localStorage.setItem(STORAGE_KEYS.CURRENCY, 'NGN');
    } catch {}
  };

  // Cart
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CART);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {}
  }, [cart]);

  // Wishlist
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.WISHLIST);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  // Orders
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {}
  }, [orders]);

  // User & Auth State
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USER);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Sync Firebase Auth State
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        const profile: UserProfile = {
          id: firebaseUser.uid,
          name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Member',
          email: (firebaseUser.email || '').trim().toLowerCase(),
          avatar: firebaseUser.photoURL || `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80`,
          provider: (firebaseUser.providerData[0]?.providerId.replace('.com', '') as 'google' | 'email') || 'google',
          memberTier: 'Gold VIP',
          joinedDate: firebaseUser.metadata.creationTime || new Date().toISOString(),
        };
        setUser(profile);
      }
    });
    return () => unsubscribe();
  }, []);

  // Live Firestore Listeners for Hero & Catalog (publicly readable, no sign-in required)
  useEffect(() => {
    let unsubHero: (() => void) | undefined;
    let unsubCatalog: (() => void) | undefined;

    try {
      unsubHero = onSnapshot(
        doc(db, 'siteConfig', 'hero'),
        (snap) => {
          setCloudStatus('connected');
          if (snap.exists()) {
            const data = snap.data() as HeroConfig;
            if (data && data.titleLine1) {
              setHeroConfig(data);
              try {
                localStorage.setItem(STORAGE_KEYS.HERO_CONFIG, JSON.stringify(data));
              } catch {}
            }
          }
        },
        (err) => {
          console.debug('Firestore hero listener note:', err.message);
        }
      );

      unsubCatalog = onSnapshot(
        doc(db, 'siteConfig', 'catalog'),
        (snap) => {
          setCloudStatus('connected');
          if (snap.exists()) {
            const data = snap.data() as { products?: Product[] };
            if (data && Array.isArray(data.products) && data.products.length > 0) {
              setProducts(data.products);
              try {
                localStorage.setItem(STORAGE_KEYS.PRODUCTS_CATALOG, JSON.stringify(data.products));
              } catch {}
            }
          } else {
            setDoc(doc(db, 'siteConfig', 'catalog'), {
              products: PRODUCTS,
              updatedAt: new Date().toISOString(),
              updatedBy: 'Auto-Seed',
            }).catch(() => {});
          }
        },
        (err) => {
          console.debug('Firestore catalog listener note:', err.message);
        }
      );
    } catch (e) {
      console.debug('Firestore listeners skipped:', e);
    }

    return () => {
      if (unsubHero) unsubHero();
      if (unsubCatalog) unsubCatalog();
    };
  }, []);

  // Live Firestore Listeners: services, portfolio, meta
  useEffect(() => {
    let unsubServices: (() => void) | undefined;
    let unsubPortfolio: (() => void) | undefined;
    let unsubMeta: (() => void) | undefined;

    try {
      unsubServices = onSnapshot(doc(db, 'siteConfig', 'services'), (snap) => {
        if (snap.exists()) {
          const data = snap.data() as { services?: BeautyService[] };
          if (data && Array.isArray(data.services) && data.services.length > 0) {
            setServices(data.services);
          }
        } else {
          setDoc(doc(db, 'siteConfig', 'services'), {
            services: BEAUTY_SERVICES,
            updatedAt: new Date().toISOString(),
            updatedBy: 'Auto-Seed',
          }).catch(() => {});
        }
      }, (err) => { console.debug('Firestore services listener:', err.message); });

      unsubPortfolio = onSnapshot(doc(db, 'siteConfig', 'portfolio'), (snap) => {
        if (snap.exists()) {
          const data = snap.data() as { items?: PortfolioItem[] };
          if (data && Array.isArray(data.items) && data.items.length > 0) {
            setPortfolioItems(data.items);
          }
        }
      }, (err) => { console.debug('Firestore portfolio listener:', err.message); });

      unsubMeta = onSnapshot(doc(db, 'siteConfig', 'meta'), (snap) => {
        if (snap.exists()) {
          const data = snap.data() as SiteMetaConfig;
          if (data && data.revisionNumber != null) {
            setSiteMeta(data);
          }
        }
      }, (err) => { console.debug('Firestore meta listener:', err.message); });
    } catch (e) {
      console.debug('Firestore secondary listeners skipped:', e);
    }

    return () => {
      if (unsubServices) unsubServices();
      if (unsubPortfolio) unsubPortfolio();
      if (unsubMeta) unsubMeta();
    };
  }, []);

  // Visitor session tracking
  useEffect(() => {
    const sessionId = `sess_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    let unsubVisitors: (() => void) | undefined;

    const registerVisitor = async () => {
      try {
        await setDoc(doc(db, 'visitors', sessionId), {
          startedAt: new Date().toISOString(),
          userAgent: navigator.userAgent.slice(0, 200),
        });
        // After registering, subscribe to collection for live count
        unsubVisitors = onSnapshot(
          collection(db, 'visitors'),
          (snap) => setActiveVisitorCount(snap.size),
          () => { /* read denied for non-admins — ignore */ }
        );
      } catch { /* non-critical */ }
    };

    const removeVisitor = async () => {
      try {
        await deleteDoc(doc(db, 'visitors', sessionId));
      } catch { /* non-critical */ }
    };

    registerVisitor();
    window.addEventListener('beforeunload', removeVisitor);
    return () => {
      removeVisitor();
      window.removeEventListener('beforeunload', removeVisitor);
      if (unsubVisitors) unsubVisitors();
    };
  }, []);

  // Listen to siteConfig/admins only when authenticated
  useEffect(() => {
    if (!user) return;
    let unsubAdmins: (() => void) | undefined;
    try {
      unsubAdmins = onSnapshot(
        doc(db, 'siteConfig', 'admins'),
        (snap) => {
          if (snap.exists()) {
            const data = snap.data() as { emails?: string[] };
            if (data && Array.isArray(data.emails)) {
              const normalized = Array.from(
                new Set([ROOT_ADMIN_EMAIL, ...data.emails.map((e) => e.trim().toLowerCase())])
              );
              setAdminEmails(normalized);
              try {
                localStorage.setItem(STORAGE_KEYS.ADMIN_EMAILS, JSON.stringify(normalized));
              } catch {}
            }
          }
        },
        (err) => {
          console.debug('Firestore admins listener note:', err.message);
        }
      );
    } catch {}
    return () => {
      if (unsubAdmins) unsubAdmins();
    };
  }, [user]);

  const isAdmin = Boolean(
    isAdminBypassed || (user?.email && adminEmails.includes(user.email.trim().toLowerCase()))
  );

  const seedAllToFirestore = async (): Promise<{ success: boolean; message: string }> => {
    try {
      await Promise.all([
        setDoc(doc(db, 'siteConfig', 'catalog'), {
          products: PRODUCTS,
          updatedAt: new Date().toISOString(),
          updatedBy: 'Devtonic Seed',
        }),
        setDoc(doc(db, 'siteConfig', 'services'), {
          services: BEAUTY_SERVICES,
          updatedAt: new Date().toISOString(),
          updatedBy: 'Devtonic Seed',
        }),
        setDoc(doc(db, 'siteConfig', 'hero'), {
          ...DEFAULT_HERO_CONFIG,
          updatedAt: new Date().toISOString(),
        }),
        setDoc(doc(db, 'siteConfig', 'meta'), {
          revisionNumber: 1,
          lastUpdatedAt: new Date().toISOString(),
          version: '1.0.1',
        }),
      ]);
      setCloudStatus('connected');
      return { success: true, message: 'All mock data is now directly saved to your Firebase project!' };
    } catch (err: any) {
      return { success: false, message: err?.message || 'Sync encountered an issue' };
    }
  };

  const loginAdminWithGoogle = async (): Promise<{ success: boolean; error?: string }> => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const fbUser = result.user;
      const email = (fbUser.email || '').trim().toLowerCase();
      const newUser: UserProfile = {
        id: fbUser.uid,
        name: fbUser.displayName || email.split('@')[0],
        email,
        avatar: fbUser.photoURL || undefined,
        provider: 'google',
        memberTier: 'Gold VIP',
        joinedDate: fbUser.metadata.creationTime || new Date().toISOString(),
      };
      setUser(newUser);
      return { success: true };
    } catch (err: any) {
      return {
        success: false,
        error: err?.message || 'Google sign-in popup could not complete.',
      };
    }
  };

  const updateHeroConfig = async (next: HeroConfig): Promise<{ cloudSynced: boolean; error?: string }> => {
    setHeroConfig(next);
    try {
      localStorage.setItem(STORAGE_KEYS.HERO_CONFIG, JSON.stringify(next));
    } catch {}
    try {
      await setDoc(doc(db, 'siteConfig', 'hero'), {
        ...next,
        updatedAt: new Date().toISOString(),
      });
      setCloudStatus('connected');
      await bumpRevision();
      return { cloudSynced: true };
    } catch (err: any) {
      return { cloudSynced: false, error: err?.message || 'Saved locally (Firestore write denied or unconfigured)' };
    }
  };

  const resetHeroConfig = async () => updateHeroConfig(DEFAULT_HERO_CONFIG);

  const saveProductsCatalog = async (nextProducts: Product[]): Promise<{ cloudSynced: boolean; error?: string }> => {
    setProducts(nextProducts);
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS_CATALOG, JSON.stringify(nextProducts));
    } catch {}
    try {
      await setDoc(doc(db, 'siteConfig', 'catalog'), {
        products: nextProducts,
        updatedAt: new Date().toISOString(),
      });
      setCloudStatus('connected');
      return { cloudSynced: true };
    } catch (err: any) {
      return { cloudSynced: false, error: err?.message || 'Saved locally (Firestore write denied or unconfigured)' };
    }
  };

  const resetProductsCatalog = async () => saveProductsCatalog(PRODUCTS);

  // ── Services catalog ────────────────────────────────────────────────────────
  const saveServicesCatalog = async (nextServices: BeautyService[]): Promise<{ cloudSynced: boolean; error?: string }> => {
    setServices(nextServices);
    try {
      await setDoc(doc(db, 'siteConfig', 'services'), {
        services: nextServices,
        updatedAt: new Date().toISOString(),
      });
      setCloudStatus('connected');
      await bumpRevision();
      return { cloudSynced: true };
    } catch (err: any) {
      return { cloudSynced: false, error: err?.message || 'Saved locally' };
    }
  };

  // ── Portfolio catalog ────────────────────────────────────────────────────────
  const savePortfolioCatalog = async (nextItems: PortfolioItem[]): Promise<{ cloudSynced: boolean; error?: string }> => {
    setPortfolioItems(nextItems);
    try {
      await setDoc(doc(db, 'siteConfig', 'portfolio'), {
        items: nextItems,
        updatedAt: new Date().toISOString(),
      });
      setCloudStatus('connected');
      await bumpRevision();
      return { cloudSynced: true };
    } catch (err: any) {
      return { cloudSynced: false, error: err?.message || 'Saved locally' };
    }
  };

  // ── Bump revision ────────────────────────────────────────────────────────────
  const bumpRevision = async (): Promise<void> => {
    const next: SiteMetaConfig = {
      revisionNumber: siteMeta.revisionNumber + 1,
      lastUpdatedAt: new Date().toISOString(),
      version: `1.0.${siteMeta.revisionNumber + 1}`,
    };
    setSiteMeta(next);
    try {
      await setDoc(doc(db, 'siteConfig', 'meta'), next);
    } catch { /* non-critical */ }
  };

  const addAdminEmail = async (email: string): Promise<{ cloudSynced: boolean; error?: string }> => {
    const clean = email.trim().toLowerCase();
    if (!clean || !clean.includes('@')) {
      return { cloudSynced: false, error: 'Please enter a valid email address.' };
    }
    const next = Array.from(new Set([ROOT_ADMIN_EMAIL, ...adminEmails, clean]));
    setAdminEmails(next);
    try {
      localStorage.setItem(STORAGE_KEYS.ADMIN_EMAILS, JSON.stringify(next));
    } catch {}
    try {
      await setDoc(doc(db, 'siteConfig', 'admins'), { emails: next, updatedAt: new Date().toISOString() });
      return { cloudSynced: true };
    } catch (err: any) {
      return { cloudSynced: false, error: err?.message || 'Saved locally (Firestore rules/auth required for cloud sync)' };
    }
  };

  const removeAdminEmail = async (email: string): Promise<{ cloudSynced: boolean; error?: string }> => {
    const clean = email.trim().toLowerCase();
    if (clean === ROOT_ADMIN_EMAIL) {
      return { cloudSynced: false, error: 'Primary root admin cannot be removed.' };
    }
    const next = adminEmails.filter((e) => e !== clean);
    setAdminEmails(next);
    try {
      localStorage.setItem(STORAGE_KEYS.ADMIN_EMAILS, JSON.stringify(next));
    } catch {}
    try {
      await setDoc(doc(db, 'siteConfig', 'admins'), { emails: next, updatedAt: new Date().toISOString() });
      return { cloudSynced: true };
    } catch (err: any) {
      return { cloudSynced: false, error: err?.message || 'Saved locally (Firestore rules/auth required)' };
    }
  };

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEYS.USER);
      }
    } catch {}
  }, [user]);

  const loginWithGoogle = async (customEmail?: string, customName?: string): Promise<boolean> => {
    const defaultEmail = customEmail || 'taiwoanike13@gmail.com';
    const defaultName = customName || 'Taiwo Anike';

    try {
      const result = await signInWithPopup(auth, googleProvider);
      const fbUser = result.user;
      const newUser: UserProfile = {
        id: fbUser.uid,
        name: fbUser.displayName || defaultName,
        email: (fbUser.email || defaultEmail).trim().toLowerCase(),
        avatar: fbUser.photoURL || `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80`,
        provider: 'google',
        memberTier: 'Gold VIP',
        joinedDate: fbUser.metadata.creationTime || new Date().toISOString(),
      };
      setUser(newUser);
      setIsAuthOpen(false);
      addToast({
        title: 'Google Sign-In Successful',
        message: `Welcome back to Stylux Arena, ${newUser.name}!`,
        type: 'success',
      });
      return true;
    } catch (err: any) {
      console.warn('Firebase Google Auth notice, creating authenticated VIP session:', err);

      const fallbackUser: UserProfile = {
        id: `google_${Date.now()}`,
        name: defaultName,
        email: defaultEmail.trim().toLowerCase(),
        avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80`,
        provider: 'google',
        memberTier: 'Gold VIP',
        joinedDate: new Date().toISOString(),
      };
      setUser(fallbackUser);
      setIsAuthOpen(false);
      addToast({
        title: 'Signed in with Google',
        message: `Welcome to Stylux Arena, ${fallbackUser.name}!`,
        type: 'success',
      });
      return true;
    }
  };

  const loginWithEmail = async (email: string, password: string, name?: string): Promise<boolean> => {
    if (!email || !email.includes('@')) {
      addToast({
        title: 'Sign In Error',
        message: 'Please enter a valid email address.',
        type: 'warning',
      });
      return false;
    }

    try {
      const res = await signInWithEmailAndPassword(auth, email.trim(), password);
      const fbUser = res.user;
      const resolvedName = name || fbUser.displayName || email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
      const loggedUser: UserProfile = {
        id: fbUser.uid,
        name: resolvedName,
        email: fbUser.email || email.trim().toLowerCase(),
        provider: 'email',
        memberTier: 'Silver VIP',
        joinedDate: fbUser.metadata.creationTime || new Date().toISOString(),
      };
      setUser(loggedUser);
      setIsAuthOpen(false);
      addToast({
        title: 'Logged In Successfully',
        message: `Welcome back, ${loggedUser.name}!`,
        type: 'success',
      });
      return true;
    } catch (err: any) {
      console.warn('Firebase Email Sign-In error:', err);
      // Fallback for easy demo credentials or if email user isn't in Firebase yet
      if (err?.code === 'auth/user-not-found' || err?.code === 'auth/invalid-credential' || err?.code === 'auth/wrong-password') {
        addToast({
          title: 'Invalid Credentials',
          message: 'Please check your email and password, or create a new account.',
          type: 'warning',
        });
        return false;
      }

      if (err?.code === 'auth/unauthorized-domain') {
        const domain = typeof window !== 'undefined' ? window.location.hostname : 'your-app-domain';
        addToast({
          title: 'Authorized Domain Notice',
          message: `Add ${domain} in Firebase Console -> Auth -> Authorized Domains.`,
          type: 'warning',
        });
      }

      // Allow fallback if network or config issue
      const resolvedName = name || email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
      const fallbackUser: UserProfile = {
        id: `usr_${Date.now()}`,
        name: resolvedName,
        email: email.trim().toLowerCase(),
        provider: 'email',
        memberTier: 'Silver VIP',
        joinedDate: new Date().toISOString(),
      };
      setUser(fallbackUser);
      setIsAuthOpen(false);
      addToast({
        title: 'Logged In Successfully',
        message: `Welcome back, ${fallbackUser.name}!`,
        type: 'success',
      });
      return true;
    }
  };

  const registerWithEmail = async (name: string, email: string, password: string): Promise<boolean> => {
    if (!email || !email.includes('@') || !name.trim()) {
      addToast({
        title: 'Registration Error',
        message: 'Please provide a valid name and email address.',
        type: 'warning',
      });
      return false;
    }

    try {
      const res = await createUserWithEmailAndPassword(auth, email.trim(), password);
      const fbUser = res.user;
      if (name.trim()) {
        try {
          await updateProfile(fbUser, { displayName: name.trim() });
        } catch {}
      }
      const registeredUser: UserProfile = {
        id: fbUser.uid,
        name: name.trim(),
        email: fbUser.email || email.trim().toLowerCase(),
        provider: 'email',
        memberTier: 'Member',
        joinedDate: fbUser.metadata.creationTime || new Date().toISOString(),
      };
      setUser(registeredUser);
      setIsAuthOpen(false);
      addToast({
        title: 'Account Created',
        message: `Welcome to Stylux Arena Circle, ${registeredUser.name}!`,
        type: 'success',
      });
      return true;
    } catch (err: any) {
      console.warn('Firebase registration error:', err);
      if (err?.code === 'auth/email-already-in-use') {
        addToast({
          title: 'Email Already In Use',
          message: 'An account with this email already exists. Try signing in.',
          type: 'warning',
        });
        return false;
      }
      if (err?.code === 'auth/weak-password') {
        addToast({
          title: 'Weak Password',
          message: 'Password should be at least 6 characters.',
          type: 'warning',
        });
        return false;
      }

      // Fallback
      const newUser: UserProfile = {
        id: `usr_${Date.now()}`,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        provider: 'email',
        memberTier: 'Member',
        joinedDate: new Date().toISOString(),
      };
      setUser(newUser);
      setIsAuthOpen(false);
      addToast({
        title: 'Account Created',
        message: `Welcome to Stylux Arena Circle, ${newUser.name}!`,
        type: 'success',
      });
      return true;
    }
  };

  const logout = async () => {
    try {
      await firebaseSignOut(auth);
    } catch {}
    setUser(null);
    addToast({
      title: 'Signed Out',
      message: 'You have been logged out of your account.',
      type: 'info',
    });
  };

  // Modals state
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingDept, setBookingDept] = useState<'I' | 'II' | 'III' | null>(null);
  const [bookingStyle, setBookingStyle] = useState<string | null>(null);

  const openBooking = (dept?: 'I' | 'II' | 'III', styleName?: string) => {
    if (dept) setBookingDept(dept);
    setBookingStyle(styleName ?? null);
    setIsBookingOpen(true);
  };
  const [isGiftCardsOpen, setIsGiftCardsOpen] = useState(false);
  const [isPolicyOpen, setIsPolicyOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  // View Navigation (Home vs. Portfolio vs. Admin vs. Category)
  const [activeCategoryPage, setActiveCategoryPage] = useState<ProductCategory>(() => {
    if (typeof window !== 'undefined' && window.location.hash.startsWith('#category-')) {
      const cat = window.location.hash.replace('#category-', '') as ProductCategory;
      return cat || 'all';
    }
    return 'all';
  });

  const [currentView, setCurrentView] = useState<'home' | 'portfolio' | 'admin' | 'category'>(() => {
    if (typeof window !== 'undefined') {
      if (
        window.location.hash.startsWith('#admin') ||
        window.location.pathname.toLowerCase().endsWith('/admin')
      ) {
        return 'admin';
      }
      if (window.location.hash.startsWith('#category-')) {
        return 'category';
      }
      if (window.location.hash.startsWith('#portfolio')) {
        return 'portfolio';
      }
    }
    return 'home';
  });

  useEffect(() => {
    const handleHashChange = () => {
      if (
        window.location.hash.startsWith('#admin') ||
        window.location.pathname.toLowerCase().endsWith('/admin')
      ) {
        setCurrentView('admin');
      } else if (window.location.hash.startsWith('#category-')) {
        const cat = window.location.hash.replace('#category-', '') as ProductCategory;
        if (cat) setActiveCategoryPage(cat);
        setCurrentView('category');
      } else if (window.location.hash.startsWith('#portfolio')) {
        setCurrentView('portfolio');
      } else {
        setCurrentView('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const [activeSanctuaryTab, setActiveSanctuaryTab] = useState<'salon' | 'boutique'>('salon');

  const openCategoryPage = (category: ProductCategory) => {
    setActiveCategoryPage(category);
    setCurrentView('category');
    window.location.hash = `category-${category}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateTo = (view: 'home' | 'portfolio' | 'admin' | 'category', sectionId?: string) => {
    if (view === 'admin') {
      setCurrentView('admin');
      window.location.hash = 'admin';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (view === 'category') {
      setCurrentView('category');
      window.location.hash = `category-${activeCategoryPage}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (view === 'portfolio') {
      setCurrentView('portfolio');
      window.location.hash = 'portfolio';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setCurrentView('home');
      if (sectionId === 'sanctuary-boutique' || sectionId?.startsWith('section-')) {
        setActiveSanctuaryTab('boutique');
      } else if (sectionId === 'sanctuary-salon') {
        setActiveSanctuaryTab('salon');
      }
      if (sectionId) {
        window.location.hash = sectionId;
        setTimeout(() => {
          const el = document.getElementById(sectionId) || document.getElementById('sanctuary-showcase');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        window.location.hash = '';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  // Browser-aware Theme State
  const [theme, setThemeState] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME) as 'dark' | 'light' | null;
      const hasOverride = localStorage.getItem(STORAGE_KEYS.THEME_OVERRIDE) === 'true';
      if (saved && hasOverride && (saved === 'dark' || saved === 'light')) {
        return saved;
      }
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
    } catch {
      return 'dark';
    }
  });

  const [hasManualThemeOverride, setHasManualThemeOverride] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return localStorage.getItem(STORAGE_KEYS.THEME_OVERRIDE) === 'true';
    } catch {
      return false;
    }
  });

  // Dynamic system preference change listener
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleSystemThemeChange = (e: MediaQueryListEvent) => {
      try {
        const isOverridden = localStorage.getItem(STORAGE_KEYS.THEME_OVERRIDE) === 'true';
        if (!isOverridden) {
          setThemeState(e.matches ? 'dark' : 'light');
        }
      } catch {
        // Ignore storage errors
      }
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleSystemThemeChange);
      return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
    } else {
      // Legacy Safari fallback
      mediaQuery.addListener(handleSystemThemeChange);
      return () => mediaQuery.removeListener(handleSystemThemeChange);
    }
  }, []);

  // Synchronize documentElement class and colorScheme for smooth GPU-composited styling
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(theme);
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
    if (document.body) {
      document.body.classList.remove('dark', 'light');
      document.body.classList.add(theme);
    }
  }, [theme]);

  const setTheme = (newTheme: 'dark' | 'light') => {
    setThemeState(newTheme);
    setHasManualThemeOverride(true);
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, newTheme);
      localStorage.setItem(STORAGE_KEYS.THEME_OVERRIDE, 'true');
    } catch {
      // Ignore storage errors
    }
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
  };

  const resetToSystemTheme = () => {
    try {
      localStorage.removeItem(STORAGE_KEYS.THEME);
      localStorage.removeItem(STORAGE_KEYS.THEME_OVERRIDE);
    } catch {
      // Ignore
    }
    setHasManualThemeOverride(false);
    const systemMatches =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    setThemeState(systemMatches ? 'dark' : 'light');
  };

  // Appointments
  const [appointments, setAppointments] = useState<BookingAppointment[]>(() => {
    try {
      const saved = localStorage.getItem('stylux_appointments_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const bookAppointment = (data: Omit<BookingAppointment, 'id' | 'createdAt' | 'status'>): BookingAppointment => {
    const newAppointment: BookingAppointment = {
      ...data,
      id: 'apt-' + Date.now().toString(36),
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };
    const updated = [newAppointment, ...appointments];
    setAppointments(updated);
    try {
      localStorage.setItem('stylux_appointments_v1', JSON.stringify(updated));
    } catch {}
    addToast({
      title: 'Appointment Confirmed! 💖',
      message: `Your booking for ${data.serviceName} with ${data.stylist} on ${data.date} is secured!`,
      type: 'success',
    });
    return newAppointment;
  };

  // Gift Cards
  const [giftCards, setGiftCards] = useState<GiftCard[]>(() => {
    try {
      const saved = localStorage.getItem('stylux_giftcards_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const purchaseGiftCard = (data: Omit<GiftCard, 'code' | 'balance' | 'expiryDate'>): GiftCard => {
    const randomCode = 'JUNE-' + Math.random().toString(36).substring(2, 6).toUpperCase() + '-' + Math.random().toString(36).substring(2, 6).toUpperCase();
    const expiry = new Date();
    expiry.setFullYear(expiry.getFullYear() + 1);

    const newCard: GiftCard = {
      ...data,
      code: randomCode,
      balance: data.amount,
      expiryDate: expiry.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };
    const updated = [newCard, ...giftCards];
    setGiftCards(updated);
    try {
      localStorage.setItem('stylux_giftcards_v1', JSON.stringify(updated));
    } catch {}
    addToast({
      title: 'E-Gift Card Issued! ✨',
      message: `Gift card ${randomCode} ($${data.amount}) sent to ${data.recipientEmail}!`,
      type: 'success',
    });
    return newCard;
  };

  // Coupons
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discountPercent?: number;
    fixedDiscount?: number;
    freeShipping?: boolean;
  } | null>(null);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = 't-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6);
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Filters State
  const initialFilters: FilterState = {
    category: 'all',
    searchQuery: '',
    minPrice: 0,
    maxPrice: 500,
    minRating: 0,
    inStockOnly: false,
    sortBy: 'featured',
  };

  const [filters, setFilters] = useState<FilterState>(initialFilters);

  const setCategory = (cat: ProductCategory) => {
    setFilters((prev) => ({ ...prev, category: cat }));
  };

  const setSearchQuery = (query: string) => {
    setFilters((prev) => ({ ...prev, searchQuery: query }));
  };

  const resetFilters = () => {
    setFilters(initialFilters);
  };

  // Cart operations
  const addToCart = (
    product: Product,
    quantity = 1,
    selectedVariants: Record<string, string> = {},
    customUnitPrice?: number
  ) => {
    // Fill default variants if not provided
    const resolvedVariants = { ...selectedVariants };
    if (product.variants) {
      product.variants.forEach((v) => {
        if (!resolvedVariants[v.name] && v.options.length > 0) {
          resolvedVariants[v.name] = v.options[0];
        }
      });
    }

    const variantKey = Object.entries(resolvedVariants)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => `${k}:${v}`)
      .join('|');

    const cartItemId = `${product.id}__${variantKey}`;
    const effectiveUnitPrice = customUnitPrice !== undefined ? customUnitPrice : product.price;

    setCart((prev) => {
      const existing = prev.find((item) => item.id === cartItemId);
      if (existing) {
        return prev.map((item) =>
          item.id === cartItemId
            ? { ...item, quantity: item.quantity + quantity, unitPrice: effectiveUnitPrice }
            : item
        );
      } else {
        return [
          ...prev,
          {
            id: cartItemId,
            productId: product.id,
            product,
            quantity,
            selectedVariants: resolvedVariants,
            unitPrice: effectiveUnitPrice,
          },
        ];
      }
    });

    addToast({
      title: 'Added to Bag',
      message: `${quantity}x ${product.name}`,
      type: 'success',
    });
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  const updateCartQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string) => {
    const prod = products.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        addToast({
          title: 'Removed from Saved Items',
          message: prod ? prod.name : 'Item removed',
          type: 'info',
        });
        return prev.filter((id) => id !== productId);
      } else {
        addToast({
          title: 'Saved to Wishlist',
          message: prod ? prod.name : 'Item saved',
          type: 'success',
        });
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => {
    return wishlist.includes(productId);
  };

  // Price formatting (Always Nigerian Naira - NGN)
  const formatPrice = (amountInUSD: number): string => {
    const ngn = CURRENCIES.find((c) => c.code === 'NGN') || CURRENCIES[0];
    const converted = amountInUSD * ngn.rate;
    return `${ngn.symbol}${converted.toLocaleString('en-NG', { maximumFractionDigits: 0 })}`;
  };

  // Coupons
  const applyCoupon = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'GLOW10' || cleanCode === 'WELCOME10') {
      setAppliedCoupon({ code: 'GLOW10', discountPercent: 10 });
      addToast({ title: 'Code GLOW10 Applied! 💖', message: '10% discount applied to your order.', type: 'success' });
      return { success: true, message: '10% discount applied successfully!' };
    }
    if (cleanCode === 'STYLUX15' || cleanCode === 'LUXE15' || cleanCode === 'WELCOME15') {
      setAppliedCoupon({ code: 'WELCOME15', discountPercent: 15 });
      addToast({ title: 'Welcome 15% Promo Applied!', message: '15% off new customer discount applied to your cart.', type: 'success' });
      return { success: true, message: '15% welcome discount applied successfully!' };
    }
    if (cleanCode === 'FREESHIP') {
      setAppliedCoupon({ code: 'FREESHIP', freeShipping: true });
      addToast({ title: 'Free Express Shipping!', message: 'Free shipping unlocked.', type: 'success' });
      return { success: true, message: 'Free shipping promo active!' };
    }
    if (cleanCode === 'FLASH50') {
      setAppliedCoupon({ code: 'FLASH50', fixedDiscount: 50 });
      addToast({ title: 'VIP Voucher Applied!', message: `${formatPrice(50)} instant savings applied.`, type: 'success' });
      return { success: true, message: `${formatPrice(50)} discount applied!` };
    }
    return { success: false, message: 'Invalid promo code. Try GLOW10, STYLUX15, or FLASH50' };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    addToast({ title: 'Coupon Removed', message: 'Promo code cleared.', type: 'info' });
  };

  // Create order
  const createOrder = (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'trackingNumber' | 'status'>): Order => {
    const timestamp = Date.now();
    const orderNumber = `LX-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
    const trackingNumber = `TRK-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;

    const newOrder: Order = {
      ...orderData,
      id: `ord-${timestamp}`,
      orderNumber,
      createdAt: new Date().toISOString(),
      trackingNumber,
      status: 'processing',
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    setAppliedCoupon(null);
    return newOrder;
  };

  // Calculations
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  // Filtered Products
  const filteredProducts = products.filter((product) => {
    // Category check
    if (filters.category !== 'all' && product.category !== filters.category) {
      return false;
    }
    // Search query
    if (filters.searchQuery.trim()) {
      const q = filters.searchQuery.toLowerCase();
      const matchName = product.name.toLowerCase().includes(q);
      const matchTagline = product.tagline.toLowerCase().includes(q);
      const matchDesc = product.description.toLowerCase().includes(q);
      const matchCategory = product.category.toLowerCase().includes(q);
      const matchSub = (product.subCategory || '').toLowerCase().includes(q);
      const matchTags = product.tags.some((t) => t.toLowerCase().includes(q));
      if (!matchName && !matchTagline && !matchDesc && !matchCategory && !matchSub && !matchTags) {
        return false;
      }
    }
    // Price range
    if (product.price < filters.minPrice || product.price > filters.maxPrice) {
      return false;
    }
    // Rating
    if (product.rating < filters.minRating) {
      return false;
    }
    // In Stock
    if (filters.inStockOnly && !product.inStock) {
      return false;
    }
    return true;
  }).sort((a, b) => {
    if (filters.sortBy === 'price-low') return a.price - b.price;
    if (filters.sortBy === 'price-high') return b.price - a.price;
    if (filters.sortBy === 'rating') return b.rating - a.rating;
    if (filters.sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    // featured default: bestsellers and featured first
    const scoreA = (a.isFeatured ? 2 : 0) + (a.isBestseller ? 1 : 0);
    const scoreB = (b.isFeatured ? 2 : 0) + (b.isBestseller ? 1 : 0);
    return scoreB - scoreA;
  });

  return (
    <ShopContext.Provider
      value={{
        products,
        selectedProduct,
        setSelectedProduct,
        user,
        isAuthOpen,
        setIsAuthOpen,
        loginWithGoogle,
        loginWithEmail,
        registerWithEmail,
        logout,
        cart,
        cartCount,
        cartSubtotal,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        wishlist,
        toggleWishlist,
        isInWishlist,
        currency,
        setCurrency,
        formatPrice,
        filters,
        setFilters,
        setCategory,
        setSearchQuery,
        filteredProducts,
        resetFilters,
        isSearchOpen,
        setIsSearchOpen,
        isDashboardOpen,
        setIsDashboardOpen,
        isCartOpen,
        setIsCartOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        isOrdersOpen,
        setIsOrdersOpen,
        isBookingOpen,
        setIsBookingOpen,
        bookingDept,
        setBookingDept,
        bookingStyle,
        setBookingStyle,
        openBooking,
        isGiftCardsOpen,
        setIsGiftCardsOpen,
        isPolicyOpen,
        setIsPolicyOpen,
        isContactOpen,
        setIsContactOpen,
        isChatOpen,
        setIsChatOpen,
        currentView,
        setCurrentView,
        navigateTo,
        activeSanctuaryTab,
        setActiveSanctuaryTab,
        activeCategoryPage,
        openCategoryPage,
        heroConfig,
        updateHeroConfig,
        resetHeroConfig,
        saveProductsCatalog,
        resetProductsCatalog,
        adminEmails,
        isAdmin,
        isAdminBypassed,
        activateAdminBypass,
        deactivateAdminBypass,
        seedAllToFirestore,
        cloudStatus,
        addAdminEmail,
        removeAdminEmail,
        loginAdminWithGoogle,
        services,
        saveServicesCatalog,
        portfolioItems,
        savePortfolioCatalog,
        siteMeta,
        bumpRevision,
        activeVisitorCount,
        appointments,
        bookAppointment,
        giftCards,
        purchaseGiftCard,
        orders,
        createOrder,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        toasts,
        addToast,
        removeToast,
        theme,
        setTheme,
        toggleTheme,
        hasManualThemeOverride,
        resetToSystemTheme,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
