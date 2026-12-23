import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronRight,
  ShoppingBag,
  MessageCircle,
  Instagram,
  Plus,
  Minus,
  CheckCircle2,
  XCircle,
  Sparkles,
  ImageOff,
  Check,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';
import { STORE_CONFIG } from '../config/storeConfig';
import { fetchProductById } from '../services/storeService';
import { formatPrice, normalizeExternalUrl } from '../utils/format';
import { buildOrderSummaryText, buildWhatsAppOrderUrl } from '../utils/whatsapp';
import ProductCard from '../components/ProductCard';
import LikeButton, { useLikedProducts } from '../components/LikeButton';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { products, categories, settings } = useStore();
  const { addToCart } = useCart();
  const { isLiked, toggleLike } = useLikedProducts();

  const cachedProduct = products.find((p) => p.id === id) || null;
  const [product, setProduct] = useState(cachedProduct);
  const [loading, setLoading] = useState(!cachedProduct);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [copiedForInsta, setCopiedForInsta] = useState(false);

  useEffect(() => {
    setActiveImageIndex(0);
    setQuantity(1);
    if (cachedProduct) {
      setProduct(cachedProduct);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    fetchProductById(id)
      .then((found) => {
        if (!cancelled) setProduct(found);
      })
      .catch((err) => {
        console.error('Error fetching product:', err);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id, cachedProduct]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-10 lg:grid-cols-12 animate-pulse">
          <div className="lg:col-span-6 aspect-square rounded-3xl glass-soft" />
          <div className="lg:col-span-6 space-y-4">
            <div className="h-4 w-32 rounded glass-soft" />
            <div className="h-10 w-3/4 rounded glass-soft" />
            <div className="h-8 w-36 rounded glass-soft" />
            <div className="h-28 w-full rounded glass-soft" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F1A1C] dark:text-[#F7F0E6]">
          Product Not Found
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#6E6264] dark:text-[#B6A89E]">
          This gift item may have been removed or is no longer available in the catalog.
        </p>
        <Link
          to="/products"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#5A0B16] dark:bg-[#D9B15F] px-6 py-3 text-sm font-semibold text-white dark:text-[#0A0809] hover:bg-[#74101E] dark:hover:bg-[#EBD08B] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Products
        </Link>
      </div>
    );
  }

  const categoryObj = categories.find((c) => c.id === product.categoryId);
  const categoryName = categoryObj?.name || product.categoryName || 'Gift Item';
  const images = product.images || [];
  const mainImage = images[activeImageIndex] || images[0] || '';
  const unitPrice = Number(product.price) || 0;
  const lineTotal = unitPrice * quantity;
  const instagramHref = normalizeExternalUrl(settings.instagramUrl || STORE_CONFIG.instagramUrl);

  const singleItemOrderPayload = {
    items: [
      {
        id: product.id,
        sku: product.sku || product.id.slice(0, 8).toUpperCase(),
        name: product.name,
        price: unitPrice,
        quantity,
      },
    ],
    total: lineTotal,
  };

  const directWhatsAppUrl = buildWhatsAppOrderUrl({
    ...singleItemOrderPayload,
    whatsappNumber: settings.whatsappNumber,
  });

  async function handleOrderViaInstagram() {
    const orderText = buildOrderSummaryText(singleItemOrderPayload);
    try {
      await navigator.clipboard?.writeText(orderText);
      setCopiedForInsta(true);
      setTimeout(() => setCopiedForInsta(false), 4500);
    } catch {
      // ignore
    }
    if (instagramHref) {
      window.open(instagramHref, '_blank', 'noopener,noreferrer');
    }
  }

  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.categoryId === product.categoryId)
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#6E6264] dark:text-[#B6A89E] mb-7">
        <Link to="/" className="hover:text-[#5A0B16] dark:hover:text-[#EBD08B] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#8A7770] dark:text-[#D9B15F]/60" />
        <Link
          to={`/products?category=${encodeURIComponent(product.categoryId)}`}
          className="hover:text-[#5A0B16] dark:hover:text-[#EBD08B] transition-colors"
        >
          {categoryName}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#8A7770] dark:text-[#D9B15F]/60" />
        <span className="text-[#1F1A1C] dark:text-[#F7F0E6] font-medium truncate max-w-[220px] sm:max-w-md">
          {product.name}
        </span>
      </nav>

      {/* Main Product Showcase */}
      <div className="grid gap-8 lg:gap-12 lg:grid-cols-12">
        {/* Left: Image Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-square sm:aspect-[4/4.3] overflow-hidden rounded-3xl border border-[#EAE0D5] dark:border-[#D9B15F]/20 glass-card shadow-sm">
            {mainImage ? (
              <img
                src={mainImage}
                alt={product.name}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="h-full w-full flex flex-col items-center justify-center gap-3 text-[#8A7770] dark:text-[#B6A89E]/70 glass-soft dark:bg-gradient-to-b dark:from-[#1B1517] dark:to-[#0F0B0D]">
                <ImageOff className="w-12 h-12 text-[#B85A4E]/50 dark:text-[#D9B15F]/50" />
                <span className="text-sm uppercase tracking-wider">Product Image Not Added Yet</span>
              </div>
            )}

            {product.featured && (
              <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full glass-pill border border-[#E2D4C6] dark:border-[#D9B15F]/40 px-3 py-1.5 text-xs font-semibold text-[#5A0B16] dark:text-[#EBD08B] shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-[#B98732] dark:text-[#D9B15F]" />
                Featured Gift
              </span>
            )}

            <div className="absolute top-3 right-3 z-20 rounded-full glass-pill shadow-xs">
              <LikeButton
                productId={product.id}
                checked={isLiked(product.id)}
                onChange={() => toggleLike(product.id)}
                title={isLiked(product.id) ? `Unlike ${product.name}` : `Like ${product.name}`}
              />
            </div>
          </div>

          {images.length > 1 && (
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
              {images.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`View product image ${idx + 1}`}
                  className={`aspect-square overflow-hidden rounded-2xl border transition-all cursor-pointer glass-card ${
                    activeImageIndex === idx
                      ? 'border-[#5A0B16] dark:border-[#D9B15F] ring-2 ring-[#5A0B16]/25 dark:ring-[#D9B15F]/35'
                      : 'border-[#EAE0D5] dark:border-white/10 opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Info & Actions */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to={`/products?category=${encodeURIComponent(product.categoryId)}`}
                className="rounded-full bg-[#F6E4E1] dark:bg-[#1B1517] dark:border dark:border-[#D9B15F]/30 px-3.5 py-1 text-xs uppercase tracking-[0.14em] text-[#5A0B16] dark:text-[#EBD08B] font-semibold hover:bg-[#EED5D1] dark:hover:border-[#D9B15F] transition-colors"
              >
                {categoryName}
              </Link>

              {product.inStock ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  In Stock
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-[#C98276]">
                  <XCircle className="w-4 h-4" />
                  Currently Out of Stock
                </span>
              )}
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1F1A1C] dark:text-[#F7F0E6] leading-tight">
              {product.name}
            </h1>

            <div className="flex flex-wrap items-baseline gap-4 pt-1">
              <p className="text-3xl font-semibold text-[#1F1A1C] dark:text-[#EBD08B]">
                {formatPrice(unitPrice)}
              </p>
              <span className="text-xs font-mono text-[#6E6264] dark:text-[#B6A89E]/80 glass-card border border-[#E5D9CD] dark:border-white/10 rounded-lg px-2.5 py-1">
                Product ID: {product.sku || product.id}
              </span>
            </div>

            <div className="pt-4 border-t border-[#E8DDD2] dark:border-white/10">
              <h2 className="text-xs uppercase tracking-[0.16em] text-[#B85A4E] dark:text-[#D9B15F] font-semibold mb-2">
                Product Details
              </h2>
              <p className="text-sm sm:text-base text-[#4A3F42] dark:text-[#B6A89E] leading-relaxed whitespace-pre-line">
                {product.description ||
                  'Contact our store owner on WhatsApp or Instagram DM for dimensions, wrapping options, and custom gifting notes.'}
              </p>
            </div>
          </div>

          {/* Quantity & Order Panel */}
          <div className="rounded-3xl border border-[#EAE0D5] dark:border-[#D9B15F]/20 glass-card p-5 sm:p-6 space-y-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="block text-xs uppercase tracking-[0.14em] text-[#6E6264] dark:text-[#B6A89E]">
                  Quantity
                </span>
                <div className="mt-2 inline-flex items-center rounded-full border border-[#DFD2C5] dark:border-[#D9B15F]/30 glass-input">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-3 text-[#1F1A1C] dark:text-[#F7F0E6] hover:text-[#5A0B16] dark:hover:text-[#EBD08B] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-5 text-sm font-semibold text-[#1F1A1C] dark:text-[#F7F0E6]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="p-3 text-[#1F1A1C] dark:text-[#F7F0E6] hover:text-[#5A0B16] dark:hover:text-[#EBD08B] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="text-right">
                <span className="block text-xs uppercase tracking-[0.14em] text-[#6E6264] dark:text-[#B6A89E]">
                  Subtotal
                </span>
                <p className="mt-1 font-serif text-2xl font-semibold text-[#5A0B16] dark:text-[#EBD08B]">
                  {formatPrice(lineTotal)}
                </p>
              </div>
            </div>

            {copiedForInsta && (
              <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-500/40 px-3.5 py-2.5 text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" />
                Order details copied! Paste them into our Instagram DM to complete your inquiry.
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-3">
              <button
                type="button"
                disabled={!product.inStock}
                onClick={() =>
                  addToCart(
                    {
                      ...product,
                      categoryName,
                    },
                    quantity
                  )
                }
                className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all min-h-[48px] ${
                  product.inStock
                    ? 'bg-[#5A0B16] dark:bg-[#D9B15F] text-white dark:text-[#0A0809] hover:bg-[#74101E] dark:hover:bg-[#EBD08B] cursor-pointer'
                    : 'bg-[#F2EAE1] dark:bg-[#1B1517] text-[#8A7770] dark:text-[#B6A89E]/50 cursor-not-allowed'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                {product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>

              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#DFD2C5] dark:border-[#D9B15F]/40 glass-soft dark:bg-[#4E060F]/70 hover:border-[#5A0B16] dark:hover:bg-[#4E060F] hover:text-[#5A0B16] px-6 py-3.5 text-sm font-semibold text-[#1F1A1C] dark:text-[#EBD08B] transition-colors min-h-[48px]"
              >
                <MessageCircle className="w-4 h-4 text-[#5A0B16] dark:text-[#EBD08B]" />
                Order on WhatsApp
              </a>
            </div>

            {instagramHref && (
              <button
                type="button"
                onClick={handleOrderViaInstagram}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#E5D4C8] dark:border-[#D9B15F]/30 bg-[#FBF2F0] dark:bg-[#1B1517] hover:bg-[#F6E4E1] dark:hover:border-[#D9B15F] px-6 py-3 text-sm font-semibold text-[#5A0B16] dark:text-[#EBD08B] transition-colors cursor-pointer"
              >
                <Instagram className="w-4 h-4" />
                Copy Details &amp; Order via Instagram DM
              </button>
            )}

            <p className="text-xs text-[#6E6264] dark:text-[#B6A89E]/85 leading-relaxed">
              Orders via WhatsApp or Instagram connect you directly with Suga World Gift Store to
              confirm availability, gift wrapping, and payment manually.
            </p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 sm:mt-20 pt-12 border-t border-[#E8DDD2] dark:border-white/10">
          <div className="flex items-center justify-between mb-7">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F1A1C] dark:text-[#F7F0E6]">
              More in{' '}
              <span className="text-[#5A0B16] dark:text-[#EBD08B] italic font-normal">
                {categoryName}
              </span>
            </h2>
            <Link
              to={`/products?category=${encodeURIComponent(product.categoryId)}`}
              className="text-sm font-semibold text-[#5A0B16] dark:text-[#EBD08B] hover:underline"
            >
              View all
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} categoryLabel={categoryName} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
