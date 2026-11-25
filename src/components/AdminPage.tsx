import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { HeroConfig, HeroSlide, Product, ProductCategory } from '../types';
import { CATEGORIES_META } from '../data/products';
import { ROOT_ADMIN_EMAIL } from '../data/heroDefaults';
import { storage, storageRef, uploadBytes, getDownloadURL } from '../lib/firebase';
import {
  ShieldCheck,
  LogOut,
  ArrowLeft,
  Save,
  RotateCcw,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Image as ImageIcon,
  Upload,
  Search,
  Edit3,
  Users,
  Layout,
  Package,
  Cloud,
  HardDrive,
  X,
  Check,
  AlertTriangle,
} from 'lucide-react';

const NGN_RATE = 1550;

export const AdminPage: React.FC = () => {
  const {
    user,
    isAdmin,
    adminEmails,
    addAdminEmail,
    removeAdminEmail,
    loginAdminWithGoogle,
    loginWithEmail,
    logout,
    navigateTo,
    heroConfig,
    updateHeroConfig,
    resetHeroConfig,
    products,
    saveProductsCatalog,
    resetProductsCatalog,
    formatPrice,
    cloudStatus,
    addToast,
    theme,
  } = useShop();

  const isLight = theme === 'light';
  const [activeTab, setActiveTab] = useState<'hero' | 'products' | 'admins'>('hero');

  // Auth form states (when not logged in)
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  // Hero Editor State
  const [draftHero, setDraftHero] = useState<HeroConfig>(heroConfig);
  const [isSavingHero, setIsSavingHero] = useState(false);
  const [uploadingSlideId, setUploadingSlideId] = useState<string | null>(null);

  useEffect(() => {
    setDraftHero(heroConfig);
  }, [heroConfig]);

  // Products Editor State
  const [productSearch, setProductSearch] = useState('');
  const [productCatFilter, setProductCatFilter] = useState<ProductCategory>('all');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isNewProduct, setIsNewProduct] = useState(false);
  const [ngnPriceInput, setNgnPriceInput] = useState<string>('');
  const [ngnOriginalPriceInput, setNgnOriginalPriceInput] = useState<string>('');
  const [isSavingProducts, setIsSavingProducts] = useState(false);
  const [uploadingProductImg, setUploadingProductImg] = useState(false);

  // Admin Emails State
  const [newAdminInput, setNewAdminInput] = useState('');
  const [isSavingAdmin, setIsSavingAdmin] = useState(false);

  // Sign-In Handlers (Admin only)
  const handleGoogleLogin = async () => {
    setAuthError(null);
    setAuthLoading(true);
    const res = await loginAdminWithGoogle();
    setAuthLoading(false);
    if (!res.success && res.error) {
      setAuthError(res.error);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    const ok = await loginWithEmail(emailInput, passwordInput);
    setAuthLoading(false);
    if (!ok) {
      setAuthError('Sign in failed. Verify your email/password in Firebase Authentication.');
    }
  };

  // Upload image helper (Firebase Storage -> URL)
  const handleImageUpload = async (file: File, folder: string): Promise<string | null> => {
    try {
      const safeName = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
      const fileRef = storageRef(storage, `${folder}/${safeName}`);
      await uploadBytes(fileRef, file);
      const url = await getDownloadURL(fileRef);
      return url;
    } catch (err: any) {
      addToast({
        title: 'Image Upload Note',
        message: err?.message || 'Could not upload to Firebase Storage. You can paste a direct https:// image URL instead.',
        type: 'warning',
      });
      return null;
    }
  };

  // Hero Handlers
  const handleSaveHero = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingHero(true);
    const res = await updateHeroConfig(draftHero);
    setIsSavingHero(false);
    addToast({
      title: res.cloudSynced ? 'Hero Updated & Synced' : 'Hero Saved Locally',
      message: res.cloudSynced
        ? 'Homepage hero text and slides are live across Firestore.'
        : res.error || 'Saved in browser storage.',
      type: res.cloudSynced ? 'success' : 'info',
    });
  };

  const handleSlideChange = (idx: number, field: keyof HeroSlide, value: string) => {
    const nextSlides = [...draftHero.slides];
    nextSlides[idx] = { ...nextSlides[idx], [field]: value };
    setDraftHero({ ...draftHero, slides: nextSlides });
  };

  const handleAddSlide = () => {
    const num = draftHero.slides.length + 1;
    const newSlide: HeroSlide = {
      id: `slide-${Date.now()}`,
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1280&q=75',
      label: `0${num} · NEW SLIDE`,
      caption: 'Luxury Hair & Style Showcase',
    };
    setDraftHero({ ...draftHero, slides: [...draftHero.slides, newSlide] });
  };

  const handleMoveSlide = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= draftHero.slides.length) return;
    const nextSlides = [...draftHero.slides];
    const [moved] = nextSlides.splice(idx, 1);
    nextSlides.splice(target, 0, moved);
    setDraftHero({ ...draftHero, slides: nextSlides });
  };

  const handleDeleteSlide = (idx: number) => {
    const nextSlides = draftHero.slides.filter((_, i) => i !== idx);
    setDraftHero({ ...draftHero, slides: nextSlides });
  };

  // Product Handlers
  const openEditProduct = (prod: Product) => {
    setIsNewProduct(false);
    setEditingProduct({ ...prod, images: [...prod.images] });
    setNgnPriceInput(String(Math.round(prod.price * NGN_RATE)));
    setNgnOriginalPriceInput(prod.originalPrice ? String(Math.round(prod.originalPrice * NGN_RATE)) : '');
  };

  const openNewProduct = () => {
    setIsNewProduct(true);
    setEditingProduct({
      id: `prod-${Date.now()}`,
      name: '',
      tagline: '',
      description: '',
      price: 10,
      category: 'jewelry',
      subCategory: 'Fine Jewelry',
      rating: 5.0,
      reviewCount: 0,
      images: ['https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=75'],
      inStock: true,
      stockCount: 15,
      tags: [],
      details: {},
      reviews: [],
    });
    setNgnPriceInput('15500');
    setNgnOriginalPriceInput('');
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    if (!editingProduct.name.trim()) {
      addToast({ title: 'Missing Name', message: 'Please enter a product name.', type: 'warning' });
      return;
    }

    const parsedNgn = Number(ngnPriceInput.replace(/,/g, '')) || 0;
    const usdBase = Number((parsedNgn / NGN_RATE).toFixed(4));
    const parsedOrigNgn = Number(ngnOriginalPriceInput.replace(/,/g, '')) || 0;
    const usdOrigBase = parsedOrigNgn > parsedNgn ? Number((parsedOrigNgn / NGN_RATE).toFixed(4)) : undefined;

    const cleanImages = editingProduct.images.map((u) => u.trim()).filter(Boolean);
    const finalized: Product = {
      ...editingProduct,
      price: usdBase,
      originalPrice: usdOrigBase,
      images:
        cleanImages.length > 0
          ? cleanImages
          : ['https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=75'],
    };

    const nextProducts = isNewProduct
      ? [finalized, ...products]
      : products.map((p) => (p.id === finalized.id ? finalized : p));

    setIsSavingProducts(true);
    const res = await saveProductsCatalog(nextProducts);
    setIsSavingProducts(false);
    setEditingProduct(null);
    addToast({
      title: res.cloudSynced ? 'Product Saved to Cloud' : 'Product Saved Locally',
      message: `${finalized.name} updated.`,
      type: res.cloudSynced ? 'success' : 'info',
    });
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    const nextProducts = products.filter((p) => p.id !== id);
    const res = await saveProductsCatalog(nextProducts);
    addToast({
      title: 'Product Removed',
      message: `${name} was removed (${res.cloudSynced ? 'Firestore synced' : 'Local cache'}).`,
      type: 'info',
    });
  };

  // Admin Management Handlers
  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminInput.trim()) return;
    setIsSavingAdmin(true);
    const res = await addAdminEmail(newAdminInput);
    setIsSavingAdmin(false);
    if (!res.error || res.cloudSynced) {
      setNewAdminInput('');
      addToast({
        title: 'Admin Added',
        message: `${newAdminInput.trim().toLowerCase()} now has admin access.`,
        type: 'success',
      });
    } else {
      addToast({
        title: 'Admin Update Note',
        message: res.error,
        type: 'warning',
      });
    }
  };

  const filteredAdminProducts = products.filter((p) => {
    const matchesCat = productCatFilter === 'all' || p.category === productCatFilter;
    const q = productSearch.trim().toLowerCase();
    const matchesQ =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchesCat && matchesQ;
  });

  // --------------------------------------------------------------------------
  // 1. UNAUTHENTICATED OR NON-ADMIN VIEW
  // --------------------------------------------------------------------------
  if (!user || !isAdmin) {
    return (
      <div className="min-h-[82vh] flex items-center justify-center px-4 py-12">
        <div className="liquid-glass rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#d4af37] hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Site</span>
            </button>
            <span className="px-2.5 py-1 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/30 text-[10px] font-mono uppercase text-[#d4af37]">
              Admin Portal
            </span>
          </div>

          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center mx-auto text-[#d4af37]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h1 className="font-headline text-2xl font-bold">Stylux Arena Admin</h1>
            <p className="text-xs opacity-70 leading-relaxed">
              Sign in with an authorized admin account ({ROOT_ADMIN_EMAIL}) to edit hero texts, slides, products, and admins. Visitors never need to sign in.
            </p>
          </div>

          {user && !isAdmin && (
            <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 space-y-2 text-xs">
              <div className="flex items-center gap-2 font-semibold text-rose-400">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>Access Restricted</span>
              </div>
              <p className="opacity-80">
                Signed in as <strong>{user.email}</strong>, which is not on the admin allowlist.
              </p>
              <button
                type="button"
                onClick={logout}
                className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
              >
                Sign Out &amp; Switch Account
              </button>
            </div>
          )}

          {authError && (
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300">
              {authError}
            </div>
          )}

          <div className="space-y-4">
            <button
              type="button"
              disabled={authLoading}
              onClick={handleGoogleLogin}
              className="w-full py-3.5 px-5 rounded-full bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-lg cursor-pointer disabled:opacity-60"
            >
              <span>{authLoading ? 'Signing in...' : 'Sign In with Google'}</span>
            </button>

            <div className="flex items-center gap-3 text-[11px] opacity-40">
              <div className="h-px flex-1 bg-current" />
              <span>OR EMAIL</span>
              <div className="h-px flex-1 bg-current" />
            </div>

            <form onSubmit={handleEmailLogin} className="space-y-3">
              <input
                type="email"
                required
                placeholder="Admin email (e.g. devtonicllc@gmail.com)"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border text-xs outline-none ${
                  isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-white/5 text-white'
                }`}
              />
              <input
                type="password"
                required
                placeholder="Password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border text-xs outline-none ${
                  isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-white/5 text-white'
                }`}
              />
              <button
                type="submit"
                disabled={authLoading}
                className={`w-full py-3 rounded-full border text-xs font-semibold uppercase tracking-wider cursor-pointer ${
                  isLight
                    ? 'border-black/15 bg-black/5 hover:bg-black/10 text-black'
                    : 'border-white/15 bg-white/5 hover:bg-white/10 text-white'
                }`}
              >
                Sign In with Email
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // 2. AUTHORIZED ADMIN DASHBOARD
  // --------------------------------------------------------------------------
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-8 pb-28 space-y-8 min-h-screen">
      {/* Top Admin Header */}
      <div className="liquid-glass-header rounded-3xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/30 text-[10px] font-mono font-bold uppercase text-[#d4af37]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin Dashboard</span>
            </span>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-mono ${
                cloudStatus === 'connected'
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                  : 'border-amber-500/30 bg-amber-500/10 text-amber-400'
              }`}
            >
              {cloudStatus === 'connected' ? <Cloud className="w-3 h-3" /> : <HardDrive className="w-3 h-3" />}
              <span>{cloudStatus === 'connected' ? 'Firestore Live' : 'Local + Firestore Ready'}</span>
            </span>
          </div>
          <h1 className="font-headline text-2xl sm:text-3xl font-bold">Manage Stylux Arena</h1>
          <p className="text-xs opacity-65">Signed in as {user.email}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className={`px-4 py-2.5 rounded-full border text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
              isLight ? 'border-black/15 hover:bg-black/5' : 'border-white/15 hover:bg-white/10'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>View Live Site</span>
          </button>

          <button
            type="button"
            onClick={logout}
            className="px-4 py-2.5 rounded-full border border-rose-500/30 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {[
          { id: 'hero', label: 'Hero & Carousel', icon: Layout },
          { id: 'products', label: `Products (${products.length})`, icon: Package },
          { id: 'admins', label: `Admins (${adminEmails.length})`, icon: Users },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`shrink-0 px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                active
                  ? 'bg-[#d4af37] text-[#121216] shadow-[0_4px_16px_rgba(212,175,55,0.3)]'
                  : 'liquid-glass hover:bg-white/10'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* =====================================================================
          TAB 1: HERO SECTION TEXTS & CAROUSEL PICTURES
         ===================================================================== */}
      {activeTab === 'hero' && (
        <form onSubmit={handleSaveHero} className="space-y-6">
          <div className="liquid-glass rounded-3xl p-5 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-black/10 dark:border-white/10 pb-4">
              <div>
                <h2 className="font-headline text-xl font-bold">Homepage Hero Text</h2>
                <p className="text-xs opacity-65">Changes immediately update the main hero banner visitors see first.</p>
              </div>
              <button
                type="button"
                onClick={async () => {
                  await resetHeroConfig();
                  addToast({ title: 'Hero Reset', message: 'Restored default hero copy and slides.', type: 'info' });
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold opacity-70 hover:opacity-100 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Defaults</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono uppercase tracking-wider opacity-70">Headline Line 1</label>
                <input
                  type="text"
                  required
                  value={draftHero.titleLine1}
                  onChange={(e) => setDraftHero({ ...draftHero, titleLine1: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border text-sm outline-none ${
                    isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-white/5 text-white'
                  }`}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-mono uppercase tracking-wider opacity-70">Gold Highlight Text</label>
                <input
                  type="text"
                  required
                  value={draftHero.titleHighlight}
                  onChange={(e) => setDraftHero({ ...draftHero, titleHighlight: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border text-sm outline-none ${
                    isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-white/5 text-white'
                  }`}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-mono uppercase tracking-wider opacity-70">Hero Description</label>
              <textarea
                rows={3}
                required
                value={draftHero.subtitle}
                onChange={(e) => setDraftHero({ ...draftHero, subtitle: e.target.value })}
                className={`w-full px-4 py-3 rounded-xl border text-sm outline-none ${
                  isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-white/5 text-white'
                }`}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono uppercase tracking-wider opacity-70">Primary Button Label</label>
                <input
                  type="text"
                  required
                  value={draftHero.primaryCtaLabel}
                  onChange={(e) => setDraftHero({ ...draftHero, primaryCtaLabel: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border text-sm outline-none ${
                    isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-white/5 text-white'
                  }`}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-mono uppercase tracking-wider opacity-70">Primary Button Sub-label</label>
                <input
                  type="text"
                  value={draftHero.primaryCtaSubLabel}
                  onChange={(e) => setDraftHero({ ...draftHero, primaryCtaSubLabel: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border text-sm outline-none ${
                    isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-white/5 text-white'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Carousel Slides Editor */}
          <div className="liquid-glass rounded-3xl p-5 sm:p-8 space-y-5">
            <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-4">
              <div>
                <h2 className="font-headline text-xl font-bold">Hero Carousel Pictures ({draftHero.slides.length})</h2>
                <p className="text-xs opacity-65">Paste image URLs or upload photos directly.</p>
              </div>
              <button
                type="button"
                onClick={handleAddSlide}
                className="px-4 py-2 rounded-full bg-[#d4af37] text-[#121216] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Slide</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {draftHero.slides.map((slide, idx) => (
                <div
                  key={slide.id}
                  className={`p-4 rounded-2xl border space-y-3 ${
                    isLight ? 'border-black/10 bg-black/[0.02]' : 'border-white/10 bg-white/[0.03]'
                  }`}
                >
                  <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-black/25">
                    <img src={slide.image} alt={slide.caption} className="w-full h-full object-cover" />
                    <div className="absolute top-2 right-2 flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleMoveSlide(idx, -1)}
                        disabled={idx === 0}
                        className="p-1.5 rounded-full bg-black/70 text-white disabled:opacity-30 cursor-pointer"
                        title="Move Up"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMoveSlide(idx, 1)}
                        disabled={idx === draftHero.slides.length - 1}
                        className="p-1.5 rounded-full bg-black/70 text-white disabled:opacity-30 cursor-pointer"
                        title="Move Down"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteSlide(idx)}
                        className="p-1.5 rounded-full bg-rose-600/85 text-white cursor-pointer"
                        title="Remove Slide"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        required
                        placeholder="Image URL (https://...)"
                        value={slide.image}
                        onChange={(e) => handleSlideChange(idx, 'image', e.target.value)}
                        className={`flex-1 px-3 py-2 rounded-xl border text-xs outline-none ${
                          isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-white/5 text-white'
                        }`}
                      />
                      <label className="px-3 py-2 rounded-xl border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#d4af37] text-xs font-semibold flex items-center gap-1.5 cursor-pointer shrink-0">
                        <Upload className="w-3.5 h-3.5" />
                        <span>{uploadingSlideId === slide.id ? '...' : 'Upload'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const f = e.target.files?.[0];
                            if (!f) return;
                            setUploadingSlideId(slide.id);
                            const url = await handleImageUpload(f, 'hero-slides');
                            if (url) handleSlideChange(idx, 'image', url);
                            setUploadingSlideId(null);
                          }}
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Slide Label"
                        value={slide.label}
                        onChange={(e) => handleSlideChange(idx, 'label', e.target.value)}
                        className={`px-3 py-2 rounded-xl border text-xs outline-none ${
                          isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-white/5 text-white'
                        }`}
                      />
                      <input
                        type="text"
                        placeholder="Slide Caption"
                        value={slide.caption}
                        onChange={(e) => handleSlideChange(idx, 'caption', e.target.value)}
                        className={`px-3 py-2 rounded-xl border text-xs outline-none ${
                          isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-white/5 text-white'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSavingHero}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg cursor-pointer disabled:opacity-60"
            >
              <Save className="w-4 h-4" />
              <span>{isSavingHero ? 'Saving...' : 'Save Hero & Carousel'}</span>
            </button>
          </div>
        </form>
      )}

      {/* =====================================================================
          TAB 2: PRODUCTS (PRICES IN NAIRA, PICTURES, DESCRIPTIONS)
         ===================================================================== */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          {/* Controls Bar */}
          <div className="liquid-glass rounded-3xl p-4 sm:p-6 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-2.5 flex-1">
              <label
                className={`flex items-center gap-2 h-11 px-4 rounded-full border flex-1 ${
                  isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-white/5 text-white'
                }`}
              >
                <Search className="w-4 h-4 text-[#d4af37]" />
                <input
                  type="text"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="Search products to edit..."
                  className="w-full bg-transparent text-xs sm:text-sm outline-none"
                />
              </label>

              <select
                value={productCatFilter}
                onChange={(e) => setProductCatFilter(e.target.value as ProductCategory)}
                className={`h-11 px-4 rounded-full border text-xs font-semibold outline-none ${
                  isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-[#1a1a24] text-white'
                }`}
              >
                {CATEGORIES_META.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={async () => {
                  await resetProductsCatalog();
                  addToast({ title: 'Catalog Reset', message: 'Restored default products.', type: 'info' });
                }}
                className="px-4 py-2.5 rounded-full border border-white/15 text-xs font-semibold opacity-75 hover:opacity-100 cursor-pointer"
              >
                Reset Defaults
              </button>

              <button
                type="button"
                onClick={openNewProduct}
                className="px-5 py-2.5 rounded-full bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Product</span>
              </button>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredAdminProducts.map((p) => (
              <div
                key={p.id}
                className="liquid-glass rounded-2xl p-4 flex gap-3.5 items-center justify-between"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0 bg-black/20"
                  />
                  <div className="min-w-0 space-y-0.5">
                    <span className="text-[10px] font-mono uppercase text-[#d4af37]">{p.category}</span>
                    <h3 className="font-headline text-sm font-bold truncate">{p.name}</h3>
                    <div className="font-mono text-xs font-bold">{formatPrice(p.price)}</div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEditProduct(p)}
                    className="p-2.5 rounded-full bg-[#d4af37]/15 text-[#d4af37] hover:bg-[#d4af37] hover:text-[#121216] transition-colors cursor-pointer"
                    aria-label={`Edit ${p.name}`}
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteProduct(p.id, p.name)}
                    className="p-2.5 rounded-full bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white transition-colors cursor-pointer"
                    aria-label={`Delete ${p.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 3: ADMIN ALLOWLIST MANAGEMENT
         ===================================================================== */}
      {activeTab === 'admins' && (
        <div className="liquid-glass rounded-3xl p-5 sm:p-8 max-w-2xl space-y-6">
          <div className="space-y-1">
            <h2 className="font-headline text-xl font-bold">Authorized Admins</h2>
            <p className="text-xs opacity-65">
              Only email addresses listed here can access this dashboard and publish changes.
            </p>
          </div>

          <form onSubmit={handleAddAdmin} className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="email"
              required
              placeholder="Enter Google/Firebase email to grant admin access..."
              value={newAdminInput}
              onChange={(e) => setNewAdminInput(e.target.value)}
              className={`flex-1 px-4 py-3 rounded-full border text-xs sm:text-sm outline-none ${
                isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-white/5 text-white'
              }`}
            />
            <button
              type="submit"
              disabled={isSavingAdmin}
              className="px-6 py-3 rounded-full bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>{isSavingAdmin ? 'Adding...' : 'Add Admin'}</span>
            </button>
          </form>

          <div className="space-y-2.5">
            {adminEmails.map((email) => {
              const isRoot = email.toLowerCase() === ROOT_ADMIN_EMAIL;
              return (
                <div
                  key={email}
                  className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 ${
                    isLight ? 'border-black/10 bg-black/[0.02]' : 'border-white/10 bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ShieldCheck className="w-4 h-4 text-[#d4af37] shrink-0" />
                    <span className="text-xs sm:text-sm font-medium truncate">{email}</span>
                    {isRoot && (
                      <span className="px-2 py-0.5 rounded-full bg-[#d4af37]/15 text-[#d4af37] text-[10px] font-mono font-bold shrink-0">
                        Root Admin
                      </span>
                    )}
                  </div>

                  {!isRoot && (
                    <button
                      type="button"
                      onClick={() => removeAdminEmail(email)}
                      className="p-2 rounded-full text-rose-400 hover:bg-rose-500/15 cursor-pointer"
                      aria-label={`Remove admin ${email}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* =====================================================================
          PRODUCT EDIT / ADD MODAL
         ===================================================================== */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/75 backdrop-blur-md">
          <form
            onSubmit={handleSaveProduct}
            className={`w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border p-5 sm:p-7 space-y-5 ${
              isLight ? 'bg-[#faf9f6] border-black/10 text-[#17161a]' : 'bg-[#14141a] border-white/15 text-white'
            }`}
          >
            <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-3">
              <h3 className="font-headline text-xl font-bold">
                {isNewProduct ? 'Add New Product' : 'Edit Product'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="p-2 rounded-full hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[11px] font-mono uppercase opacity-70">Product Name</label>
                <input
                  type="text"
                  required
                  value={editingProduct.name}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${
                    isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-white/5 text-white'
                  }`}
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono uppercase opacity-70">Category</label>
                <select
                  value={editingProduct.category}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, category: e.target.value as ProductCategory })
                  }
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${
                    isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-[#1b1b24] text-white'
                  }`}
                >
                  {CATEGORIES_META.filter((c) => c.id !== 'all').map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[11px] font-mono uppercase opacity-70">Price in Naira (₦)</label>
                <input
                  type="number"
                  required
                  min="0"
                  value={ngnPriceInput}
                  onChange={(e) => setNgnPriceInput(e.target.value)}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-mono outline-none ${
                    isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-white/5 text-white'
                  }`}
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono uppercase opacity-70">Old Price in ₦ (Optional)</label>
                <input
                  type="number"
                  min="0"
                  placeholder="Leave blank if no discount"
                  value={ngnOriginalPriceInput}
                  onChange={(e) => setNgnOriginalPriceInput(e.target.value)}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-mono outline-none ${
                    isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-white/5 text-white'
                  }`}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase opacity-70">Short Summary (Tagline)</label>
              <input
                type="text"
                required
                value={editingProduct.tagline}
                onChange={(e) => setEditingProduct({ ...editingProduct, tagline: e.target.value })}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${
                  isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-white/5 text-white'
                }`}
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase opacity-70">Full Description</label>
              <textarea
                rows={3}
                required
                value={editingProduct.description}
                onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${
                  isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-white/5 text-white'
                }`}
              />
            </div>

            {/* Product Pictures */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-mono uppercase opacity-70">Product Pictures</label>
                <div className="flex items-center gap-2">
                  <label className="px-3 py-1 rounded-full bg-[#d4af37]/15 text-[#d4af37] text-[11px] font-semibold flex items-center gap-1 cursor-pointer">
                    <Upload className="w-3 h-3" />
                    <span>{uploadingProductImg ? 'Uploading...' : 'Upload Photo'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        setUploadingProductImg(true);
                        const url = await handleImageUpload(f, 'products');
                        if (url) {
                          setEditingProduct({
                            ...editingProduct,
                            images: [url, ...editingProduct.images],
                          });
                        }
                        setUploadingProductImg(false);
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingProduct({ ...editingProduct, images: [...editingProduct.images, ''] })
                    }
                    className="px-3 py-1 rounded-full border border-white/15 text-[11px] font-semibold cursor-pointer"
                  >
                    + Add URL
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                {editingProduct.images.map((imgUrl, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <img
                      src={imgUrl || 'https://via.placeholder.com/40'}
                      alt=""
                      className="w-10 h-10 rounded-lg object-cover bg-black/20 shrink-0"
                    />
                    <input
                      type="text"
                      placeholder="https://..."
                      value={imgUrl}
                      onChange={(e) => {
                        const next = [...editingProduct.images];
                        next[i] = e.target.value;
                        setEditingProduct({ ...editingProduct, images: next });
                      }}
                      className={`flex-1 px-3 py-2 rounded-xl border text-xs outline-none ${
                        isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-white/5 text-white'
                      }`}
                    />
                    {editingProduct.images.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setEditingProduct({
                            ...editingProduct,
                            images: editingProduct.images.filter((_, idx) => idx !== i),
                          })
                        }
                        className="p-2 text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-black/10 dark:border-white/10">
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="px-5 py-2.5 rounded-full border border-white/15 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSavingProducts}
                className="px-6 py-2.5 rounded-full bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>{isSavingProducts ? 'Saving...' : 'Save Product'}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
