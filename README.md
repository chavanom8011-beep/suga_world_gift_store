# Suga World Gift Store

**Little Things. Big Smiles.**  
A modern, dark-luxury e-commerce gift store built with **React + Vite + Tailwind CSS + Firebase + Netlify**, featuring multi-item WhatsApp ordering, configurable Instagram integration, and a protected Admin Dashboard.

## Key Features

- **Dark Luxury Visual Identity**: Obsidian, royal burgundy, and champagne gold palette harmonized with the Suga World crest (`public/images/suga-world-logo.jpg`).
- **6 Core Gift Categories (Extensible)**:
  1. Soft Toys & Teddy Bears
  2. Showpieces & Artifacts
  3. Kitchen & Home Products
  4. Bracelets & Accessories
  5. Necklaces
  6. Other Gifts
- **Honest Inventory & Empty States**: No fake products or invented prices are included. Empty/placeholder states remain until the store owner publishes real products.
- **Shopping Cart & WhatsApp Ordering**: Persistent cart with quantity controls, optional gift/delivery notes, and formatted multi-product `wa.me/917043832575` order links. Orders are manually confirmed by the store owner.
- **Configurable Instagram Integration**: Set `VITE_INSTAGRAM_URL` in `.env` or update it live inside **Admin Dashboard → Store Settings**.
- **Protected Admin Dashboard (`/admin`)**: Firebase Authentication + Firestore `admins/{uid}` authorization for adding/editing/deleting products, uploading images to Firebase Storage, managing categories, toggling stock & featured flags, and updating store settings.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your Firebase Web App credentials:
   ```bash
   cp .env.example .env
   ```
3. Start development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Firebase Setup

1. Create a Firebase project (free Spark plan works).
2. Enable **Authentication** (Email/Password and/or Google Sign-In).
3. Create **Cloud Firestore** database and deploy `firestore.rules`:
   ```bash
   npx firebase-tools deploy --only firestore:rules
   ```
4. Enable **Firebase Storage** and deploy `storage.rules`:
   ```bash
   npx firebase-tools deploy --only storage
   ```
5. Authorize your Admin account in Firestore Console:
   - Sign in once at `/admin` to view your UID.
   - Create document `admins/<YOUR_UID>` with `{ "active": true }`.

## Netlify Deployment

- Build command: `npm run build`
- Publish directory: `dist`
- `netlify.toml` already configures SPA fallback routing (`/* -> /index.html`).
- Add your `VITE_FIREBASE_*`, `VITE_WHATSAPP_NUMBER`, and `VITE_INSTAGRAM_URL` environment variables in Netlify Site Settings.
