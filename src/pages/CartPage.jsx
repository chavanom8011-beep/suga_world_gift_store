import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  Instagram,
  ArrowRight,
  ImageOff,
  Info,
  Check,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { STORE_CONFIG } from '../config/storeConfig';
import { formatPrice, normalizeExternalUrl } from '../utils/format';
import { buildOrderSummaryText, buildWhatsAppOrderUrl } from '../utils/whatsapp';

export default function CartPage() {
  const { items, totalItems, totalAmount, updateQuantity, removeFromCart, clearCart } = useCart();
  const { settings } = useStore();
  const [customerName, setCustomerName] = useState('');
  const [customerNote, setCustomerNote] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [copiedForInsta, setCopiedForInsta] = useState(false);

  const whatsappUrl = buildWhatsAppOrderUrl({
    items,
    total: totalAmount,
    whatsappNumber: settings.whatsappNumber,
    customerName,
    customerNote,
  });
  const instagramHref = normalizeExternalUrl(settings.instagramUrl || STORE_CONFIG.instagramUrl);

  async function handleOrderViaInstagram() {
    const text = buildOrderSummaryText({
      items,
      total: totalAmount,
      customerName,
      customerNote,
    });
    try {
      await navigator.clipboard?.writeText(text);
      setCopiedForInsta(true);
      setTimeout(() => setCopiedForInsta(false), 5000);
    } catch {
      // ignore clipboard errors
    }
    if (instagramHref) {
      window.open(instagramHref, '_blank', 'noopener,noreferrer');
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F6E4E1] text-[#5A0B16]">
          <ShoppingBag className="w-7 h-7" />
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F1A1C]">
          Your Shopping Cart is Empty
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#6E6264] max-w-md mx-auto">
          Browse our gift categories and add your favorite soft toys, showpieces, home items, or
          jewellery to order on WhatsApp or Instagram.
        </p>
        <Link
          to="/products"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#5A0B16] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#74101E] transition-colors"
        >
          Explore Gifts
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E8DDD2] pb-6">
        <div>
          <span className="text-xs uppercase tracking-[0.18em] text-[#B85A4E] font-semibold">
            Review Your Selection
          </span>
          <h1 className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold text-[#1F1A1C]">
            Shopping Cart ({totalItems} {totalItems === 1 ? 'item' : 'items'})
          </h1>
        </div>

        <button
          type="button"
          onClick={clearCart}
          className="self-start sm:self-auto text-xs sm:text-sm text-[#B85A4E] hover:text-[#5A0B16] font-medium transition-colors cursor-pointer"
        >
          Clear Cart
        </button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Cart Items List */}
        <div className="lg:col-span-7 space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row gap-4 rounded-2xl border border-[#EAE0D5] glass-card p-4 sm:p-5 shadow-2xs"
            >
              <Link
                to={`/product/${item.id}`}
                className="h-28 w-full sm:w-28 shrink-0 overflow-hidden rounded-xl glass-soft border border-[#EAE0D5]"
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-[#8A7770]">
                    <ImageOff className="w-6 h-6" />
                  </div>
                )}
              </Link>

              <div className="flex-1 flex flex-col justify-between gap-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link
                      to={`/product/${item.id}`}
                      className="font-serif text-lg sm:text-xl font-medium text-[#1F1A1C] hover:text-[#5A0B16] transition-colors"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-0.5 text-xs font-mono text-[#8A7770]">
                      Product ID: {item.sku || item.id}
                    </p>
                    <p className="mt-1 text-sm text-[#6E6264]">
                      Unit Price:{' '}
                      <span className="text-[#1F1A1C] font-medium">{formatPrice(item.price)}</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="rounded-full p-2 text-[#8A7770] hover:text-[#B85A4E] hover:bg-[#FAF6F0] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#F2EAE1]">
                  <div className="inline-flex items-center rounded-full border border-[#DFD2C5] glass-soft">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      aria-label="Decrease quantity"
                      className="p-2.5 text-[#1F1A1C] hover:text-[#5A0B16] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-4 text-sm font-semibold text-[#1F1A1C]">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label="Increase quantity"
                      className="p-2.5 text-[#1F1A1C] hover:text-[#5A0B16] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="font-serif text-xl font-semibold text-[#1F1A1C]">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary & WhatsApp / Instagram Checkout */}
        <div className="lg:col-span-5 rounded-3xl border border-[#EAE0D5] glass-card p-6 sm:p-7 space-y-5 shadow-sm lg:sticky lg:top-28">
          <h2 className="font-serif text-2xl font-semibold text-[#1F1A1C]">Order Summary</h2>

          <div className="space-y-2.5 text-sm border-b border-[#F2EAE1] pb-4">
            <div className="flex justify-between text-[#6E6264]">
              <span>Items ({totalItems})</span>
              <span className="text-[#1F1A1C] font-medium">{formatPrice(totalAmount)}</span>
            </div>
            <div className="flex justify-between text-[#6E6264]">
              <span>WhatsApp Desk</span>
              <span className="text-[#5A0B16] font-medium">+{settings.whatsappNumber}</span>
            </div>
            {instagramHref && (
              <div className="flex justify-between text-[#6E6264]">
                <span>Instagram DM</span>
                <span className="text-[#5A0B16] font-medium">{STORE_CONFIG.instagramHandle}</span>
              </div>
            )}
          </div>

          <div className="flex items-baseline justify-between">
            <span className="text-base font-medium text-[#1F1A1C]">Total Amount</span>
            <span className="font-serif text-3xl font-semibold text-[#5A0B16]">
              {formatPrice(totalAmount)}
            </span>
          </div>

          <div className="space-y-3 pt-1">
            <div>
              <label
                htmlFor="customerName"
                className="block text-xs uppercase tracking-[0.14em] text-[#6E6264] mb-1.5"
              >
                Your Name (Optional)
              </label>
              <input
                id="customerName"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g., Priya Sharma"
                className="w-full rounded-xl border border-[#DFD2C5] glass-soft px-4 py-2.5 text-sm text-[#1F1A1C] placeholder:text-[#8A7770] focus:outline-none focus:border-[#5A0B16]"
              />
            </div>

            <div>
              <label
                htmlFor="customerNote"
                className="block text-xs uppercase tracking-[0.14em] text-[#6E6264] mb-1.5"
              >
                Gift Note / Delivery Address Note (Optional)
              </label>
              <textarea
                id="customerNote"
                rows={2}
                value={customerNote}
                onChange={(e) => setCustomerNote(e.target.value)}
                placeholder="Any gift wrapping request, occasion note, or city..."
                className="w-full rounded-xl border border-[#DFD2C5] glass-soft px-4 py-2.5 text-sm text-[#1F1A1C] placeholder:text-[#8A7770] focus:outline-none focus:border-[#5A0B16]"
              />
            </div>
          </div>

          {copiedForInsta && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs text-emerald-800 flex items-center gap-2">
              <Check className="w-4 h-4 shrink-0" />
              Order copied! Paste it into our Instagram DM chat to send your order.
            </div>
          )}

          <div className="space-y-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#5A0B16] px-6 py-4 text-sm font-semibold text-white hover:bg-[#74101E] transition-colors shadow-sm"
            >
              <MessageCircle className="w-5 h-5" />
              Order on WhatsApp
            </a>

            {instagramHref && (
              <button
                type="button"
                onClick={handleOrderViaInstagram}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#DFD2C5] bg-[#FBF2F0] px-6 py-3.5 text-sm font-semibold text-[#5A0B16] hover:bg-[#F6E4E1] transition-colors cursor-pointer"
              >
                <Instagram className="w-5 h-5" />
                Copy Order &amp; DM on Instagram
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowPreview((p) => !p)}
            className="w-full text-center text-xs text-[#5A0B16] font-medium hover:underline cursor-pointer"
          >
            {showPreview ? 'Hide Order Message Preview' : 'Preview Itemized Order Message'}
          </button>

          {showPreview && (
            <pre className="rounded-xl border border-[#EAE0D5] glass-soft p-3.5 text-xs text-[#4A3F42] whitespace-pre-wrap font-sans leading-relaxed">
              {buildOrderSummaryText({
                items,
                total: totalAmount,
                customerName,
                customerNote,
              })}
            </pre>
          )}

          <div className="rounded-2xl border border-[#EAD9D4] bg-[#FBF5F2] p-3.5 flex gap-2.5 text-xs text-[#6E6264] leading-relaxed">
            <Info className="w-4 h-4 text-[#5A0B16] shrink-0 mt-0.5" />
            <p>
              <strong className="text-[#1F1A1C]">Manual Confirmation:</strong> Sending your order on
              WhatsApp or Instagram lets you confirm stock availability, delivery details, and
              payment directly with the Suga World store owner.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
