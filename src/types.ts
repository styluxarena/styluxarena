export type ProductCategory = 
  | 'all'
  | 'wigs'
  | 'jewelry'
  | 'clothing'
  | 'handbags'
  | 'perfume'
  | 'bodycream';

export interface ProductVariant {
  name: string;
  options: string[];
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number; // in USD base
  originalPrice?: number;
  category: ProductCategory;
  subCategory?: string;
  rating: number;
  reviewCount: number;
  images: string[];
  inStock: boolean;
  stockCount: number;
  isNew?: boolean;
  isBestseller?: boolean;
  isFeatured?: boolean;
  tags: string[];
  variants?: ProductVariant[];
  details: {
    materialOrIngredients?: string;
    volumeOrSize?: string;
    origin?: string;
    careInstructions?: string;
    features?: string[];
  };
  reviews: Review[];
}

export interface CartItem {
  id: string; // unique item id based on product + selected variants
  productId: string;
  product: Product;
  quantity: number;
  selectedVariants: Record<string, string>;
  unitPrice: number;
}

export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'NGN';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rate: number; // multiplier against USD
  name: string;
}

export interface OrderItemSummary {
  productId: string;
  name: string;
  category: string;
  quantity: number;
  unitPrice: number;
  selectedVariants: Record<string, string>;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
  };
  deliveryMethod: 'standard' | 'express' | 'same_day';
  paymentMethod: 'card' | 'transfer' | 'apple_pay' | 'cod';
  items: OrderItemSummary[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  tax: number;
  total: number;
  currency: CurrencyCode;
  status: 'processing' | 'confirmed' | 'shipped' | 'delivered';
  trackingNumber: string;
  estimatedDelivery: string;
}

export interface FilterState {
  category: ProductCategory;
  searchQuery: string;
  minPrice: number;
  maxPrice: number;
  minRating: number;
  inStockOnly: boolean;
  sortBy: 'featured' | 'price-low' | 'price-high' | 'rating' | 'newest';
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  provider: 'google' | 'email';
  memberTier: 'Member' | 'Silver VIP' | 'Gold VIP';
  joinedDate: string;
}

export interface BeautyService {
  id: string;
  title: string;
  category: 'Hair Install' | 'Customization' | 'Styling' | 'Lashes & Makeup' | 'Maintenance';
  durationMinutes: number;
  price: number;
  deposit: number;
  description: string;
  image: string;
  includes: string[];
}

export interface BookingAppointment {
  id: string;
  serviceId: string;
  serviceName: string;
  servicePrice: number;
  depositPaid: number;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  date: string;
  timeSlot: string;
  stylist: string;
  notes?: string;
  status: 'confirmed' | 'pending' | 'completed';
  createdAt: string;
}

export interface HeroSlide {
  id: string;
  image: string;
  label: string;
  caption: string;
}

export interface HeroConfig {
  titleLine1: string;
  titleHighlight: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaSubLabel: string;
  slides: HeroSlide[];
}

export interface SiteMetaConfig {
  revisionNumber: number;
  lastUpdatedAt: string;
  version: string;
}

export interface GiftCard {
  code: string;
  recipientName: string;
  recipientEmail: string;
  senderName: string;
  amount: number;
  balance: number;
  message?: string;
  expiryDate: string;
}

