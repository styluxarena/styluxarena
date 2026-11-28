import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Scissors, Gem, Shirt, ShoppingBag, Sparkles, Package,
  Image, Sliders, Users, Settings, LogOut, Plus, Pencil, Trash2, Upload,
  CheckCircle2, XCircle, Search, ChevronDown, X, Eye, EyeOff, RefreshCw,
  Star, TrendingUp, Clock, Menu, AlertTriangle, Database, Save,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Product, ProductCategory, BeautyService } from '../types';
import { PortfolioItem } from '../data/portfolio';
import { storage, storageRef, uploadBytes, getDownloadURL } from '../lib/firebase';

// ─── Types ───────────────────────────────────────────────────────────────────
type AdminSection =
  | 'dashboard' | 'hair-services' | 'wigs' | 'jewelry' | 'clothing'
  | 'handbags' | 'perfume' | 'bodycream' | 'portfolio' | 'hero' | 'users' | 'settings';

interface NavItem {
  id: AdminSection;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
const statusBadge = (inStock: boolean) => (
  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
    inStock ? 'bg-emerald-500/15 text-emerald-400' : 'bg-red-500/15 text-red-400'
  }`}>
    {inStock ? <CheckCircle2 className="w-2.5 h-2.5" /> : <XCircle className="w-2.5 h-2.5" />}
    {inStock ? 'Active' : 'Out of Stock'}
  </span>
);

const formatNGN = (usd: number) => `₦${(usd * 1550).toLocaleString()}`;

function useImageUpload() {
  const [uploading, setUploading] = useState(false);
  const upload = async (file: File, path: string): Promise<string | null> => {
    setUploading(true);
    try {
      const ref = storageRef(storage, path);
      await uploadBytes(ref, file);
      const url = await getDownloadURL(ref);
      return url;
    } catch (e) {
      console.error('Upload failed', e);
      return null;
    } finally {
      setUploading(false);
    }
  };
  return { upload, uploading };
}

// ─── Blank product template ──────────────────────────────────────────────────
const blankProduct = (category: ProductCategory): Omit<Product, 'id'> => ({
  name: '',
  tagline: '',
  description: '',
  price: 0,
  category,
  rating: 5,
  reviewCount: 0,
  images: [],
  inStock: true,
  stockCount: 10,
  tags: [],
  details: {},
  reviews: [],
});

// ─── Product Row ─────────────────────────────────────────────────────────────
const ProductRow: React.FC<{
  product: Product;
  onEdit: (p: Product) => void;
  onDelete: (id: string) => void;
}> = ({ product, onEdit, onDelete }) => (
  <tr className="border-b border-white/[0.06] hover:bg-white/[0.03] transition-colors">
    <td className="py-3 px-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg overflow-hidden bg-white/10 shrink-0">
          {product.images[0] ? (
            <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Package className="w-4 h-4 text-white/30" />
            </div>
          )}
        </div>
        <div>
          <p className="text-white text-sm font-medium leading-tight">{product.name}</p>
          <p className="text-white/40 text-[11px] mt-0.5">{product.tagline}</p>
        </div>
      </div>
    </td>
    <td className="py-3 px-4 text-white/60 text-sm">{product.category}</td>
    <td className="py-3 px-4 text-white text-sm font-mono">{formatNGN(product.price)}</td>
    <td className="py-3 px-4">{statusBadge(product.inStock)}</td>
    <td className="py-3 px-4">
      <div className="flex items-center gap-2">
        <button
          onClick={() => onEdit(product)}
          className="p-1.5 rounded-lg hover:bg-white/10 text-white/50 hover:text-[#d4af37] transition-colors"
        >
          <Pencil className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => onDelete(product.id)}
          className="p-1.5 rounded-lg hover:bg-red-500/10 text-white/50 hover:text-red-400 transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </td>
  </tr>
);

// ─── Service Row ─────────────────────────────────────────────────────────────
const ServiceRow: React.FC<{
  service: BeautyService;
  onEdit: (s: BeautyService) => void;
  onDelete: (id: string) => void;
}> = ({ service, onEdit, onDelete }) => (
  <tr className="border-b border-white/[0.06] hover:bg-white/[0.03] transition-colors">
    <td className="py-3 px-4">
      <p className="text-white text-sm font-medium">{service.title}</p>
      <p className="text-white/40 text-[11px] mt-0.5">{service.category}</p>
    </td>
    <td className="py-3 px-4 text-white/60 text-sm">{service.durationMinutes} min</td>
    <td className="py-3 px-4 text-white text-sm font-mono">{formatNGN(service.price)}</td>
    <td className="py-3 px-4 text-white/60 text-sm font-mono">{formatNGN(service.deposit)}</td>
    <td className="py-3 px-4">
      <div className="flex items-center gap-2">
        <button
          onClick={() => onEdit(service)}
          className="p-1.5 rounded-lg hover:bg-white/10 text-white/50 hover:text-[#d4af37] transition-colors"
        >
          <Pencil className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => onDelete(service.id)}
          className="p-1.5 rounded-lg hover:bg-red-500/10 text-white/50 hover:text-red-400 transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </td>
  </tr>
);

// ─── Product Edit Modal ───────────────────────────────────────────────────────
const ProductEditModal: React.FC<{
  product: Product | null;
  category: ProductCategory;
  onSave: (p: Product) => void;
  onClose: () => void;
}> = ({ product, category, onSave, onClose }) => {
  const { upload, uploading } = useImageUpload();
  const fileRef = useRef<HTMLInputElement>(null);
  const isNew = !product;
  const [form, setForm] = useState<Product>(
    product ?? { id: `prod_${Date.now()}`, ...blankProduct(category) }
  );

  const handleImageFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await upload(file, `products/${form.id}/${file.name}`);
    if (url) setForm(f => ({ ...f, images: [url, ...f.images.slice(1)] }));
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative bg-[#111118] border border-white/10 rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <h3 className="text-white font-semibold">{isNew ? 'Add Product' : 'Edit Product'}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 text-white/50 hover:text-white transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 space-y-4">
          {/* Image upload */}
          <div>
            <label className="block text-white/60 text-xs mb-1.5">Product Image</label>
            <div className="flex gap-3 items-center">
              <div className="w-16 h-16 rounded-xl bg-white/[0.06] border border-white/10 overflow-hidden">
                {form.images[0] ? (
                  <img src={form.images[0]} className="w-full h-full object-cover" alt="" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Package className="w-6 h-6 text-white/20" />
                  </div>
                )}
              </div>
              <div className="flex-1 space-y-2">
                <button
                  onClick={() => fileRef.current?.click()}
                  disabled={uploading}
                  className="flex items-center gap-2 px-3 py-1.5 bg-white/[0.06] hover:bg-white/10 border border-white/10 rounded-lg text-white/70 text-xs transition-colors disabled:opacity-50"
                >
                  <Upload className="w-3.5 h-3.5" />
                  {uploading ? 'Uploading…' : 'Upload Photo'}
                </button>
                <input
                  value={form.images[0] ?? ''}
                  onChange={e => setForm(f => ({ ...f, images: [e.target.value, ...f.images.slice(1)] }))}
                  placeholder="Or paste image URL"
                  className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-1.5 text-white/80 text-xs placeholder-white/30 outline-none focus:border-[#d4af37]/40"
                />
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImageFile} />
              </div>
            </div>
          </div>
          {/* Name */}
          <div>
            <label className="block text-white/60 text-xs mb-1.5">Product Name *</label>
            <input
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2 text-white text-sm placeholder-white/30 outline-none focus:border-[#d4af37]/40"
              placeholder="e.g. Brazilian Lace Frontal Wig"
            />
          </div>
          {/* Tagline */}
          <div>
            <label className="block text-white/60 text-xs mb-1.5">Tagline</label>
            <input
              value={form.tagline}
              onChange={e => setForm(f => ({ ...f, tagline: e.target.value }))}
              className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2 text-white text-sm placeholder-white/30 outline-none focus:border-[#d4af37]/40"
              placeholder="Short description"
            />
          </div>
          {/* Description */}
          <div>
            <label className="block text-white/60 text-xs mb-1.5">Description</label>
            <textarea
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              rows={3}
              className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2 text-white text-sm placeholder-white/30 outline-none focus:border-[#d4af37]/40 resize-none"
              placeholder="Full product description"
            />
          </div>
          {/* Price + Stock */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-white/60 text-xs mb-1.5">Price (USD)</label>
              <input
                type="number"
                min={0}
                value={form.price}
                onChange={e => setForm(f => ({ ...f, price: parseFloat(e.target.value) || 0 }))}
                className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-[#d4af37]/40"
              />
            </div>
            <div>
              <label className="block text-white/60 text-xs mb-1.5">Stock Count</label>
              <input
                type="number"
                min={0}
                value={form.stockCount}
                onChange={e => setForm(f => ({ ...f, stockCount: parseInt(e.target.value) || 0 }))}
                className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-[#d4af37]/40"
              />
            </div>
          </div>
          {/* In stock toggle */}
          <div className="flex items-center justify-between">
            <span className="text-white/60 text-sm">In Stock / Active</span>
            <button
              onClick={() => setForm(f => ({ ...f, inStock: !f.inStock }))}
              className={`w-11 h-6 rounded-full transition-colors relative ${form.inStock ? 'bg-emerald-500' : 'bg-white/20'}`}
            >
              <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${form.inStock ? 'translate-x-5' : 'translate-x-0.5'}`} />
            </button>
          </div>
          {/* Price preview */}
          <div className="bg-[#d4af37]/10 border border-[#d4af37]/20 rounded-xl p-3">
            <p className="text-white/50 text-xs">Price in Naira</p>
            <p className="text-[#d4af37] text-xl font-bold font-mono mt-0.5">{formatNGN(form.price)}</p>
          </div>
        </div>
        <div className="flex gap-3 p-5 border-t border-white/10">
          <button
            onClick={onClose}
            className="flex-1 py-2 rounded-xl bg-white/[0.06] hover:bg-white/10 text-white/60 text-sm transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => { onSave(form); onClose(); }}
            disabled={!form.name}
            className="flex-1 py-2 rounded-xl bg-[#d4af37] hover:bg-[#c9a832] text-black text-sm font-semibold transition-colors disabled:opacity-40"
          >
            {isNew ? 'Add Product' : 'Save Changes'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

// ─── Service Edit Modal ───────────────────────────────────────────────────────
const ServiceEditModal: React.FC<{
  service: BeautyService | null;
  onSave: (s: BeautyService) => void;
  onClose: () => void;
}> = ({ service, onSave, onClose }) => {
  const isNew = !service;
  const [form, setForm] = useState<BeautyService>(
    service ?? {
      id: `srv_${Date.now()}`,
      title: '', category: 'Hair Install', durationMinutes: 60,
      price: 0, deposit: 0, description: '', image: '', includes: [],
    }
  );

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative bg-[#111118] border border-white/10 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <h3 className="text-white font-semibold">{isNew ? 'Add Service' : 'Edit Service'}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 text-white/50 hover:text-white transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <label className="block text-white/60 text-xs mb-1.5">Service Title *</label>
            <input
              value={form.title}
              onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2 text-white text-sm placeholder-white/30 outline-none focus:border-[#d4af37]/40"
              placeholder="e.g. HD Frontal Lace Wig Install"
            />
          </div>
          <div>
            <label className="block text-white/60 text-xs mb-1.5">Category</label>
            <select
              value={form.category}
              onChange={e => setForm(f => ({ ...f, category: e.target.value as BeautyService['category'] }))}
              className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-[#d4af37]/40"
            >
              {['Hair Install', 'Customization', 'Styling', 'Lashes & Makeup', 'Maintenance'].map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-white/60 text-xs mb-1.5">Duration (min)</label>
              <input
                type="number" min={15} step={15} value={form.durationMinutes}
                onChange={e => setForm(f => ({ ...f, durationMinutes: parseInt(e.target.value) || 60 }))}
                className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-[#d4af37]/40"
              />
            </div>
            <div>
              <label className="block text-white/60 text-xs mb-1.5">Price (USD)</label>
              <input
                type="number" min={0} value={form.price}
                onChange={e => setForm(f => ({ ...f, price: parseFloat(e.target.value) || 0 }))}
                className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-[#d4af37]/40"
              />
            </div>
            <div>
              <label className="block text-white/60 text-xs mb-1.5">Deposit (USD)</label>
              <input
                type="number" min={0} value={form.deposit}
                onChange={e => setForm(f => ({ ...f, deposit: parseFloat(e.target.value) || 0 }))}
                className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-[#d4af37]/40"
              />
            </div>
          </div>
          <div>
            <label className="block text-white/60 text-xs mb-1.5">Description</label>
            <textarea
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              rows={3}
              className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2 text-white text-sm placeholder-white/30 outline-none focus:border-[#d4af37]/40 resize-none"
            />
          </div>
          <div className="bg-[#d4af37]/10 border border-[#d4af37]/20 rounded-xl p-3 grid grid-cols-2 gap-2">
            <div>
              <p className="text-white/50 text-xs">Service Price</p>
              <p className="text-[#d4af37] text-lg font-bold font-mono">{formatNGN(form.price)}</p>
            </div>
            <div>
              <p className="text-white/50 text-xs">Deposit</p>
              <p className="text-[#d4af37] text-lg font-bold font-mono">{formatNGN(form.deposit)}</p>
            </div>
          </div>
        </div>
        <div className="flex gap-3 p-5 border-t border-white/10">
          <button onClick={onClose} className="flex-1 py-2 rounded-xl bg-white/[0.06] hover:bg-white/10 text-white/60 text-sm transition-colors">Cancel</button>
          <button
            onClick={() => { onSave(form); onClose(); }}
            disabled={!form.title}
            className="flex-1 py-2 rounded-xl bg-[#d4af37] hover:bg-[#c9a832] text-black text-sm font-semibold transition-colors disabled:opacity-40"
          >
            {isNew ? 'Add Service' : 'Save Changes'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

// ─── Products Section ─────────────────────────────────────────────────────────
const ProductsSection: React.FC<{ category: ProductCategory; label: string }> = ({ category, label }) => {
  const { products, saveProductsCatalog, addToast } = useShop();
  const [search, setSearch] = useState('');
  const [stockFilter, setStockFilter] = useState<'all' | 'active' | 'out'>('all');
  const [editProduct, setEditProduct] = useState<Product | null | 'new'>(null);

  const categoryProducts = products.filter(p =>
    p.category === category &&
    (search === '' || p.name.toLowerCase().includes(search.toLowerCase())) &&
    (stockFilter === 'all' || (stockFilter === 'active' ? p.inStock : !p.inStock))
  );

  const handleSave = async (updated: Product) => {
    const existing = products.find(p => p.id === updated.id);
    const next = existing
      ? products.map(p => p.id === updated.id ? updated : p)
      : [...products, updated];
    const { cloudSynced, error } = await saveProductsCatalog(next);
    addToast({ title: cloudSynced ? 'Saved to Firestore ✓' : 'Saved locally', message: error, type: cloudSynced ? 'success' : 'warning' });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this product?')) return;
    const next = products.filter(p => p.id !== id);
    await saveProductsCatalog(next);
    addToast({ title: 'Product deleted', type: 'success' });
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex flex-col sm:flex-row gap-3 mb-5 items-start sm:items-center justify-between">
        <div className="flex gap-2 flex-1 w-full sm:max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/40" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search products…"
              className="w-full bg-white/[0.05] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-white text-sm placeholder-white/30 outline-none focus:border-[#d4af37]/40"
            />
          </div>
          <select
            value={stockFilter}
            onChange={e => setStockFilter(e.target.value as typeof stockFilter)}
            className="bg-white/[0.05] border border-white/10 rounded-xl px-3 py-2 text-white/70 text-sm outline-none"
          >
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="out">Out of Stock</option>
          </select>
        </div>
        <button
          onClick={() => setEditProduct('new')}
          className="flex items-center gap-2 px-4 py-2 bg-[#d4af37] hover:bg-[#c9a832] text-black text-sm font-semibold rounded-xl transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" /> Add {label}
        </button>
      </div>

      <div className="flex-1 overflow-auto rounded-xl border border-white/[0.08] bg-white/[0.02]">
        {categoryProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-white/30">
            <Package className="w-10 h-10 mb-3" />
            <p className="text-sm">No {label} products yet</p>
            <button
              onClick={() => setEditProduct('new')}
              className="mt-4 px-4 py-2 rounded-xl border border-[#d4af37]/30 text-[#d4af37] text-sm hover:bg-[#d4af37]/10 transition-colors"
            >
              Add first product
            </button>
          </div>
        ) : (
          <table className="w-full text-left min-w-[600px]">
            <thead>
              <tr className="border-b border-white/[0.08]">
                <th className="py-3 px-4 text-white/40 text-xs font-medium uppercase tracking-wider">Product</th>
                <th className="py-3 px-4 text-white/40 text-xs font-medium uppercase tracking-wider">Category</th>
                <th className="py-3 px-4 text-white/40 text-xs font-medium uppercase tracking-wider">Price</th>
                <th className="py-3 px-4 text-white/40 text-xs font-medium uppercase tracking-wider">Status</th>
                <th className="py-3 px-4 text-white/40 text-xs font-medium uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody>
              {categoryProducts.map(p => (
                <ProductRow key={p.id} product={p} onEdit={setEditProduct} onDelete={handleDelete} />
              ))}
            </tbody>
          </table>
        )}
      </div>

      <p className="text-white/30 text-xs mt-3">{categoryProducts.length} product{categoryProducts.length !== 1 ? 's' : ''} in {label}</p>

      <AnimatePresence>
        {editProduct && (
          <ProductEditModal
            product={editProduct === 'new' ? null : editProduct}
            category={category}
            onSave={handleSave}
            onClose={() => setEditProduct(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// ─── Hair Services Section ────────────────────────────────────────────────────
const HairServicesSection: React.FC = () => {
  const { services, saveServicesCatalog, addToast } = useShop();
  const [search, setSearch] = useState('');
  const [editService, setEditService] = useState<BeautyService | null | 'new'>(null);

  const filtered = services.filter(s =>
    search === '' || s.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleSave = async (updated: BeautyService) => {
    const existing = services.find(s => s.id === updated.id);
    const next = existing
      ? services.map(s => s.id === updated.id ? updated : s)
      : [...services, updated];
    const { cloudSynced, error } = await saveServicesCatalog(next);
    addToast({ title: cloudSynced ? 'Service saved ✓' : 'Saved locally', message: error, type: cloudSynced ? 'success' : 'warning' });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this service?')) return;
    const next = services.filter(s => s.id !== id);
    await saveServicesCatalog(next);
    addToast({ title: 'Service deleted', type: 'success' });
  };

  const handleInitialize = async () => {
    const { BEAUTY_SERVICES } = await import('../data/services');
    const { cloudSynced } = await saveServicesCatalog(BEAUTY_SERVICES);
    addToast({ title: cloudSynced ? 'Services initialized ✓' : 'Saved locally', type: 'success' });
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex flex-col sm:flex-row gap-3 mb-5 items-start sm:items-center justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/40" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search services…"
            className="w-full bg-white/[0.05] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-white text-sm placeholder-white/30 outline-none focus:border-[#d4af37]/40"
          />
        </div>
        <div className="flex gap-2">
          {services.length === 0 && (
            <button
              onClick={handleInitialize}
              className="flex items-center gap-2 px-3 py-2 border border-white/10 hover:bg-white/[0.06] text-white/60 text-sm rounded-xl transition-colors"
            >
              <Database className="w-3.5 h-3.5" /> Initialize Defaults
            </button>
          )}
          <button
            onClick={() => setEditService('new')}
            className="flex items-center gap-2 px-4 py-2 bg-[#d4af37] hover:bg-[#c9a832] text-black text-sm font-semibold rounded-xl transition-colors"
          >
            <Plus className="w-4 h-4" /> Add Service
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto rounded-xl border border-white/[0.08] bg-white/[0.02]">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-white/30">
            <Scissors className="w-10 h-10 mb-3" />
            <p className="text-sm">No services yet. Add one or initialize from defaults.</p>
          </div>
        ) : (
          <table className="w-full text-left min-w-[600px]">
            <thead>
              <tr className="border-b border-white/[0.08]">
                <th className="py-3 px-4 text-white/40 text-xs font-medium uppercase tracking-wider">Service</th>
                <th className="py-3 px-4 text-white/40 text-xs font-medium uppercase tracking-wider">Duration</th>
                <th className="py-3 px-4 text-white/40 text-xs font-medium uppercase tracking-wider">Price</th>
                <th className="py-3 px-4 text-white/40 text-xs font-medium uppercase tracking-wider">Deposit</th>
                <th className="py-3 px-4 text-white/40 text-xs font-medium uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <ServiceRow key={s.id} service={s} onEdit={setEditService} onDelete={handleDelete} />
              ))}
            </tbody>
          </table>
        )}
      </div>
      <p className="text-white/30 text-xs mt-3">{filtered.length} service{filtered.length !== 1 ? 's' : ''}</p>

      <AnimatePresence>
        {editService && (
          <ServiceEditModal
            service={editService === 'new' ? null : editService}
            onSave={handleSave}
            onClose={() => setEditService(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// ─── Dashboard Section ────────────────────────────────────────────────────────
const DashboardSection: React.FC = () => {
  const { products, services, activeVisitorCount, siteMeta, cloudStatus, saveProductsCatalog, saveServicesCatalog, addToast } = useShop();

  const handleSeedFirestore = async () => {
    const { PRODUCTS } = await import('../data/products');
    const { BEAUTY_SERVICES } = await import('../data/services');
    const r1 = await saveProductsCatalog(PRODUCTS);
    const r2 = await saveServicesCatalog(BEAUTY_SERVICES);
    addToast({
      title: (r1.cloudSynced && r2.cloudSynced) ? 'Firestore seeded ✓' : 'Saved locally',
      type: (r1.cloudSynced && r2.cloudSynced) ? 'success' : 'warning',
    });
  };

  const stats = [
    { label: 'Total Products', value: products.length, icon: <Package className="w-5 h-5" />, sub: `${products.filter(p => p.inStock).length} active` },
    { label: 'Hair Services', value: services.length, icon: <Scissors className="w-5 h-5" />, sub: 'in catalog' },
    { label: 'Live Visitors', value: activeVisitorCount, icon: <TrendingUp className="w-5 h-5" />, sub: 'active sessions' },
    { label: 'Revision', value: siteMeta.revisionNumber, icon: <RefreshCw className="w-5 h-5" />, sub: siteMeta.version },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(s => (
          <div key={s.label} className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-white/40 text-xs uppercase tracking-wider">{s.label}</span>
              <span className="text-[#d4af37]/70">{s.icon}</span>
            </div>
            <p className="text-3xl font-bold text-white">{s.value}</p>
            <p className="text-white/40 text-xs mt-1">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="text-white font-medium">Database Status</h4>
            <p className="text-white/40 text-sm mt-0.5">Firestore real-time sync</p>
          </div>
          <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
            cloudStatus === 'connected' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-amber-500/15 text-amber-400'
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full ${cloudStatus === 'connected' ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
            {cloudStatus === 'connected' ? 'Connected' : 'Local mode'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-white/[0.03] rounded-xl p-3">
            <p className="text-white/40 text-xs mb-1">Last Updated</p>
            <p className="text-white text-sm">{new Date(siteMeta.lastUpdatedAt).toLocaleString()}</p>
          </div>
          <div className="bg-white/[0.03] rounded-xl p-3">
            <p className="text-white/40 text-xs mb-1">Version</p>
            <p className="text-white text-sm font-mono">{siteMeta.version} · Rev {siteMeta.revisionNumber}</p>
          </div>
        </div>

        <button
          onClick={handleSeedFirestore}
          className="mt-4 flex items-center gap-2 px-4 py-2 bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 rounded-xl text-white/70 text-sm transition-colors"
        >
          <Database className="w-4 h-4" />
          Initialize Firestore with Default Data
        </button>
      </div>

      <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5">
        <h4 className="text-white font-medium mb-3">Category Breakdown</h4>
        <div className="space-y-2">
          {[
            { cat: 'Wigs & Hair', key: 'wigs' as ProductCategory },
            { cat: 'Jewelry & Watches', key: 'jewelry' as ProductCategory },
            { cat: 'Clothing', key: 'clothing' as ProductCategory },
            { cat: 'Handbags', key: 'handbags' as ProductCategory },
            { cat: 'Fragrances', key: 'perfume' as ProductCategory },
            { cat: 'Body Care', key: 'bodycream' as ProductCategory },
          ].map(r => {
            const count = products.filter(p => p.category === r.key).length;
            const pct = products.length > 0 ? Math.round((count / products.length) * 100) : 0;
            return (
              <div key={r.cat} className="flex items-center gap-3">
                <span className="text-white/60 text-sm w-40 shrink-0">{r.cat}</span>
                <div className="flex-1 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                  <div className="h-full bg-[#d4af37]/60 rounded-full" style={{ width: `${pct}%` }} />
                </div>
                <span className="text-white/60 text-sm font-mono w-10 text-right">{count}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ─── Users Section ────────────────────────────────────────────────────────────
const UsersSection: React.FC = () => {
  const { adminEmails, addAdminEmail, removeAdminEmail, addToast } = useShop();
  const [newEmail, setNewEmail] = useState('');
  const [adding, setAdding] = useState(false);

  const handleAdd = async () => {
    if (!newEmail.includes('@')) return;
    setAdding(true);
    const { cloudSynced, error } = await addAdminEmail(newEmail);
    setAdding(false);
    setNewEmail('');
    addToast({ title: cloudSynced ? 'Admin added ✓' : 'Saved locally', message: error, type: cloudSynced ? 'success' : 'warning' });
  };

  const handleRemove = async (email: string) => {
    if (!confirm(`Remove ${email} from admins?`)) return;
    const { cloudSynced, error } = await removeAdminEmail(email);
    addToast({ title: cloudSynced ? 'Admin removed' : error || 'Cannot remove', type: cloudSynced ? 'success' : 'warning' });
  };

  return (
    <div className="space-y-5">
      <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-white/[0.08]">
          <h4 className="text-white font-medium">Admin Users</h4>
          <p className="text-white/40 text-sm mt-0.5">These emails have full admin access</p>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/[0.06]">
              <th className="py-3 px-4 text-white/40 text-xs font-medium uppercase tracking-wider text-left">Email</th>
              <th className="py-3 px-4 text-white/40 text-xs font-medium uppercase tracking-wider text-left">Role</th>
              <th className="py-3 px-4 text-white/40 text-xs font-medium uppercase tracking-wider text-left">Status</th>
              <th className="py-3 px-4 text-white/40 text-xs font-medium uppercase tracking-wider text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {adminEmails.map((email, i) => (
              <tr key={email} className="border-b border-white/[0.05] hover:bg-white/[0.02] transition-colors">
                <td className="py-3 px-4">
                  <p className="text-white text-sm">{email}</p>
                </td>
                <td className="py-3 px-4">
                  <span className="text-[#d4af37] text-xs font-semibold uppercase tracking-wider">
                    {i === 0 ? 'Super Admin' : 'Admin'}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-emerald-500/15 text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Active
                  </span>
                </td>
                <td className="py-3 px-4">
                  {i === 0 ? (
                    <span className="text-white/20 text-xs">Protected</span>
                  ) : (
                    <button
                      onClick={() => handleRemove(email)}
                      className="p-1.5 rounded-lg hover:bg-red-500/10 text-white/50 hover:text-red-400 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5">
        <h4 className="text-white font-medium mb-3">Add Admin</h4>
        <div className="flex gap-2">
          <input
            value={newEmail}
            onChange={e => setNewEmail(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
            placeholder="admin@email.com"
            type="email"
            className="flex-1 bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-white text-sm placeholder-white/30 outline-none focus:border-[#d4af37]/40"
          />
          <button
            onClick={handleAdd}
            disabled={adding || !newEmail.includes('@')}
            className="flex items-center gap-2 px-4 py-2 bg-[#d4af37] hover:bg-[#c9a832] text-black text-sm font-semibold rounded-xl transition-colors disabled:opacity-40"
          >
            {adding ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── Hero Section ─────────────────────────────────────────────────────────────
const HeroSection: React.FC = () => {
  const { heroConfig, updateHeroConfig, addToast } = useShop();
  const [form, setForm] = useState(heroConfig);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    const { cloudSynced, error } = await updateHeroConfig(form);
    setSaving(false);
    addToast({ title: cloudSynced ? 'Hero updated ✓' : 'Saved locally', message: error, type: cloudSynced ? 'success' : 'warning' });
  };

  return (
    <div className="space-y-5 max-w-2xl">
      <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5 space-y-4">
        <h4 className="text-white font-medium">Hero Text</h4>
        {[
          { label: 'Title Line 1', key: 'titleLine1' as const },
          { label: 'Title Highlight', key: 'titleHighlight' as const },
          { label: 'Subtitle', key: 'subtitle' as const },
          { label: 'CTA Label', key: 'primaryCtaLabel' as const },
          { label: 'CTA Sub Label', key: 'primaryCtaSubLabel' as const },
        ].map(({ label, key }) => (
          <div key={key}>
            <label className="block text-white/50 text-xs mb-1.5">{label}</label>
            <input
              value={form[key]}
              onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
              className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-[#d4af37]/40"
            />
          </div>
        ))}
      </div>

      <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-white font-medium">Hero Slides ({form.slides.length})</h4>
          <button
            onClick={() => setForm(f => ({
              ...f,
              slides: [...f.slides, { id: `slide_${Date.now()}`, image: '', label: '', caption: '' }]
            }))}
            className="flex items-center gap-1 px-3 py-1.5 bg-white/[0.06] hover:bg-white/10 border border-white/10 rounded-xl text-white/60 text-xs transition-colors"
          >
            <Plus className="w-3 h-3" /> Add Slide
          </button>
        </div>
        <div className="space-y-3">
          {form.slides.map((slide, i) => (
            <div key={slide.id} className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-white/40 text-xs">Slide {i + 1}</span>
                <button
                  onClick={() => setForm(f => ({ ...f, slides: f.slides.filter((_, j) => j !== i) }))}
                  className="p-1 rounded hover:bg-red-500/10 text-white/30 hover:text-red-400 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
              {(['image', 'label', 'caption'] as const).map(field => (
                <input
                  key={field}
                  value={(slide as any)[field]}
                  onChange={e => setForm(f => ({
                    ...f,
                    slides: f.slides.map((s, j) => j === i ? { ...s, [field]: e.target.value } : s)
                  }))}
                  placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                  className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-1.5 text-white text-xs outline-none focus:border-[#d4af37]/40"
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={handleSave}
        disabled={saving}
        className="flex items-center gap-2 px-6 py-2.5 bg-[#d4af37] hover:bg-[#c9a832] text-black text-sm font-semibold rounded-xl transition-colors disabled:opacity-50"
      >
        {saving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
        {saving ? 'Saving…' : 'Save Hero Config'}
      </button>
    </div>
  );
};

// ─── Sidebar Nav Items ────────────────────────────────────────────────────────
const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
  { id: 'hair-services', label: 'Hair Services', icon: <Scissors className="w-4 h-4" /> },
  { id: 'wigs', label: 'Wigs & Hair', icon: <Sparkles className="w-4 h-4" /> },
  { id: 'jewelry', label: 'Jewelry & Watches', icon: <Gem className="w-4 h-4" /> },
  { id: 'clothing', label: 'Clothing', icon: <Shirt className="w-4 h-4" /> },
  { id: 'handbags', label: 'Handbags', icon: <ShoppingBag className="w-4 h-4" /> },
  { id: 'perfume', label: 'Fragrances', icon: <Star className="w-4 h-4" /> },
  { id: 'bodycream', label: 'Body Care', icon: <Package className="w-4 h-4" /> },
  { id: 'hero', label: 'Hero & Carousel', icon: <Sliders className="w-4 h-4" /> },
  { id: 'users', label: 'User Management', icon: <Users className="w-4 h-4" /> },
];

const SECTION_TITLES: Record<AdminSection, string> = {
  dashboard: 'Dashboard',
  'hair-services': 'Hair Services',
  wigs: 'Wigs & Hair',
  jewelry: 'Jewelry & Watches',
  clothing: 'Clothing',
  handbags: 'Handbags',
  perfume: 'Fragrances',
  bodycream: 'Body Care',
  portfolio: 'Portfolio & Media',
  hero: 'Hero & Carousel',
  users: 'User Management',
  settings: 'Settings',
};

// ─── Main AdminPage ───────────────────────────────────────────────────────────
export const AdminPage: React.FC = () => {
  const { user, isAdmin, navigateTo, logout, products, services, siteMeta, activeVisitorCount } = useShop();
  const [section, setSection] = useState<AdminSection>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#0b0b0e] flex items-center justify-center">
        <div className="text-center space-y-4">
          <AlertTriangle className="w-12 h-12 text-[#d4af37] mx-auto" />
          <h2 className="text-white text-xl font-semibold">Admin Access Required</h2>
          <p className="text-white/50 text-sm">You need admin privileges to view this page.</p>
          <button
            onClick={() => navigateTo('home')}
            className="px-6 py-2.5 bg-[#d4af37] text-black rounded-xl text-sm font-semibold"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const renderSection = () => {
    switch (section) {
      case 'dashboard': return <DashboardSection />;
      case 'hair-services': return <HairServicesSection />;
      case 'wigs': return <ProductsSection category="wigs" label="Wigs & Hair" />;
      case 'jewelry': return <ProductsSection category="jewelry" label="Jewelry & Watches" />;
      case 'clothing': return <ProductsSection category="clothing" label="Clothing" />;
      case 'handbags': return <ProductsSection category="handbags" label="Handbags" />;
      case 'perfume': return <ProductsSection category="perfume" label="Fragrances" />;
      case 'bodycream': return <ProductsSection category="bodycream" label="Body Care" />;
      case 'hero': return <HeroSection />;
      case 'users': return <UsersSection />;
      default: return <DashboardSection />;
    }
  };

  const getSectionMeta = () => {
    if (section === 'dashboard') return `${products.length} products · ${services.length} services · ${activeVisitorCount} live`;
    if (section === 'hair-services') return `${services.length} services in catalog`;
    if (['wigs','jewelry','clothing','handbags','perfume','bodycream'].includes(section))
      return `${products.filter(p => p.category === section as ProductCategory).length} items`;
    return '';
  };

  return (
    <div className="min-h-screen bg-[#0b0b0e] flex">
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/60 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`
        fixed md:static inset-y-0 left-0 z-50 w-60 flex-shrink-0
        bg-[#0d0d12] border-r border-white/[0.07] flex flex-col
        transition-transform duration-300 ease-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-5 py-5 border-b border-white/[0.07]">
          <div className="w-8 h-8 rounded-full border border-[#d4af37]/30 p-1 flex items-center justify-center bg-white/[0.04]">
            <img src="/stylux-logo.png" alt="" className="w-full h-full object-contain" />
          </div>
          <div>
            <p className="text-white text-xs font-bold tracking-widest uppercase">Stylux</p>
            <p className="text-[#d4af37] text-[9px] tracking-widest uppercase">Admin Panel</p>
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => { setSection(item.id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all text-left ${
                section === item.id
                  ? 'bg-[#d4af37]/15 text-[#d4af37] font-semibold'
                  : 'text-white/50 hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        {/* User + sign out */}
        <div className="border-t border-white/[0.07] p-4 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full overflow-hidden bg-[#d4af37]/20 shrink-0 flex items-center justify-center">
              {user?.avatar ? (
                <img src={user.avatar} alt="" className="w-full h-full object-cover" />
              ) : (
                <span className="text-[#d4af37] text-xs font-bold">{user?.name?.[0] ?? 'A'}</span>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs font-medium truncate">{user?.name ?? 'Admin'}</p>
              <p className="text-[#d4af37] text-[10px]">Super Admin</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => navigateTo('home')}
              className="flex-1 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.08] text-white/50 text-xs transition-colors"
            >
              ← Back to Site
            </button>
            <button
              onClick={logout}
              className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-red-500/10 text-white/50 hover:text-red-400 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <div className="flex items-center gap-4 px-5 py-4 border-b border-white/[0.07] bg-[#0b0b0e]/80 backdrop-blur-sm sticky top-0 z-30">
          <button
            onClick={() => setSidebarOpen(v => !v)}
            className="md:hidden p-2 rounded-lg hover:bg-white/[0.06] text-white/50 hover:text-white transition-colors"
          >
            <Menu className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-white font-semibold text-base">{SECTION_TITLES[section]}</h1>
            <p className="text-white/40 text-xs mt-0.5">{getSectionMeta()}</p>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <span className="hidden sm:flex items-center gap-1.5 text-white/30 text-xs">
              <Clock className="w-3 h-3" />
              Rev {siteMeta.revisionNumber}
            </span>
            <span className={`flex items-center gap-1.5 text-xs font-medium ${
              activeVisitorCount > 0 ? 'text-emerald-400' : 'text-white/30'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${activeVisitorCount > 0 ? 'bg-emerald-400 animate-pulse' : 'bg-white/20'}`} />
              {activeVisitorCount} online
            </span>
          </div>
        </div>

        {/* Page body */}
        <div className="flex-1 p-5 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={section}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {renderSection()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
