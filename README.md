# Stylux Arena — Luxury Hairdressing Atelier & Curated Boutique

> **Haute Hair Artistry, Precision Wigs & Curated Luxury Accessories**

Stylux Arena is a premier beauty and lifestyle destination specializing in luxury hairdressing, bespoke wig customization, and an exclusive curated boutique of fine jewelry, horology, and apparel.

---

## 🌟 Core Value Proposition

- **Primary Focus: Hairdressing & Beauty Atelier**
  - HD Frontal Lace Wig Installs & Melting
  - Glueless Closure Wig Construction & Custom Fit
  - Signature Silk Press & Keratin Hydration Treatments
  - Goddess & Tension-Free Knotless Braids
  - Seamless 1-Click Online Booking & Consultation

- **Secondary Showcase: Curated Lifestyle Boutique**
  - 18K Gold Vermeil Jewelry & Moissanite Pieces
  - Collector Automatic Horology & Watches
  - Silk Apparel, Evening Wear & Handcrafted Footwear

---

## 🛠️ Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling & Motion:** Tailwind CSS v4, Framer Motion, Lucide Icons
- **Backend & Database:** Firebase (Firestore, Authentication, Analytics)
- **State Management:** React Context (`ShopContext`) with persistence

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or bun

### Installation
```bash
# Clone the repository
git clone https://github.com/Devtonicacademy/styluxarena.git
cd styluxarena

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
```

### Running Locally
```bash
# Start development server on http://localhost:3000
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📂 Project Architecture

```
styluxarena/
├── public/                 # Static assets & icons
├── src/
│   ├── components/         # Reusable UI & section components
│   │   ├── Navbar.tsx      # Navigation header with booking & cart triggers
│   │   ├── HeroCarousel.tsx# Hero visual & narrative showcase
│   │   ├── BookingModal.tsx# Appointment booking workflow
│   │   ├── Portfolio*.tsx  # Hair styling transformations & gallery
│   │   └── ...             # Boutique catalog & checkout modals
│   ├── context/            # Global application state (ShopContext)
│   ├── data/               # Catalog, services, and portfolio datasets
│   │   ├── services.ts     # Hairdressing & beauty service offerings
│   │   ├── portfolio.ts    # Hairstyling client gallery & media
│   │   └── products.ts     # Boutique jewelry, watches & apparel
│   ├── lib/                # Firebase configuration & client SDKs
│   └── types.ts            # TypeScript interfaces and domain schemas
```

---

## 📄 License
Private & Proprietary — Stylux Arena.
