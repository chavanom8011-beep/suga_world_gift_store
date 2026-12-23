import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  Gift,
  Heart,
  ShieldCheck,
  MessageCircle,
  Instagram,
  Truck,
  CheckCircle2,
  Star,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STORE_CONFIG } from '../config/storeConfig';
import { normalizeExternalUrl } from '../utils/format';
import { buildWhatsAppInquiryUrl } from '../utils/whatsapp';
import CategoryIcon from '../components/CategoryIcon';
import ProductCard from '../components/ProductCard';
import EmptyCatalogState from '../components/EmptyCatalogState';
import InstagramSection from '../components/InstagramSection';

const TRUST_PILLARS = [
  { icon: Gift, label: 'Thoughtfully Wrapped' },
  { icon: MessageCircle, label: 'WhatsApp Ordering' },
  { icon: Instagram, label: 'Instagram DM Orders' },
  { icon: ShieldCheck, label: 'Honest Store Pricing' },
  { icon: Heart, label: 'Little Things. Big Smiles.' },
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: Sparkles,
    title: 'Thoughtfully Curated',
    text: 'Every soft toy, showpiece, home accent, and jewellery item is chosen to make gifting effortless and memorable.',
  },
  {
    icon: Heart,
    title: 'For Every Relationship',
    text: 'Meaningful gift ideas tailored for teenagers, friends, couples, families, and celebratory milestones.',
  },
  {
    icon: CheckCircle2,
    title: 'Authentic Store Details',
    text: 'Clear photos, real store prices, and transparent availability directly managed by Suga World Gift Store.',
  },
  {
    icon: Truck,
    title: 'Easy WhatsApp & Insta Care',
    text: 'Place multi-item orders on WhatsApp or Instagram DM and confirm wrapping & delivery directly with us.',
  },
];

export default function HomePage() {
  const { products, categories, settings, loading } = useStore();

  const instagramHref = normalizeExternalUrl(settings.instagramUrl || STORE_CONFIG.instagramUrl);
  const categoryNameMap = new Map(categories.map((c) => [c.id, c.name]));
  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const latestProducts = products.slice(0, 8);
  const spotlightCategories = categories.slice(0, 3);

  const countByCategory = products.reduce((acc, product) => {
    acc[product.categoryId] = (acc[product.categoryId] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="pb-6">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-10 pb-12 sm:pt-14 sm:pb-16 px-4 sm:px-6 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[380px] w-[780px] rounded-full bg-[#F6E4E1]/70 dark:bg-[#4E060F]/35 blur-[100px]"
        />

        <div className="relative max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5D6C9] dark:border-[#D9B15F]/35 glass-nav px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-[#5A0B16] dark:text-[#EBD08B] font-medium shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#B98732] dark:text-[#D9B15F]" />
            {STORE_CONFIG.tagline}
          </div>

          <h1 className="mt-5 font-serif text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#1F1A1C] dark:text-[#F7F0E6] leading-[1.12] max-w-4xl mx-auto">
            Thoughtful Gifts,{' '}
            <span className="block sm:inline text-[#5A0B16] dark:text-[#EBD08B] italic font-normal">
              For Every Special Moment.
            </span>
          </h1>

          <p className="mt-4 text-sm sm:text-base md:text-lg text-[#6E6264] dark:text-[#B6A89E] max-w-2xl mx-auto leading-relaxed">
            Welcome to{' '}
            <strong className="text-[#1F1A1C] dark:text-[#F7F0E6] font-semibold">
              Suga World Gift Store
            </strong>
            . Explore soft toys, showpieces, kitchen &amp; home treasures, bracelets, and necklaces
            — easily ordered via WhatsApp or Instagram.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#5A0B16] dark:bg-[#D9B15F] px-7 py-3.5 text-sm font-semibold text-white dark:text-[#0A0809] hover:bg-[#74101E] dark:hover:bg-[#EBD08B] active:scale-[0.98] transition-all shadow-sm min-h-[48px]"
            >
              Explore Gifts
              <ArrowRight className="w-4 h-4" />
            </Link>

            {instagramHref && (
              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#DFD2C5] dark:border-[#D9B15F]/35 glass-card dark:bg-[#161013]/90 px-6 py-3.5 text-sm font-semibold text-[#1F1A1C] dark:text-[#F7F0E6] hover:border-[#5A0B16] dark:hover:border-[#D9B15F] hover:text-[#5A0B16] dark:hover:text-[#EBD08B] transition-all min-h-[48px] shadow-2xs"
              >
                <Instagram className="w-4 h-4 text-[#5A0B16] dark:text-[#D9B15F]" />
                Order &amp; Posts on Instagram
              </a>
            )}

            <a
              href={buildWhatsAppInquiryUrl({ whatsappNumber: settings.whatsappNumber })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#DFD2C5] dark:border-[#D9B15F]/35 bg-[#F2EAE1]/80 dark:bg-[#1B1517] px-6 py-3.5 text-sm font-semibold text-[#1F1A1C] dark:text-[#F7F0E6] hover:border-[#5A0B16] dark:hover:border-[#D9B15F] hover:text-[#5A0B16] dark:hover:text-[#EBD08B] transition-all min-h-[48px]"
            >
              <MessageCircle className="w-4 h-4 text-[#5A0B16] dark:text-[#D9B15F]" />
              WhatsApp
            </a>
          </div>

          {/* Centerpiece Showcase Card */}
          <div className="mt-10 sm:mt-12 rounded-3xl border border-[#EAE0D5] dark:border-[#D9B15F]/25 glass-card p-5 sm:p-8 lg:p-10 shadow-[0_18px_50px_-24px_rgba(31,26,28,0.12)] dark:shadow-[0_24px_80px_-24px_rgba(0,0,0,0.9)]">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center text-left">
              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-center sm:items-start gap-5">
                <img
                  src={STORE_CONFIG.logoPath}
                  alt="Suga World Thoughtfully Wrapped Crest"
                  className="h-32 w-32 sm:h-40 sm:w-40 rounded-2xl object-cover border border-[#DFD2C5] dark:border-[#D9B15F]/50 shadow-md shrink-0"
                />
                <div className="text-center sm:text-left">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#B85A4E] dark:text-[#D9B15F] font-semibold">
                    Suga World Signature
                  </span>
                  <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1F1A1C] dark:text-[#F7F0E6]">
                    Thoughtfully Wrapped
                  </h2>
                  <p className="mt-2 text-sm text-[#6E6264] dark:text-[#B6A89E] leading-relaxed">
                    Browse our 6 curated gift departments and place your order directly on
                    WhatsApp or via Instagram DM ({STORE_CONFIG.instagramHandle}).
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/products?category=${encodeURIComponent(cat.id)}`}
                    className="group rounded-2xl border border-[#EFE6DC] dark:border-[#D9B15F]/15 glass-soft hover:bg-[#F6E4E1]/45 dark:hover:bg-[#1B1316] hover:border-[#C26356]/45 dark:hover:border-[#D9B15F]/50 p-4 transition-all flex flex-col justify-between min-h-[114px]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl glass-card dark:bg-[#4E060F]/65 border border-[#EAE0D5] dark:border-[#D9B15F]/25 text-[#5A0B16] dark:text-[#EBD08B] group-hover:scale-105 transition-transform shadow-2xs">
                        <CategoryIcon name={cat.icon} className="w-4 h-4" />
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#8A7770] dark:text-[#B6A89E]/50 group-hover:text-[#5A0B16] dark:group-hover:text-[#EBD08B] group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <div className="mt-3">
                      <p className="font-serif text-sm sm:text-base font-medium text-[#1F1A1C] dark:text-[#F7F0E6] group-hover:text-[#5A0B16] dark:group-hover:text-[#EBD08B] line-clamp-2 leading-snug">
                        {cat.shortName || cat.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#8A7770] dark:text-[#B6A89E]/75">
                        {countByCategory[cat.id]
                          ? `${countByCategory[cat.id]} item${countByCategory[cat.id] > 1 ? 's' : ''}`
                          : 'Explore category'}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* 2. TRUST / VALUE PILLARS STRIP */}
          <div className="mt-5 rounded-2xl border border-[#EAE0D5] dark:border-[#D9B15F]/15 glass-card px-4 py-4 sm:px-6 shadow-2xs">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {TRUST_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-center sm:justify-start gap-2.5 text-left"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F6E4E1] dark:bg-[#1B1517] dark:border dark:border-[#D9B15F]/25 text-[#5A0B16] dark:text-[#D9B15F]">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-xs sm:text-[13px] font-medium text-[#3A3032] dark:text-[#F7F0E6]/90">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRODUCT CATEGORY SECTION ("Shop By Category") */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.18em] text-[#B85A4E] dark:text-[#D9B15F] font-semibold">
            Explore Our Collections
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#1F1A1C] dark:text-[#F7F0E6]">
            Shop By{' '}
            <span className="text-[#5A0B16] dark:text-[#EBD08B] italic font-normal">Category</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#6E6264] dark:text-[#B6A89E]">
            Find the ideal gift across plush soft toys, decorative artifacts, home essentials, and
            wearable jewellery.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/products?category=${encodeURIComponent(cat.id)}`}
              className="group rounded-2xl border border-[#EAE0D5] dark:border-[#D9B15F]/15 glass-card hover:border-[#C26356]/55 dark:hover:border-[#D9B15F]/50 p-5 text-center transition-all flex flex-col items-center justify-between shadow-2xs hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F6E4E1] dark:bg-gradient-to-br dark:from-[#4E060F]/80 dark:to-[#23060A] dark:border dark:border-[#D9B15F]/30 text-[#5A0B16] dark:text-[#EBD08B] group-hover:scale-110 transition-transform">
                <CategoryIcon name={cat.icon} className="w-5 h-5" />
              </div>
              <h3 className="mt-4 font-serif text-sm sm:text-base font-medium text-[#1F1A1C] dark:text-[#F7F0E6] group-hover:text-[#5A0B16] dark:group-hover:text-[#EBD08B] leading-snug">
                {cat.name}
              </h3>
              <span className="mt-2 inline-flex items-center gap-1 text-[11px] text-[#8A7770] dark:text-[#D9B15F]/80 group-hover:text-[#5A0B16] dark:group-hover:text-[#EBD08B]">
                {countByCategory[cat.id] ? `${countByCategory[cat.id]} products` : 'Browse'}
                <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. CURATED CATEGORIES SPLIT SHOWCASE */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4 space-y-4">
            <span className="text-xs uppercase tracking-[0.18em] text-[#B85A4E] dark:text-[#D9B15F] font-semibold">
              Gift Inspiration
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F1A1C] dark:text-[#F7F0E6] leading-tight">
              Curated Gifts for Every{' '}
              <span className="text-[#5A0B16] dark:text-[#EBD08B] italic font-normal">
                Taste &amp; Occasion
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#6E6264] dark:text-[#B6A89E] leading-relaxed">
              Whether you are surprising a best friend, celebrating an anniversary, or brightening
              a loved one&apos;s home, browse collections shaped with care.
            </p>
            <div className="pt-2">
              <Link
                to="/categories"
                className="inline-flex items-center gap-2 rounded-full bg-[#5A0B16] dark:bg-[#D9B15F] px-6 py-3 text-sm font-semibold text-white dark:text-[#0A0809] hover:bg-[#74101E] dark:hover:bg-[#EBD08B] transition-colors"
              >
                Explore All Categories
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 grid sm:grid-cols-3 gap-4">
            {spotlightCategories.map((cat) => (
              <Link
                key={cat.id}
                to={`/products?category=${encodeURIComponent(cat.id)}`}
                className="group rounded-2xl border border-[#EAE0D5] dark:border-[#D9B15F]/20 glass-card p-6 hover:border-[#C26356]/55 dark:hover:border-[#D9B15F]/55 transition-all flex flex-col justify-between min-h-[210px] shadow-2xs hover:shadow-md"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F6E4E1] dark:bg-[#4E060F]/70 dark:border dark:border-[#D9B15F]/30 text-[#5A0B16] dark:text-[#EBD08B]">
                    <CategoryIcon name={cat.icon} className="w-5 h-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-[#1F1A1C] dark:text-[#F7F0E6] group-hover:text-[#5A0B16] dark:group-hover:text-[#EBD08B] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#6E6264] dark:text-[#B6A89E] line-clamp-3 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#5A0B16] dark:text-[#D9B15F]">
                  Shop Collection
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED PRODUCTS SECTION */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.18em] text-[#B85A4E] dark:text-[#D9B15F] font-semibold">
              Owner&apos;s Picks
            </span>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold text-[#1F1A1C] dark:text-[#F7F0E6]">
              Featured{' '}
              <span className="text-[#5A0B16] dark:text-[#EBD08B] italic font-normal">Gifts</span>
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#5A0B16] dark:text-[#EBD08B] hover:underline"
          >
            View All Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="rounded-2xl border border-[#EAE0D5] dark:border-white/10 glass-card p-4 animate-pulse space-y-4"
              >
                <div className="aspect-[4/5] rounded-xl bg-[#F2EAE1] dark:bg-[#1B1517]" />
                <div className="h-3 w-1/2 rounded bg-[#F2EAE1] dark:bg-[#1B1517]" />
                <div className="h-5 w-3/4 rounded bg-[#F2EAE1] dark:bg-[#1B1517]" />
                <div className="h-10 w-full rounded-full bg-[#F2EAE1] dark:bg-[#1B1517]" />
              </div>
            ))}
          </div>
        ) : featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryLabel={categoryNameMap.get(product.categoryId)}
              />
            ))}
          </div>
        ) : (
          <EmptyCatalogState
            title="Featured Gifts Coming Soon"
            description="Our store owner has not marked featured products yet. Once real items and photos are added in the Admin Dashboard, they will showcase right here — or check our Instagram posts now!"
          />
        )}
      </section>

      {/* 6. WHATSAPP & INSTAGRAM ORDERING BANNER */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl border border-[#E5D4C8] dark:border-[#D9B15F]/30 bg-gradient-to-r from-[#F6E4E1] via-[#FBF5F2] to-[#F2EAE1] dark:from-[#3D050D] dark:via-[#22090D] dark:to-[#130F11] p-8 sm:p-12">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8 space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#5A0B16] dark:text-[#EBD08B] font-semibold">
                <Star className="w-3.5 h-3.5 fill-[#B98732] dark:fill-[#D9B15F] text-[#B98732] dark:text-[#D9B15F]" />
                Simple &amp; Personal Ordering
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#1F1A1C] dark:text-[#F7F0E6]">
                Order Effortlessly via{' '}
                <span className="text-[#5A0B16] dark:text-[#EBD08B] italic font-normal">
                  WhatsApp or Instagram
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#5A4E50] dark:text-[#B6A89E] max-w-2xl leading-relaxed">
                Add your favourite gifts to your cart and send one clean itemized order to our
                WhatsApp (+{settings.whatsappNumber}) or copy &amp; DM us directly on Instagram (
                {STORE_CONFIG.instagramHandle}).
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <Link
                to="/cart"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#5A0B16] dark:bg-[#D9B15F] px-6 py-3.5 text-sm font-semibold text-white dark:text-[#0A0809] hover:bg-[#74101E] dark:hover:bg-[#EBD08B] transition-colors"
              >
                Open Gift Cart
                <ArrowRight className="w-4 h-4" />
              </Link>
              {instagramHref && (
                <a
                  href={instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#DFD2C5] dark:border-[#D9B15F]/40 glass-card dark:bg-[#0A0809]/50 px-5 py-3.5 text-sm font-semibold text-[#1F1A1C] dark:text-[#F7F0E6] hover:border-[#5A0B16] dark:hover:border-[#D9B15F] hover:text-[#5A0B16] dark:hover:text-[#EBD08B] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#5A0B16] dark:text-[#D9B15F]" />
                  Instagram DM
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE SUGA WORLD */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F1A1C] dark:text-[#F7F0E6]">
            Why Choose{' '}
            <span className="text-[#5A0B16] dark:text-[#EBD08B] italic font-normal">
              Suga World
            </span>
          </h2>
          <p className="mt-2 text-sm text-[#6E6264] dark:text-[#B6A89E]">
            Built around honest products, thoughtful wrapping, and warm human service.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#EAE0D5] dark:border-white/10 glass-card p-6 text-center sm:text-left hover:border-[#C26356]/50 dark:hover:border-[#D9B15F]/35 transition-colors shadow-2xs"
              >
                <div className="mx-auto sm:mx-0 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F6E4E1] dark:bg-[#1B1517] dark:border dark:border-[#D9B15F]/25 text-[#5A0B16] dark:text-[#EBD08B]">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold text-[#1F1A1C] dark:text-[#F7F0E6]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#6E6264] dark:text-[#B6A89E] leading-relaxed">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 8. LATEST PRODUCTS SECTION */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.18em] text-[#B85A4E] dark:text-[#D9B15F] font-semibold">
              Freshly Added
            </span>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold text-[#1F1A1C] dark:text-[#F7F0E6]">
              Latest{' '}
              <span className="text-[#5A0B16] dark:text-[#EBD08B] italic font-normal">
                Products
              </span>
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#5A0B16] dark:text-[#EBD08B] hover:underline"
          >
            Browse Full Catalog
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {!loading && latestProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {latestProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryLabel={categoryNameMap.get(product.categoryId)}
              />
            ))}
          </div>
        ) : !loading ? (
          <EmptyCatalogState
            title="Catalog Ready for Store Inventory"
            description="No products are listed yet. Suga World displays only real items, prices, and photos supplied by the store owner."
          />
        ) : null}
      </section>

      {/* 9. BRAND INTRODUCTION SPLIT SECTION */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl border border-[#EAE0D5] dark:border-[#D9B15F]/20 glass-card p-7 sm:p-11 lg:p-14 grid gap-8 lg:grid-cols-12 lg:items-center shadow-sm">
          <div className="lg:col-span-5 flex justify-center">
            <img
              src={STORE_CONFIG.logoPath}
              alt="Suga World Gift Store Brand Emblem"
              className="w-56 h-56 sm:w-64 sm:h-64 rounded-3xl object-cover border border-[#DFD2C5] dark:border-[#D9B15F]/40 shadow-lg"
            />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs uppercase tracking-[0.18em] text-[#B85A4E] dark:text-[#D9B15F] font-semibold">
              Our Story
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F1A1C] dark:text-[#F7F0E6]">
              Little Things.{' '}
              <span className="text-[#5A0B16] dark:text-[#EBD08B] italic font-normal">
                Big Smiles.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#6E6264] dark:text-[#B6A89E] leading-relaxed">
              Suga World Gift Store was created with a simple belief: the right gift doesn&apos;t
              just celebrate an occasion — it makes someone feel truly remembered. From plush teddy
              bears and meaningful showpieces to everyday kitchen treasures and delicate jewellery,
              we make choosing and ordering a gift warm, visual, and personal.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[#5A0B16] dark:bg-[#D9B15F] px-6 py-3 text-sm font-semibold text-white dark:text-[#0A0809] hover:bg-[#74101E] dark:hover:bg-[#EBD08B] transition-colors"
              >
                About Suga World
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#DFD2C5] dark:border-[#D9B15F]/35 px-6 py-3 text-sm font-semibold text-[#1F1A1C] dark:text-[#F7F0E6] hover:border-[#5A0B16] dark:hover:border-[#D9B15F] hover:text-[#5A0B16] dark:hover:text-[#EBD08B] transition-colors"
              >
                Contact Store
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 10. INSTAGRAM FOLLOW & POSTS SECTION */}
      <InstagramSection />
    </div>
  );
}
