import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import { modalVariants, backdropVariants } from '../utils/motion';
import {
  X,
  User,
  ShieldCheck,
  Package,
  Heart,
  Calendar,
  LogOut,
  Sparkles,
  ExternalLink,
  Users,
  Plus,
  Trash2,
  Edit3,
  Search,
  CheckCircle2,
  Clock,
  Layers,
  ShoppingBag,
} from 'lucide-react';
import { ProductCategory, Product } from '../types';
import { CATEGORIES_META } from '../data/products';
import { ROOT_ADMIN_EMAIL } from '../data/heroDefaults';

export const UserDashboardModal: React.FC = () => {
  const {
    isDashboardOpen,
    setIsDashboardOpen,
    user,
    isAdmin,
    adminEmails,
    addAdminEmail,
    removeAdminEmail,
    logout,
    orders,
    wishlist,
    formatPrice,
    navigateTo,
    products,
    saveProductsCatalog,
    addToast,
    theme,
  } = useShop();

  const isLight = theme === 'light';
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'products' | 'users'>('profile');

  // Product management quick-update states (for Admin tab inside dashboard)
  const [productSearch, setProductSearch] = useState('');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isSavingProduct, setIsSavingProduct] = useState(false);
  const [ngnPriceInput, setNgnPriceInput] = useState('');

  // User management states
  const [newAdminInput, setNewAdminInput] = useState('');
  const [isSavingAdmin, setIsSavingAdmin] = useState(false);

  if (!isDashboardOpen || !user) return null;

  const NGN_RATE = 1550;

  const handleOpenEditProduct = (p: Product) => {
    setEditingProduct({ ...p });
    setNgnPriceInput(String(Math.round(p.price * NGN_RATE)));
  };

  const handleSaveProductUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    setIsSavingProduct(true);
    const parsedNgn = Number(ngnPriceInput.replace(/,/g, '')) || 0;
    const usdPrice = Number((parsedNgn / NGN_RATE).toFixed(4));

    const updated = products.map((p) =>
      p.id === editingProduct.id
        ? {
            ...editingProduct,
            price: usdPrice,
          }
        : p
    );

    const res = await saveProductsCatalog(updated);
    setIsSavingProduct(false);
    setEditingProduct(null);
    addToast({
      title: res.cloudSynced ? 'Product Updated' : 'Product Updated Locally',
      message: `${editingProduct.name} saved.`,
      type: res.cloudSynced ? 'success' : 'info',
    });
  };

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
        message: `${newAdminInput.trim().toLowerCase()} added to team.`,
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

  const handleRemoveAdmin = async (email: string) => {
    const res = await removeAdminEmail(email);
    addToast({
      title: 'Admin Removed',
      message: `${email} revoked from admin access.`,
      type: 'info',
    });
  };

  const filteredProducts = products.filter(
    (p) =>
      !productSearch.trim() ||
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.category.toLowerCase().includes(productSearch.toLowerCase())
  );

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6"
        id="dashboard-modal-overlay"
      >
        {/* Backdrop */}
        <motion.div
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={() => setIsDashboardOpen(false)}
          className="fixed inset-0 bg-[#0b0b0e]/80 backdrop-blur-md cursor-pointer"
        />

        {/* Modal Window */}
        <motion.div
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={(e) => e.stopPropagation()}
          className={`relative max-w-4xl w-full rounded-3xl overflow-hidden shadow-[0_24px_72px_rgba(0,0,0,0.6)] my-auto max-h-[90vh] flex flex-col z-10 border transition-colors ${
            isLight
              ? 'bg-white/95 text-[#17161a] border-black/10'
              : 'bg-[#131318]/95 text-[#FAF7F2] border-white/15'
          } backdrop-blur-2xl`}
        >
          {/* Header Bar */}
          <div
            className={`p-5 sm:p-6 border-b flex items-center justify-between shrink-0 ${
              isLight ? 'border-black/10 bg-black/[0.02]' : 'border-white/10 bg-white/[0.02]'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37] shrink-0">
                {isAdmin ? <ShieldCheck className="w-6 h-6" /> : <User className="w-6 h-6" />}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-headline text-lg sm:text-xl font-bold">
                    {isAdmin ? 'Admin & Member Dashboard' : 'Member Dashboard'}
                  </h2>
                  {isAdmin && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#d4af37]/20 border border-[#d4af37]/50 text-[#d4af37] text-[10px] font-mono font-bold uppercase tracking-wider">
                      Admin Access
                    </span>
                  )}
                </div>
                <p className="text-xs opacity-65 font-light">
                  {user.name} ({user.email}) · Member since {new Date(user.joinedDate).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => {
                  setIsDashboardOpen(false);
                  logout();
                }}
                className="px-3.5 py-1.5 rounded-full border border-rose-500/30 text-rose-400 hover:bg-rose-500/10 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Sign Out"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => setIsDashboardOpen(false)}
                className="w-9 h-9 rounded-full flex items-center justify-center border border-white/10 hover:border-white/30 text-current opacity-70 hover:opacity-100 transition-all cursor-pointer"
                aria-label="Close Dashboard"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div
            className={`px-6 py-3 border-b flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0 ${
              isLight ? 'border-black/5 bg-black/[0.01]' : 'border-white/5 bg-white/[0.01]'
            }`}
          >
            <button
              type="button"
              onClick={() => setActiveTab('profile')}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'profile'
                  ? 'bg-[#d4af37] text-[#121216] shadow-[0_2px_12px_rgba(212,175,55,0.35)]'
                  : 'opacity-70 hover:opacity-100 hover:bg-white/5'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Overview</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-[#d4af37] text-[#121216] shadow-[0_2px_12px_rgba(212,175,55,0.35)]'
                  : 'opacity-70 hover:opacity-100 hover:bg-white/5'
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              <span>My Orders ({orders.length})</span>
            </button>

            {isAdmin && (
              <>
                <button
                  type="button"
                  onClick={() => setActiveTab('products')}
                  className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                    activeTab === 'products'
                      ? 'bg-[#d4af37] text-[#121216] shadow-[0_2px_12px_rgba(212,175,55,0.35)]'
                      : 'opacity-70 hover:opacity-100 hover:bg-white/5'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Product Updates</span>
                  <span className="px-1.5 py-0.2 rounded-full bg-black/20 text-[9px] font-mono">
                    {products.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('users')}
                  className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                    activeTab === 'users'
                      ? 'bg-[#d4af37] text-[#121216] shadow-[0_2px_12px_rgba(212,175,55,0.35)]'
                      : 'opacity-70 hover:opacity-100 hover:bg-white/5'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>User &amp; Admin Management</span>
                  <span className="px-1.5 py-0.2 rounded-full bg-black/20 text-[9px] font-mono">
                    {adminEmails.length}
                  </span>
                </button>
              </>
            )}
          </div>

          {/* Content Area */}
          <div className="p-6 overflow-y-auto space-y-6 flex-1">
            {/* 1. OVERVIEW TAB */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div
                    className={`p-4 rounded-2xl border ${
                      isLight ? 'bg-black/[0.02] border-black/10' : 'bg-white/[0.03] border-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#d4af37] uppercase tracking-wider mb-1">
                      <Sparkles className="w-4 h-4" />
                      <span>Membership Tier</span>
                    </div>
                    <div className="text-xl font-bold font-headline">{user.memberTier}</div>
                    <p className="text-[11px] opacity-60 mt-1">Exclusive styling perks &amp; concierge</p>
                  </div>

                  <div
                    className={`p-4 rounded-2xl border ${
                      isLight ? 'bg-black/[0.02] border-black/10' : 'bg-white/[0.03] border-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#d4af37] uppercase tracking-wider mb-1">
                      <Package className="w-4 h-4" />
                      <span>Total Consignments</span>
                    </div>
                    <div className="text-xl font-bold font-headline">{orders.length} Orders</div>
                    <p className="text-[11px] opacity-60 mt-1">Track status &amp; digital invoices</p>
                  </div>

                  <div
                    className={`p-4 rounded-2xl border ${
                      isLight ? 'bg-black/[0.02] border-black/10' : 'bg-white/[0.03] border-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#d4af37] uppercase tracking-wider mb-1">
                      <Heart className="w-4 h-4" />
                      <span>Saved Pieces</span>
                    </div>
                    <div className="text-xl font-bold font-headline">{wishlist.length} Items</div>
                    <p className="text-[11px] opacity-60 mt-1">Curated private wishlist</p>
                  </div>
                </div>

                {isAdmin && (
                  <div className="p-5 rounded-2xl border border-[#d4af37]/40 bg-[#d4af37]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5 text-[#d4af37]" />
                        <h4 className="font-headline font-bold text-sm uppercase tracking-wider text-[#d4af37]">
                          Full Admin Control Center
                        </h4>
                      </div>
                      <p className="text-xs opacity-80 leading-relaxed">
                        You have privileged administrative rights. Edit products, manage users, or open the deep Hero &amp; Carousel Customizer.
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setIsDashboardOpen(false);
                          navigateTo('admin');
                        }}
                        className="px-4 py-2.5 rounded-full bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-md cursor-pointer"
                      >
                        <span>Full Admin Page</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 2. ORDERS TAB */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                {orders.length === 0 ? (
                  <div className="py-12 text-center space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-[#d4af37]">
                      <ShoppingBag className="w-6 h-6" />
                    </div>
                    <h3 className="font-headline text-base font-medium">No orders recorded yet</h3>
                    <p className="text-xs opacity-60 max-w-sm mx-auto">
                      Your placed orders, delivery tracking numbers, and digital certificates will show here.
                    </p>
                  </div>
                ) : (
                  orders.map((order) => (
                    <div
                      key={order.id}
                      className={`p-5 rounded-2xl border transition-all ${
                        isLight ? 'bg-black/[0.02] border-black/10' : 'bg-white/[0.03] border-white/10'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10 text-xs">
                        <div className="flex items-center gap-2.5">
                          <span className="font-semibold uppercase tracking-wider">
                            Consignment #{order.orderNumber}
                          </span>
                          <span className="text-[10px] opacity-60 font-mono">{order.createdAt}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono font-bold text-[#d4af37]">
                            {formatPrice(order.total)}
                          </span>
                          <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/30 text-[#d4af37] uppercase tracking-wider font-semibold">
                            {order.status}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1.5 py-3">
                        {order.items.map((it, idx) => (
                          <div key={idx} className="flex items-center justify-between text-xs opacity-80">
                            <span>
                              {it.name} × {it.quantity}
                            </span>
                            <span className="font-mono font-semibold">
                              {formatPrice(it.unitPrice * it.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between text-[11px] opacity-70">
                        <span>
                          Tracking: <strong className="font-mono">{order.trackingNumber}</strong>
                        </span>
                        <span>
                          Estimated Delivery: <strong className="text-[#d4af37]">{order.estimatedDelivery}</strong>
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* 3. PRODUCT UPDATES (ADMIN ONLY) */}
            {isAdmin && activeTab === 'products' && (
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-headline text-base font-bold flex items-center gap-2">
                      <Layers className="w-4 h-4 text-[#d4af37]" />
                      <span>Product Updates &amp; Price Editing</span>
                    </h3>
                    <p className="text-xs opacity-65">
                      Quickly edit prices, descriptions, and stock across your catalog.
                    </p>
                  </div>

                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#d4af37]" />
                    <input
                      type="text"
                      placeholder="Search catalog..."
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                      className={`pl-9 pr-4 py-2 rounded-full border text-xs outline-none w-full sm:w-64 ${
                        isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-white/5 text-white'
                      }`}
                    />
                  </div>
                </div>

                {/* Edit Modal / Inline Drawer */}
                {editingProduct && (
                  <form
                    onSubmit={handleSaveProductUpdate}
                    className={`p-5 rounded-2xl border space-y-4 ${
                      isLight ? 'bg-amber-500/[0.04] border-amber-500/30' : 'bg-[#d4af37]/10 border-[#d4af37]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-headline font-bold text-sm text-[#d4af37] uppercase tracking-wider">
                        Updating: {editingProduct.name}
                      </h4>
                      <button
                        type="button"
                        onClick={() => setEditingProduct(null)}
                        className="text-xs opacity-60 hover:opacity-100 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[11px] font-mono uppercase opacity-70">Price in ₦ (Naira)</label>
                        <input
                          type="number"
                          required
                          value={ngnPriceInput}
                          onChange={(e) => setNgnPriceInput(e.target.value)}
                          className={`w-full px-3.5 py-2 rounded-xl border text-xs font-mono outline-none ${
                            isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-black/40 text-white'
                          }`}
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[11px] font-mono uppercase opacity-70">Stock Status</label>
                        <select
                          value={editingProduct.inStock ? 'true' : 'false'}
                          onChange={(e) =>
                            setEditingProduct({ ...editingProduct, inStock: e.target.value === 'true' })
                          }
                          className={`w-full px-3.5 py-2 rounded-xl border text-xs outline-none ${
                            isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-[#1b1b24] text-white'
                          }`}
                        >
                          <option value="true">In Stock</option>
                          <option value="false">Out of Stock</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-mono uppercase opacity-70">Tagline / Short Summary</label>
                      <input
                        type="text"
                        value={editingProduct.tagline}
                        onChange={(e) => setEditingProduct({ ...editingProduct, tagline: e.target.value })}
                        className={`w-full px-3.5 py-2 rounded-xl border text-xs outline-none ${
                          isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-black/40 text-white'
                        }`}
                      />
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setEditingProduct(null)}
                        className="px-4 py-2 rounded-full border border-white/20 text-xs font-semibold cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSavingProduct}
                        className="px-5 py-2 rounded-full bg-[#d4af37] text-[#121216] font-bold text-xs uppercase tracking-wider cursor-pointer"
                      >
                        {isSavingProduct ? 'Saving...' : 'Save Product Update'}
                      </button>
                    </div>
                  </form>
                )}

                {/* List of Products */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[380px] overflow-y-auto pr-1">
                  {filteredProducts.slice(0, 30).map((prod) => (
                    <div
                      key={prod.id}
                      className={`p-3 rounded-2xl border flex items-center justify-between gap-3 ${
                        isLight ? 'bg-black/[0.02] border-black/10' : 'bg-white/[0.03] border-white/10'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={prod.images[0]}
                          alt={prod.name}
                          className="w-12 h-12 rounded-xl object-cover shrink-0 bg-black/20"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold truncate">{prod.name}</p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="font-mono text-xs font-bold text-[#d4af37]">
                              {formatPrice(prod.price)}
                            </span>
                            <span
                              className={`text-[9px] px-1.5 py-0.2 rounded font-mono ${
                                prod.inStock ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                              }`}
                            >
                              {prod.inStock ? 'In Stock' : 'Sold Out'}
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleOpenEditProduct(prod)}
                        className="p-2 rounded-full bg-[#d4af37]/15 text-[#d4af37] hover:bg-[#d4af37] hover:text-[#121216] transition-colors cursor-pointer shrink-0"
                        title="Update Product"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. USER & ADMIN MANAGEMENT (ADMIN ONLY) */}
            {isAdmin && activeTab === 'users' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-headline text-base font-bold flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#d4af37]" />
                    <span>User &amp; Administrator Management</span>
                  </h3>
                  <p className="text-xs opacity-65">
                    Authorized team administrators with full privileges to publish site updates.
                  </p>
                </div>

                <form onSubmit={handleAddAdmin} className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="email"
                    required
                    placeholder="Enter user email (e.g. manager@styluxarena.com)..."
                    value={newAdminInput}
                    onChange={(e) => setNewAdminInput(e.target.value)}
                    className={`flex-1 px-4 py-2.5 rounded-full border text-xs outline-none ${
                      isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-white/5 text-white'
                    }`}
                  />
                  <button
                    type="submit"
                    disabled={isSavingAdmin}
                    className="px-6 py-2.5 rounded-full bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{isSavingAdmin ? 'Granting...' : 'Grant Admin'}</span>
                  </button>
                </form>

                <div className="space-y-2.5">
                  <label className="text-[11px] font-mono uppercase tracking-wider opacity-70 block">
                    Active Administrative Accounts ({adminEmails.length})
                  </label>
                  {adminEmails.map((email) => {
                    const isRoot = email.toLowerCase() === ROOT_ADMIN_EMAIL.toLowerCase();
                    return (
                      <div
                        key={email}
                        className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 ${
                          isLight ? 'bg-black/[0.02] border-black/10' : 'bg-white/[0.03] border-white/10'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <ShieldCheck className="w-4 h-4 text-[#d4af37] shrink-0" />
                          <span className="text-xs sm:text-sm font-medium truncate">{email}</span>
                          {isRoot && (
                            <span className="px-2 py-0.5 rounded-full bg-[#d4af37]/20 text-[#d4af37] text-[10px] font-mono font-bold shrink-0">
                              Root Master
                            </span>
                          )}
                        </div>

                        {!isRoot && (
                          <button
                            type="button"
                            onClick={() => handleRemoveAdmin(email)}
                            className="p-1.5 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer"
                            title="Revoke Admin Access"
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
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
