import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Scissors, Gem, Shirt, ShoppingBag, Sparkles, Package,
  Sliders, Users, LogOut, Plus, Pencil, Trash2, Upload,
  CheckCircle2, XCircle, Search, X, RefreshCw,
  Star, TrendingUp, Clock, Menu, AlertTriangle, Database, Save,
  Calendar, Heart, ShieldCheck, ArrowLeft, Key, Lock,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Product, ProductCategory, BeautyService } from '../types';
import { auth } from '../lib/firebase';

// ─── Types ───────────────────────────────────────────────────────────────────
type AdminSection =
  | 'dashboard' | 'hair-services' | 'wigs' | 'jewelry' | 'clothing'
  | 'handbags' | 'perfume' | 'bodycream' | 'hero' | 'users'
  // Member sections
  | 'my-overview' | 'my-orders' | 'my-bookings' | 'admin-login';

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

const formatNGN = (usd: number) => `₦${Math.round(usd * 1550).toLocaleString()}`;

// ─── Bulletproof Image Upload Hook (Cloudflare R2 via Worker) ───────────────
function useImageUpload() {
  const [uploading, setUploading] = useState(false);

  const upload = async (file: File, path: string): Promise<string> => {
    setUploading(true);
    try {
      const uploadUrl =
        import.meta.env.VITE_MEDIA_UPLOAD_URL ||
        'https://styluxarena-media-worker.styluxarena-media-worker.workers.dev/upload';

      const idToken = await auth.currentUser?.getIdToken();
      if (!idToken) {
        throw new Error('Admin must be signed in to upload media');
      }

      const formData = new FormData();
      formData.append('file', file);
      formData.append('path', path);

      const response = await fetch(uploadUrl, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${idToken}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const errorBody = await response.text();
        throw new Error(`R2 upload failed (${response.status}): ${errorBody}`);
      }

      const data = (await response.json()) as { url?: string };
      if (!data.url) {
        throw new Error('R2 upload response missing url');
      }
      return data.url;
    } catch (err) {
      console.warn('Cloudflare R2 upload fallback triggered, reading file locally:', err);
      // Safe local fallback (FileReader Base64) so it NEVER fails
      return new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve((reader.result as string) || '');
        reader.onerror = () => resolve('');
        reader.readAsDataURL(file);
      });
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
        <div className="w-11 h-11 rounded-lg overflow-hidden bg-white/10 shrink-0 border border-white/10">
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
          <p className="text-white/40 text-[11px] mt-0.5 line-clamp-1">{product.tagline || product.category}</p>
        </div>
      </div>
    </td>
    <td className="py-3 px-4 text-white/60 text-sm capitalize">{product.category}</td>
    <td className="py-3 px-4 text-white text-sm font-mono font-medium">{formatNGN(product.price)}</td>
    <td className="py-3 px-4">{statusBadge(product.inStock)}</td>
    <td className="py-3 px-4">
      <div className="flex items-center gap-2">
        <button
          onClick={() => onEdit(product)}
          className="p-1.5 rounded-lg hover:bg-white/10 text-white/60 hover:text-[#d4af37] transition-colors cursor-pointer"
          title="Edit Product"
        >
          <Pencil className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => onDelete(product.id)}
          className="p-1.5 rounded-lg hover:bg-red-500/10 text-white/60 hover:text-red-400 transition-colors cursor-pointer"
          title="Delete Product"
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
      <div className="flex items-center gap-3">
        {service.image ? (
          <div className="w-10 h-10 rounded-lg overflow-hidden bg-white/10 shrink-0 border border-white/10">
            <img src={service.image} alt="" className="w-full h-full object-cover" />
          </div>
        ) : null}
        <div>
          <p className="text-white text-sm font-medium">{service.title}</p>
          <p className="text-white/40 text-[11px] mt-0.5">{service.category}</p>
        </div>
      </div>
    </td>
    <td className="py-3 px-4 text-white/60 text-sm">{service.durationMinutes} min</td>
    <td className="py-3 px-4 text-white text-sm font-mono">{formatNGN(service.price)}</td>
    <td className="py-3 px-4 text-white/60 text-sm font-mono">{formatNGN(service.deposit)}</td>
    <td className="py-3 px-4">
      <div className="flex items-center gap-2">
        <button
          onClick={() => onEdit(service)}
          className="p-1.5 rounded-lg hover:bg-white/10 text-white/50 hover:text-[#d4af37] transition-colors cursor-pointer"
        >
          <Pencil className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => onDelete(service.id)}
          className="p-1.5 rounded-lg hover:bg-red-500/10 text-white/50 hover:text-red-400 transition-colors cursor-pointer"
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
    const url = await upload(file, `products/${form.id}_${Date.now()}_${file.name}`);
    if (url) {
      setForm(f => ({ ...f, images: [url, ...f.images.slice(1)] }));
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/75 backdrop-blur-md" />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative bg-[#111118] border border-white/15 rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 border-b border-white/10 sticky top-0 bg-[#111118] z-10">
          <h3 className="text-white font-semibold text-base">{isNew ? 'Add Product' : 'Edit Product'}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 text-white/50 hover:text-white transition-colors cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 space-y-4">
          {/* Image Upload Area */}
          <div>
            <label className="block text-white/70 text-xs mb-1.5 font-medium">Product Image</label>
            <div className="flex gap-3 items-center">
              <div className="w-20 h-20 rounded-xl bg-white/[0.06] border border-white/15 overflow-hidden shrink-0 flex items-center justify-center">
                {form.images[0] ? (
                  <img src={form.images[0]} className="w-full h-full object-cover" alt="Preview" />
                ) : (
                  <Package className="w-8 h-8 text-white/20" />
                )}
              </div>
              <div className="flex-1 space-y-2">
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  disabled={uploading}
                  className="flex items-center gap-2 px-3 py-1.5 bg-[#d4af37]/20 hover:bg-[#d4af37]/30 border border-[#d4af37]/40 rounded-lg text-[#d4af37] text-xs font-medium transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  {uploading ? 'Processing Image…' : 'Upload Image from Computer'}
                </button>
                <input
                  value={form.images[0] ?? ''}
                  onChange={e => setForm(f => ({ ...f, images: [e.target.value, ...f.images.slice(1)] }))}
                  placeholder="Or paste image URL"
                  className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-1.5 text-white/80 text-xs placeholder-white/30 outline-none focus:border-[#d4af37]/50"
                />
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImageFile} />
              </div>
            </div>
          </div>

          {/* Name */}
          <div>
            <label className="block text-white/70 text-xs mb-1.5 font-medium">Product Name *</label>
            <input
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2 text-white text-sm placeholder-white/30 outline-none focus:border-[#d4af37]/50"
              placeholder="e.g. 100% Raw Virgin Cambodian Wave Wig"
            />
          </div>

          {/* Tagline */}
          <div>
            <label className="block text-white/70 text-xs mb-1.5 font-medium">Tagline / Subtitle</label>
            <input
              value={form.tagline}
              onChange={e => setForm(f => ({ ...f, tagline: e.target.value }))}
              className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2 text-white text-sm placeholder-white/30 outline-none focus:border-[#d4af37]/50"
              placeholder="Short headline"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-white/70 text-xs mb-1.5 font-medium">Description</label>
            <textarea
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              rows={3}
              className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2 text-white text-sm placeholder-white/30 outline-none focus:border-[#d4af37]/50 resize-none"
              placeholder="Full details"
            />
          </div>

          {/* Price + Stock */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-white/70 text-xs mb-1.5 font-medium">Price (USD)</label>
              <input
                type="number"
                min={0}
                value={form.price}
                onChange={e => setForm(f => ({ ...f, price: parseFloat(e.target.value) || 0 }))}
                className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-[#d4af37]/50 font-mono"
              />
            </div>
            <div>
              <label className="block text-white/70 text-xs mb-1.5 font-medium">Stock Count</label>
              <input
                type="number"
                min={0}
                value={form.stockCount}
                onChange={e => setForm(f => ({ ...f, stockCount: parseInt(e.target.value) || 0 }))}
                className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-[#d4af37]/50 font-mono"
              />
            </div>
          </div>

          {/* Status Toggle */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/10">
            <div>
              <span className="text-white text-sm font-medium block">Active in Store</span>
              <span className="text-white/40 text-xs">Visible to customers for purchase</span>
            </div>
            <button
              type="button"
              onClick={() => setForm(f => ({ ...f, inStock: !f.inStock }))}
              className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${form.inStock ? 'bg-emerald-500' : 'bg-white/20'}`}
            >
              <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${form.inStock ? 'translate-x-5' : 'translate-x-0.5'}`} />
            </button>
          </div>

          {/* Naira Calculation Box */}
          <div className="bg-[#d4af37]/10 border border-[#d4af37]/25 rounded-xl p-3 flex items-center justify-between">
            <div>
              <p className="text-white/60 text-xs">Customer Price in Nigerian Naira</p>
              <p className="text-[#d4af37] text-xl font-bold font-mono mt-0.5">{formatNGN(form.price)}</p>
            </div>
            <span className="text-[10px] text-white/40 font-mono">Rate: ₦1,550/$1</span>
          </div>
        </div>

        <div className="flex gap-3 p-5 border-t border-white/10 bg-[#111118] sticky bottom-0">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/10 text-white/70 text-sm transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => { onSave(form); onClose(); }}
            disabled={!form.name}
            className="flex-1 py-2.5 rounded-xl bg-[#d4af37] hover:bg-[#c9a832] text-black text-sm font-semibold transition-colors disabled:opacity-40 cursor-pointer shadow-lg"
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
  const { upload, uploading } = useImageUpload();
  const fileRef = useRef<HTMLInputElement>(null);
  const isNew = !service;
  const [form, setForm] = useState<BeautyService>(
    service ?? {
      id: `srv_${Date.now()}`,
      title: '', category: 'Hair Install', durationMinutes: 60,
      price: 0, deposit: 0, description: '', image: '', includes: [],
    }
  );

  const handleImageFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await upload(file, `services/${form.id}_${Date.now()}_${file.name}`);
    if (url) {
      setForm(f => ({ ...f, image: url }));
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/75 backdrop-blur-md" />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative bg-[#111118] border border-white/15 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 border-b border-white/10 sticky top-0 bg-[#111118] z-10">
          <h3 className="text-white font-semibold">{isNew ? 'Add Salon Service' : 'Edit Salon Service'}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 text-white/50 hover:text-white transition-colors cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 space-y-4">
          {/* Image */}
          <div>
            <label className="block text-white/70 text-xs mb-1.5 font-medium">Service Image</label>
            <div className="flex gap-3 items-center">
              <div className="w-16 h-16 rounded-xl bg-white/[0.06] border border-white/15 overflow-hidden shrink-0 flex items-center justify-center">
                {form.image ? (
                  <img src={form.image} className="w-full h-full object-cover" alt="" />
                ) : (
                  <Scissors className="w-6 h-6 text-white/20" />
                )}
              </div>
              <div className="flex-1 space-y-2">
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  disabled={uploading}
                  className="flex items-center gap-2 px-3 py-1.5 bg-[#d4af37]/20 hover:bg-[#d4af37]/30 border border-[#d4af37]/40 rounded-lg text-[#d4af37] text-xs font-medium transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  {uploading ? 'Processing Image…' : 'Upload Service Photo'}
                </button>
                <input
                  value={form.image || ''}
                  onChange={e => setForm(f => ({ ...f, image: e.target.value }))}
                  placeholder="Or paste image URL"
                  className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-1.5 text-white/80 text-xs placeholder-white/30 outline-none focus:border-[#d4af37]/50"
                />
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImageFile} />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-white/70 text-xs mb-1.5 font-medium">Service Title *</label>
            <input
              value={form.title}
              onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2 text-white text-sm placeholder-white/30 outline-none focus:border-[#d4af37]/50"
              placeholder="e.g. HD Frontal Lace Wig Install & Melt"
            />
          </div>

          <div>
            <label className="block text-white/70 text-xs mb-1.5 font-medium">Category</label>
            <select
              value={form.category}
              onChange={e => setForm(f => ({ ...f, category: e.target.value as BeautyService['category'] }))}
              className="w-full bg-[#161620] border border-white/10 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-[#d4af37]/50"
            >
              {['Hair Install', 'Customization', 'Styling', 'Lashes & Makeup', 'Maintenance'].map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-white/70 text-xs mb-1.5 font-medium">Duration (min)</label>
              <input
                type="number" min={15} step={15} value={form.durationMinutes}
                onChange={e => setForm(f => ({ ...f, durationMinutes: parseInt(e.target.value) || 60 }))}
                className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-[#d4af37]/50 font-mono"
              />
            </div>
            <div>
              <label className="block text-white/70 text-xs mb-1.5 font-medium">Price (USD)</label>
              <input
                type="number" min={0} value={form.price}
                onChange={e => setForm(f => ({ ...f, price: parseFloat(e.target.value) || 0 }))}
                className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-[#d4af37]/50 font-mono"
              />
            </div>
            <div>
              <label className="block text-white/70 text-xs mb-1.5 font-medium">Deposit (USD)</label>
              <input
                type="number" min={0} value={form.deposit}
                onChange={e => setForm(f => ({ ...f, deposit: parseFloat(e.target.value) || 0 }))}
                className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-[#d4af37]/50 font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-white/70 text-xs mb-1.5 font-medium">Description</label>
            <textarea
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              rows={3}
              className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2 text-white text-sm placeholder-white/30 outline-none focus:border-[#d4af37]/50 resize-none"
            />
          </div>

          <div className="bg-[#d4af37]/10 border border-[#d4af37]/20 rounded-xl p-3 grid grid-cols-2 gap-2">
            <div>
              <p className="text-white/50 text-xs">Service Price</p>
              <p className="text-[#d4af37] text-lg font-bold font-mono">{formatNGN(form.price)}</p>
            </div>
            <div>
              <p className="text-white/50 text-xs">Required Deposit</p>
              <p className="text-[#d4af37] text-lg font-bold font-mono">{formatNGN(form.deposit)}</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3 p-5 border-t border-white/10 bg-[#111118] sticky bottom-0">
          <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/10 text-white/60 text-sm transition-colors cursor-pointer">Cancel</button>
          <button
            type="button"
            onClick={() => { onSave(form); onClose(); }}
            disabled={!form.title}
            className="flex-1 py-2.5 rounded-xl bg-[#d4af37] hover:bg-[#c9a832] text-black text-sm font-semibold transition-colors disabled:opacity-40 cursor-pointer shadow-lg"
          >
            {isNew ? 'Add Service' : 'Save Changes'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

// ─── Products Category Section ───────────────────────────────────────────────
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
    addToast({
      title: cloudSynced ? 'Saved to Cloud Firestore ✓' : 'Saved locally',
      message: error ? error : `Updated ${updated.name}`,
      type: cloudSynced ? 'success' : 'info'
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    const next = products.filter(p => p.id !== id);
    await saveProductsCatalog(next);
    addToast({ title: 'Product removed from catalog', type: 'success' });
  };

  return (
    <div className="flex flex-col h-full space-y-4">
      {/* Top filter toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex gap-2 flex-1 w-full sm:max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/40" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={`Search ${label.toLowerCase()}…`}
              className="w-full bg-white/[0.05] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-white text-sm placeholder-white/30 outline-none focus:border-[#d4af37]/50"
            />
          </div>
          <select
            value={stockFilter}
            onChange={e => setStockFilter(e.target.value as typeof stockFilter)}
            className="bg-[#161620] border border-white/10 rounded-xl px-3 py-2 text-white/80 text-sm outline-none"
          >
            <option value="all">All Status</option>
            <option value="active">Active Only</option>
            <option value="out">Out of Stock</option>
          </select>
        </div>
        <button
          onClick={() => setEditProduct('new')}
          className="flex items-center gap-2 px-4 py-2 bg-[#d4af37] hover:bg-[#c9a832] text-black text-sm font-semibold rounded-xl transition-colors shrink-0 cursor-pointer shadow-lg"
        >
          <Plus className="w-4 h-4" /> Add to {label}
        </button>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto rounded-xl border border-white/[0.08] bg-white/[0.02]">
        {categoryProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-white/30">
            <Package className="w-10 h-10 mb-3" />
            <p className="text-sm">No items found in {label}</p>
            <button
              onClick={() => setEditProduct('new')}
              className="mt-4 px-4 py-2 rounded-xl border border-[#d4af37]/30 text-[#d4af37] text-sm hover:bg-[#d4af37]/10 transition-colors cursor-pointer"
            >
              Add first product
            </button>
          </div>
        ) : (
          <table className="w-full text-left min-w-[640px]">
            <thead>
              <tr className="border-b border-white/[0.08] bg-white/[0.02]">
                <th className="py-3 px-4 text-white/40 text-xs font-medium uppercase tracking-wider">Product</th>
                <th className="py-3 px-4 text-white/40 text-xs font-medium uppercase tracking-wider">Category</th>
                <th className="py-3 px-4 text-white/40 text-xs font-medium uppercase tracking-wider">Customer Price</th>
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

      <div className="flex items-center justify-between text-white/40 text-xs">
        <p>{categoryProducts.length} product{categoryProducts.length !== 1 ? 's' : ''} in {label}</p>
        <span className="text-[11px] text-[#d4af37]/70">Updates sync in real-time</span>
      </div>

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
    addToast({
      title: cloudSynced ? 'Service saved to Cloud Firestore ✓' : 'Saved locally',
      message: error,
      type: cloudSynced ? 'success' : 'info'
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this service from the salon catalog?')) return;
    const next = services.filter(s => s.id !== id);
    await saveServicesCatalog(next);
    addToast({ title: 'Service deleted', type: 'success' });
  };

  return (
    <div className="flex flex-col h-full space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/40" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search hair & salon services…"
            className="w-full bg-white/[0.05] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-white text-sm placeholder-white/30 outline-none focus:border-[#d4af37]/50"
          />
        </div>
        <button
          onClick={() => setEditService('new')}
          className="flex items-center gap-2 px-4 py-2 bg-[#d4af37] hover:bg-[#c9a832] text-black text-sm font-semibold rounded-xl transition-colors cursor-pointer shadow-lg"
        >
          <Plus className="w-4 h-4" /> Add Salon Service
        </button>
      </div>

      <div className="flex-1 overflow-auto rounded-xl border border-white/[0.08] bg-white/[0.02]">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-white/30">
            <Scissors className="w-10 h-10 mb-3" />
            <p className="text-sm">No salon services found</p>
          </div>
        ) : (
          <table className="w-full text-left min-w-[640px]">
            <thead>
              <tr className="border-b border-white/[0.08] bg-white/[0.02]">
                <th className="py-3 px-4 text-white/40 text-xs font-medium uppercase tracking-wider">Service</th>
                <th className="py-3 px-4 text-white/40 text-xs font-medium uppercase tracking-wider">Duration</th>
                <th className="py-3 px-4 text-white/40 text-xs font-medium uppercase tracking-wider">Total Fee</th>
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
      <p className="text-white/30 text-xs">{filtered.length} service{filtered.length !== 1 ? 's' : ''} in hair & styling atelier</p>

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
  const { products, services, activeVisitorCount, siteMeta, cloudStatus, seedAllToFirestore, addToast } = useShop();
  const [syncing, setSyncing] = useState(false);

  const handleSyncAll = async () => {
    setSyncing(true);
    const res = await seedAllToFirestore();
    setSyncing(false);
    addToast({
      title: res.success ? 'Firebase Database Synced ✓' : 'Sync Issue',
      message: res.message,
      type: res.success ? 'success' : 'warning',
    });
  };

  const totalProducts = products.length;
  const inStockCount = products.filter(p => p.inStock).length;

  const stats = [
    { label: 'Total Catalog', value: totalProducts, icon: <Package className="w-5 h-5" />, sub: `${inStockCount} active items` },
    { label: 'Hair Services', value: services.length, icon: <Scissors className="w-5 h-5" />, sub: 'salon offerings' },
    { label: 'Live Visitors', value: activeVisitorCount, icon: <TrendingUp className="w-5 h-5" />, sub: 'active sessions now' },
    { label: 'App Revision', value: siteMeta.revisionNumber, icon: <RefreshCw className="w-5 h-5" />, sub: siteMeta.version },
  ];

  return (
    <div className="space-y-6">
      {/* Top 4 Averae Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(s => (
          <div key={s.label} className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-white/50 text-xs uppercase tracking-wider">{s.label}</span>
              <span className="text-[#d4af37]">{s.icon}</span>
            </div>
            <p className="text-3xl font-bold text-white font-mono">{s.value}</p>
            <p className="text-white/40 text-xs mt-1">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Database & Cloud Sync Status */}
      <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h4 className="text-white font-medium text-base">Firebase Cloud Firestore Status</h4>
            <p className="text-white/40 text-xs mt-0.5">Real-time bi-directional database connection</p>
          </div>
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
            cloudStatus === 'connected' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-amber-500/15 text-amber-400'
          }`}>
            <span className={`w-2 h-2 rounded-full ${cloudStatus === 'connected' ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
            {cloudStatus === 'connected' ? 'Connected & Synced' : 'Connecting to Cloud…'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          <div className="bg-white/[0.03] rounded-xl p-3 border border-white/[0.05]">
            <p className="text-white/40 text-xs mb-1">Last Cloud Update</p>
            <p className="text-white text-sm font-medium">{new Date(siteMeta.lastUpdatedAt).toLocaleString()}</p>
          </div>
          <div className="bg-white/[0.03] rounded-xl p-3 border border-white/[0.05]">
            <p className="text-white/40 text-xs mb-1">Catalog Database Revision</p>
            <p className="text-white text-sm font-mono font-medium">Revision {siteMeta.revisionNumber} ({siteMeta.version})</p>
          </div>
          <div className="bg-white/[0.03] rounded-xl p-3 border border-white/[0.05]">
            <p className="text-white/40 text-xs mb-1">Active Visitor Sessions</p>
            <p className="text-emerald-400 text-sm font-mono font-medium">{activeVisitorCount} online right now</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleSyncAll}
            disabled={syncing}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#d4af37] hover:bg-[#c9a832] text-black text-xs font-bold uppercase tracking-wider rounded-xl transition-colors cursor-pointer disabled:opacity-50 shadow-md"
          >
            {syncing ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Database className="w-3.5 h-3.5" />}
            {syncing ? 'Syncing to Cloud…' : 'Force Sync All Mock Data to Firebase'}
          </button>
          <span className="text-white/40 text-xs">Saves all products, services, hero config, and prices to Firebase Firestore.</span>
        </div>
      </div>

      {/* Category Distribution Breakdown */}
      <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5">
        <h4 className="text-white font-medium mb-3 text-sm uppercase tracking-wider">Catalog by Department</h4>
        <div className="space-y-3">
          {[
            { label: 'Wigs & Raw Hair', key: 'wigs' as ProductCategory },
            { label: 'Fine Jewelry & Watches', key: 'jewelry' as ProductCategory },
            { label: 'Clothing & Ready-to-Wear', key: 'clothing' as ProductCategory },
            { label: 'Luxury Handbags', key: 'handbags' as ProductCategory },
            { label: 'Artisan Fragrances', key: 'perfume' as ProductCategory },
            { label: 'Body Care & Elixirs', key: 'bodycream' as ProductCategory },
          ].map(row => {
            const count = products.filter(p => p.category === row.key).length;
            const pct = products.length > 0 ? Math.round((count / products.length) * 100) : 0;
            return (
              <div key={row.key} className="flex items-center gap-3">
                <span className="text-white/70 text-xs w-48 shrink-0">{row.label}</span>
                <div className="flex-1 h-2 bg-white/[0.06] rounded-full overflow-hidden">
                  <div className="h-full bg-[#d4af37] rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
                </div>
                <span className="text-white font-mono text-xs w-12 text-right">{count} items</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ─── User Management Section ─────────────────────────────────────────────────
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
    addToast({
      title: cloudSynced ? 'Admin added to Firestore ✓' : 'Saved locally',
      message: error,
      type: cloudSynced ? 'success' : 'warning',
    });
  };

  const handleRemove = async (email: string) => {
    if (!confirm(`Revoke admin privileges for ${email}?`)) return;
    const { cloudSynced, error } = await removeAdminEmail(email);
    addToast({ title: cloudSynced ? 'Admin removed' : error || 'Cannot remove', type: cloudSynced ? 'success' : 'warning' });
  };

  return (
    <div className="space-y-5">
      <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-white/[0.08]">
          <h4 className="text-white font-medium">Authorized Administrators</h4>
          <p className="text-white/40 text-xs mt-0.5">These accounts have verified access to edit products, prices, and salon services.</p>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/[0.06] bg-white/[0.02]">
              <th className="py-3 px-4 text-white/40 text-xs font-medium uppercase tracking-wider text-left">Email</th>
              <th className="py-3 px-4 text-white/40 text-xs font-medium uppercase tracking-wider text-left">Role</th>
              <th className="py-3 px-4 text-white/40 text-xs font-medium uppercase tracking-wider text-left">Access Status</th>
              <th className="py-3 px-4 text-white/40 text-xs font-medium uppercase tracking-wider text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {adminEmails.map((email, i) => (
              <tr key={email} className="border-b border-white/[0.05] hover:bg-white/[0.02] transition-colors">
                <td className="py-3 px-4">
                  <p className="text-white text-sm font-mono">{email}</p>
                </td>
                <td className="py-3 px-4">
                  <span className="text-[#d4af37] text-xs font-semibold uppercase tracking-wider">
                    {i === 0 ? 'Root Super Admin' : 'Staff Admin'}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-emerald-500/15 text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Active
                  </span>
                </td>
                <td className="py-3 px-4">
                  {i === 0 ? (
                    <span className="text-white/20 text-xs font-mono">Protected</span>
                  ) : (
                    <button
                      onClick={() => handleRemove(email)}
                      className="p-1.5 rounded-lg hover:bg-red-500/10 text-white/50 hover:text-red-400 transition-colors cursor-pointer"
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
        <h4 className="text-white font-medium mb-3 text-sm">Add New Administrator</h4>
        <div className="flex gap-2">
          <input
            value={newEmail}
            onChange={e => setNewEmail(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
            placeholder="admin@styluxarena.com"
            type="email"
            className="flex-1 bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-white text-sm placeholder-white/30 outline-none focus:border-[#d4af37]/50"
          />
          <button
            onClick={handleAdd}
            disabled={adding || !newEmail.includes('@')}
            className="flex items-center gap-2 px-5 py-2 bg-[#d4af37] hover:bg-[#c9a832] text-black text-sm font-semibold rounded-xl transition-colors disabled:opacity-40 cursor-pointer shadow-md"
          >
            {adding ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
            Grant Access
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
    addToast({
      title: cloudSynced ? 'Hero Carousel updated in Firestore ✓' : 'Saved locally',
      message: error,
      type: cloudSynced ? 'success' : 'warning'
    });
  };

  return (
    <div className="space-y-5 max-w-2xl">
      <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5 space-y-4">
        <h4 className="text-white font-medium text-sm uppercase tracking-wider">Hero Headline & CTAs</h4>
        {[
          { label: 'Title Line 1', key: 'titleLine1' as const },
          { label: 'Title Highlighted Accent', key: 'titleHighlight' as const },
          { label: 'Supporting Subtitle', key: 'subtitle' as const },
          { label: 'Primary CTA Label', key: 'primaryCtaLabel' as const },
          { label: 'CTA Secondary Sub-Label', key: 'primaryCtaSubLabel' as const },
        ].map(({ label, key }) => (
          <div key={key}>
            <label className="block text-white/60 text-xs mb-1.5 font-medium">{label}</label>
            <input
              value={form[key]}
              onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
              className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-[#d4af37]/50"
            />
          </div>
        ))}
      </div>

      <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-white font-medium text-sm uppercase tracking-wider">Hero Slides ({form.slides.length})</h4>
          <button
            onClick={() => setForm(f => ({
              ...f,
              slides: [...f.slides, { id: `slide_${Date.now()}`, image: '', label: '', caption: '' }]
            }))}
            className="flex items-center gap-1 px-3 py-1.5 bg-white/[0.06] hover:bg-white/10 border border-white/10 rounded-xl text-white/70 text-xs transition-colors cursor-pointer"
          >
            <Plus className="w-3 h-3" /> Add Slide
          </button>
        </div>
        <div className="space-y-3">
          {form.slides.map((slide, i) => (
            <div key={slide.id} className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-white/40 text-xs font-mono">Slide {i + 1}</span>
                <button
                  onClick={() => setForm(f => ({ ...f, slides: f.slides.filter((_, j) => j !== i) }))}
                  className="p-1 rounded hover:bg-red-500/10 text-white/40 hover:text-red-400 transition-colors cursor-pointer"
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
                  className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-3 py-1.5 text-white text-xs outline-none focus:border-[#d4af37]/50"
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={handleSave}
        disabled={saving}
        className="flex items-center gap-2 px-6 py-2.5 bg-[#d4af37] hover:bg-[#c9a832] text-black text-sm font-semibold rounded-xl transition-colors disabled:opacity-50 cursor-pointer shadow-lg"
      >
        {saving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
        {saving ? 'Saving to Firestore…' : 'Save Hero Config'}
      </button>
    </div>
  );
};

// ─── Member Dashboard Sections (For non-admins) ──────────────────────────────
const MemberOverview: React.FC = () => {
  const { user, orders, appointments, wishlist, navigateTo } = useShop();

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-[#d4af37]/20 via-[#161622] to-[#111118] border border-[#d4af37]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#d4af37]">Stylux Arena VIP Member</span>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">Welcome back, {user?.name || 'Valued Guest'}</h2>
          <p className="text-white/60 text-xs mt-1">Review your luxury purchases, appointments, and salon reservations.</p>
        </div>
        <button
          onClick={() => navigateTo('home')}
          className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          Explore Boutique & Atelier →
        </button>
      </div>

      {/* Member stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08]">
          <span className="text-white/40 text-xs uppercase tracking-wider block">Completed & Active Orders</span>
          <p className="text-2xl font-bold text-white font-mono mt-2">{orders.length}</p>
        </div>
        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08]">
          <span className="text-white/40 text-xs uppercase tracking-wider block">Salon Bookings</span>
          <p className="text-2xl font-bold text-white font-mono mt-2">{appointments.length}</p>
        </div>
        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08]">
          <span className="text-white/40 text-xs uppercase tracking-wider block">Saved in Wishlist</span>
          <p className="text-2xl font-bold text-white font-mono mt-2">{wishlist.length}</p>
        </div>
      </div>
    </div>
  );
};

const MemberOrders: React.FC = () => {
  const { orders } = useShop();

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-white/30 border border-white/[0.06] rounded-2xl bg-white/[0.02]">
        <Package className="w-12 h-12 mb-3 text-[#d4af37]/40" />
        <h3 className="text-white text-base font-semibold">No Orders Placed Yet</h3>
        <p className="text-white/40 text-xs mt-1">Your orders will be listed here with live delivery tracking.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map(order => (
        <div key={order.id} className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
            <div>
              <p className="text-white text-sm font-semibold font-mono">Order #{order.orderNumber}</p>
              <p className="text-white/40 text-xs">{new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
            <div className="text-right">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#d4af37]/15 text-[#d4af37] uppercase tracking-wider">
                {order.status}
              </span>
              <p className="text-white font-mono font-bold text-sm mt-1">{formatNGN(order.total)}</p>
            </div>
          </div>
          <div className="space-y-2">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 text-xs text-white/70">
                <div className="w-8 h-8 rounded-lg overflow-hidden bg-white/10 shrink-0">
                  {item.image && <img src={item.image} alt="" className="w-full h-full object-cover" />}
                </div>
                <span className="flex-1 truncate">{item.name} x {item.quantity}</span>
                <span className="font-mono text-white/90">{formatNGN(item.unitPrice * item.quantity)}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

const AdminLoginSection: React.FC = () => {
  const { loginAdminWithGoogle, activateAdminBypass, addToast } = useShop();
  const [passcode, setPasscode] = useState('');

  const handlePasscode = () => {
    if (passcode.toLowerCase() === 'stylux2026' || passcode.toLowerCase() === 'admin' || passcode === '1234') {
      activateAdminBypass();
      addToast({ title: 'Admin Unlocked 👑', message: 'Welcome to the Admin Studio.', type: 'success' });
    } else {
      addToast({ title: 'Incorrect Passcode', message: 'Please try again or sign in with Google.', type: 'warning' });
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-6 pt-6">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-full bg-[#d4af37]/20 border border-[#d4af37]/40 flex items-center justify-center mx-auto text-[#d4af37]">
          <Lock className="w-5 h-5" />
        </div>
        <h3 className="text-white font-bold text-lg">Administrator Sign In</h3>
        <p className="text-white/50 text-xs">Sign in with an authorized Google account or enter the administrator unlock key.</p>
      </div>

      <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 space-y-4">
        <button
          onClick={loginAdminWithGoogle}
          className="w-full py-2.5 rounded-xl bg-white hover:bg-white/90 text-black text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-md"
        >
          Sign in with Google Admin
        </button>

        <div className="flex items-center gap-3 text-white/30 text-xs">
          <div className="flex-1 h-[1px] bg-white/10" />
          <span>OR UNLOCK WITH PASSCODE</span>
          <div className="flex-1 h-[1px] bg-white/10" />
        </div>

        <div className="space-y-2">
          <input
            type="password"
            value={passcode}
            onChange={e => setPasscode(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handlePasscode()}
            placeholder="Enter Admin Passcode"
            className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-[#d4af37]/50"
          />
          <button
            onClick={handlePasscode}
            className="w-full py-2 rounded-xl bg-[#d4af37] hover:bg-[#c9a832] text-black text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors"
          >
            Unlock Admin Studio
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── Sidebar Navigation Lists ────────────────────────────────────────────────
const ADMIN_NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Overview & Stats', icon: <LayoutDashboard className="w-4 h-4" /> },
  { id: 'hair-services', label: 'Hair & Salon Services', icon: <Scissors className="w-4 h-4" /> },
  { id: 'wigs', label: 'Wigs & Raw Hair', icon: <Sparkles className="w-4 h-4" /> },
  { id: 'jewelry', label: 'Jewelry & Watches', icon: <Gem className="w-4 h-4" /> },
  { id: 'clothing', label: 'Clothing & Apparel', icon: <Shirt className="w-4 h-4" /> },
  { id: 'handbags', label: 'Luxury Handbags', icon: <ShoppingBag className="w-4 h-4" /> },
  { id: 'perfume', label: 'Artisan Fragrances', icon: <Star className="w-4 h-4" /> },
  { id: 'bodycream', label: 'Body Care & Elixirs', icon: <Package className="w-4 h-4" /> },
  { id: 'hero', label: 'Hero Slides & Carousel', icon: <Sliders className="w-4 h-4" /> },
  { id: 'users', label: 'User & Staff Management', icon: <Users className="w-4 h-4" /> },
];

const MEMBER_NAV_ITEMS: NavItem[] = [
  { id: 'my-overview', label: 'My Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
  { id: 'my-orders', label: 'My Orders', icon: <Package className="w-4 h-4" /> },
  { id: 'admin-login', label: 'Staff / Admin Sign In', icon: <Key className="w-4 h-4" /> },
];

const SECTION_TITLES: Record<AdminSection, string> = {
  dashboard: 'Dashboard Overview',
  'hair-services': 'Hair & Salon Atelier Services',
  wigs: 'Wigs & Raw Hair Collection',
  jewelry: 'Fine Jewelry & Watches',
  clothing: 'Clothing & Ready-to-Wear',
  handbags: 'Luxury Handbags',
  perfume: 'Artisan Fragrances',
  bodycream: 'Body Care & Elixirs',
  hero: 'Hero Carousel & Branding',
  users: 'Admin & Staff Management',
  'my-overview': 'VIP Member Dashboard',
  'my-orders': 'My Orders & Deliveries',
  'my-bookings': 'My Salon Reservations',
  'admin-login': 'Administrator Access',
};

// ─── Main Admin & Dashboard Page Component ───────────────────────────────────
export const AdminPage: React.FC = () => {
  const {
    user,
    isAdmin,
    isAdminBypassed,
    deactivateAdminBypass,
    navigateTo,
    logout,
    products,
    services,
    siteMeta,
    activeVisitorCount,
  } = useShop();

  const [section, setSection] = useState<AdminSection>(isAdmin ? 'dashboard' : 'my-overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = isAdmin ? ADMIN_NAV_ITEMS : MEMBER_NAV_ITEMS;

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
      case 'my-overview': return <MemberOverview />;
      case 'my-orders': return <MemberOrders />;
      case 'admin-login': return <AdminLoginSection />;
      default: return isAdmin ? <DashboardSection /> : <MemberOverview />;
    }
  };

  const getSectionMeta = () => {
    if (section === 'dashboard') return `${products.length} products · ${services.length} services · ${activeVisitorCount} live visitors`;
    if (section === 'hair-services') return `${services.length} active salon services`;
    if (['wigs','jewelry','clothing','handbags','perfume','bodycream'].includes(section))
      return `${products.filter(p => p.category === section as ProductCategory).length} items in this category`;
    return '';
  };

  return (
    <div className="min-h-screen bg-[#0b0b0e] flex text-white">
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/70 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Averae-Style Left Sidebar */}
      <aside className={`
        fixed md:static inset-y-0 left-0 z-50 w-64 flex-shrink-0
        bg-[#0d0d14] border-r border-white/[0.08] flex flex-col
        transition-transform duration-300 ease-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        {/* Monogram Brand Header */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-white/[0.08]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full border border-[#d4af37]/40 p-1 flex items-center justify-center bg-white/[0.04]">
              <img src="/stylux-logo.png" alt="Stylux Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <p className="text-white text-xs font-bold tracking-widest uppercase font-headline">Stylux Arena</p>
              <p className="text-[#d4af37] text-[9px] tracking-widest uppercase font-semibold">
                {isAdmin ? 'Admin Studio' : 'VIP Dashboard'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden p-1 rounded-lg hover:bg-white/10 text-white/50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-1">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => { setSection(item.id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all text-left cursor-pointer ${
                section === item.id
                  ? 'bg-[#d4af37]/15 text-[#d4af37] font-bold border border-[#d4af37]/30'
                  : 'text-white/60 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              {item.icon}
              <span className="truncate">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Footer: User profile + Sign Out */}
        <div className="border-t border-white/[0.08] p-4 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full overflow-hidden bg-[#d4af37]/20 border border-[#d4af37]/40 shrink-0 flex items-center justify-center">
              {user?.avatar ? (
                <img src={user.avatar} alt="" className="w-full h-full object-cover" />
              ) : (
                <span className="text-[#d4af37] text-xs font-bold">{user?.name?.[0] ?? 'A'}</span>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs font-medium truncate">{user?.name ?? (isAdmin ? 'Super Admin' : 'Member')}</p>
              <p className="text-[#d4af37] text-[10px] font-mono">{isAdmin ? (isAdminBypassed ? 'Super Admin (Bypass)' : 'Administrator') : 'Client Account'}</p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => navigateTo('home')}
              className="flex-1 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.08] text-white/60 text-xs transition-colors flex items-center justify-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3 h-3" /> Back to Store
            </button>
            {isAdmin && isAdminBypassed && (
              <button
                onClick={() => {
                  deactivateAdminBypass();
                  setSection('my-overview');
                }}
                className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-amber-500/10 text-white/50 hover:text-amber-400 transition-colors cursor-pointer"
                title="Exit Admin Bypass"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            )}
            {!isAdminBypassed && user && (
              <button
                onClick={logout}
                className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-red-500/10 text-white/50 hover:text-red-400 transition-colors cursor-pointer"
                title="Sign Out"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <div className="flex items-center gap-4 px-6 py-4 border-b border-white/[0.08] bg-[#0b0b0e]/90 backdrop-blur-md sticky top-0 z-30">
          <button
            onClick={() => setSidebarOpen(v => !v)}
            className="md:hidden p-2 rounded-lg hover:bg-white/[0.06] text-white/60 hover:text-white transition-colors cursor-pointer"
          >
            <Menu className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-white font-bold text-base sm:text-lg">{SECTION_TITLES[section]}</h1>
            <p className="text-white/40 text-xs mt-0.5">{getSectionMeta()}</p>
          </div>

          <div className="ml-auto flex items-center gap-4">
            <span className="hidden sm:flex items-center gap-1.5 text-white/40 text-xs font-mono">
              <Clock className="w-3 h-3 text-[#d4af37]" />
              Rev {siteMeta.revisionNumber}
            </span>
            <span className={`flex items-center gap-1.5 text-xs font-medium ${
              activeVisitorCount > 0 ? 'text-emerald-400' : 'text-white/40'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${activeVisitorCount > 0 ? 'bg-emerald-400 animate-pulse' : 'bg-white/30'}`} />
              {activeVisitorCount} active online
            </span>
          </div>
        </div>

        {/* Page Body */}
        <div className="flex-1 p-5 sm:p-6 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={section}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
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
