# Stylux Arena — Luxury Hairdressing Atelier & Curated Boutique

> **Haute Hair Artistry, Precision Wigs & Curated Luxury Accessories**

Stylux Arena is a beauty and lifestyle storefront combining a hairdressing & wig atelier with a curated boutique of jewelry, handbags, watches, apparel, and fragrances.

---

## 🛠️ Architecture & Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion
- **Auth & Database:** Firebase Authentication & Cloud Firestore (`stylux-arena-e55b7`)
- **Hosting:** Firebase Hosting (`dist/` → `stylux-arena-e55b7.web.app`)
- **Media Storage & CDN:** Cloudflare R2 (`styluxarena-media` bucket)
- **Media Upload API:** Cloudflare Worker (`worker/` → `styluxarena-media-worker`)
  - Verifies Firebase Admin ID tokens before accepting uploads
  - Stores uploaded images/videos directly in R2 with long-lived `Cache-Control` headers

---

## 🪣 Cloudflare R2 Bucket Structure

All media lives in a single R2 bucket (`styluxarena-media`) organized by folder prefix (matching the app's sections):

```
styluxarena-media/
├── branding/               # Storefront & brand visuals
├── portfolio/              # Salon transformation photos & videos
│   └── hero-stack/         # Hero curved gallery / stack images
├── products/
│   ├── handbags/           # Boutique handbags
│   ├── jewelry/            # Boutique jewelry & chains
│   └── ...                 # Admin-uploaded product media
└── services/               # Admin-uploaded hair & beauty service media
```

Media URLs are resolved through [`src/lib/media.ts`](src/lib/media.ts) using `VITE_MEDIA_BASE_URL` (currently `https://pub-76bb10537b564c62acf5d60ce1f5445c.r2.dev`, ready to switch to `https://media.styluxarena.com` once `styluxarena.com` DNS is on Cloudflare).

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- Firebase CLI (`npm i -g firebase-tools`) for hosting deploys
- Wrangler (`worker/` devDependency) for Cloudflare Worker deploys

### 1. Frontend Setup
```bash
npm install
cp .env.example .env
npm run dev          # Local dev server on http://localhost:3000
npm run lint         # TypeScript check
npm run build        # Production build to dist/
```

### 2. Environment Variables
Configured in `.env.example` (with fallback defaults baked into `src/lib/firebase.ts`, `src/lib/media.ts`, and `src/components/AdminPage.tsx`):
- `VITE_FIREBASE_*` — Firebase web app config (`stylux-arena-e55b7`)
- `VITE_MEDIA_UPLOAD_URL` — Cloudflare Worker `/upload` endpoint
- `VITE_MEDIA_BASE_URL` — Public R2 CDN base URL

### 3. Cloudflare Worker (`worker/`)
```bash
cd worker
npm install
npm run typecheck
npx wrangler deploy
```
Worker settings live in `worker/wrangler.toml` (`FIREBASE_PROJECT_ID`, `MEDIA_PUBLIC_BASE_URL`, `ALLOWED_ORIGINS`, `ADMIN_EMAILS`, `MAX_FILE_SIZE_BYTES`, and the `MEDIA_BUCKET` R2 binding).

### 4. Deploy Frontend to Firebase Hosting
```bash
npm run build
firebase deploy --only hosting --project stylux-arena-e55b7
```

---

## 📂 Project Layout

```
styluxarena/
├── public/                 # Local favicon & instant-load logo (stylux-logo.png)
├── src/
│   ├── components/         # UI, AdminPage (R2 upload), BookingModal, Portfolio, Shop
│   ├── context/            # ShopContext (cart, wishlist, auth, Firestore sync)
│   ├── data/               # Initial catalog, services, portfolio, heroStack
│   └── lib/                # firebase.ts (Auth/Firestore) & media.ts (R2 URL helper)
├── worker/                 # Cloudflare Worker for authenticated R2 media uploads
├── firebase.json           # Firebase Hosting & Firestore rules config
└── firestore.rules         # Firestore security rules
```

---

## 📄 License
Private & Proprietary — Stylux Arena.
