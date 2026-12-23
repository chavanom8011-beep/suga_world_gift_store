import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  MessageCircle,
  Instagram,
  ArrowRight,
  ImageOff,
  Check,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { STORE_CONFIG } from '../config/storeConfig';
import { formatPrice, normalizeExternalUrl } from '../utils/format';
import { buildOrderSummaryText, buildWhatsAppOrderUrl } from '../utils/whatsapp';

export default function CartDrawer() {
  const {
    items,
    totalItems,
    totalAmount,
    isDrawerOpen,
    setIsDrawerOpen,
    updateQuantity,
    removeFromCart,
  } = useCart();
  const { settings } = useStore();
  const [copiedForInsta, setCopiedForInsta] = useState(false);

  useEffect(() => {
    if (!isDrawerOpen) return;
    function onKeyDown(e) {
      if (e.key === 'Escape') setIsDrawerOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen, setIsDrawerOpen]);

  if (!isDrawerOpen) return null;

  const whatsappUrl = buildWhatsAppOrderUrl({
    items,
    total: totalAmount,
    whatsappNumber: settings.whatsappNumber,
  });
  const instagramHref = normalizeExternalUrl(settings.instagramUrl || STORE_CONFIG.instagramUrl);

  async function handleOrderViaInstagram() {
    const orderText = buildOrderSummaryText({ items, total: totalAmount });
    try {
      await navigator.clipboard?.writeText(orderText);
      setCopiedForInsta(true);
      setTimeout(() => setCopiedForInsta(false), 4000);
    } catch {
      // Clipboard may be blocked; still open Instagram
    }
    if (instagramHref) {
      window.open(instagramHref, '_blank', 'noopener,noreferrer');
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={() => setIsDrawerOpen(false)}
        className="fixed inset-0 bg-black/40 dark:bg-black/75 backdrop-blur-xs transition-opacity"
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <aside
        aria-label="Shopping Cart Drawer"
        className="relative z-10 flex h-full w-full max-w-md flex-col glass-soft dark:bg-[#0F0B0D] border-l border-[#E8DDD2] dark:border-[#D9B15F]/25 shadow-2xl"
      >
        <div className="flex items-center justify-between px-5 py-4 glass-card border-b border-[#E8DDD2] dark:border-white/10">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#5A0B16] dark:text-[#D9B15F]" />
            <h2 className="font-serif text-xl font-semibold text-[#1F1A1C] dark:text-[#F7F0E6]">
              Your Gift Bag ({totalItems})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsDrawerOpen(false)}
            aria-label="Close cart drawer"
            className="rounded-full p-2 text-[#6E6264] dark:text-[#B6A89E] hover:text-[#1F1A1C] dark:hover:text-[#F7F0E6] hover:bg-[#FAF6F0] dark:hover:bg-white/5 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3.5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F6E4E1] dark:bg-[#1B1517] dark:border dark:border-[#D9B15F]/20 text-[#5A0B16] dark:text-[#D9B15F]">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <p className="font-serif text-xl text-[#1F1A1C] dark:text-[#F7F0E6]">
                Your gift bag is empty
              </p>
              <p className="mt-2 text-sm text-[#6E6264] dark:text-[#B6A89E]">
                Explore our gift categories and add items you would like to order on WhatsApp or
                Instagram.
              </p>
              <Link
                to="/products"
                onClick={() => setIsDrawerOpen(false)}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#5A0B16] dark:bg-[#D9B15F] px-6 py-3 text-sm font-semibold text-white dark:text-[#0A0809] hover:bg-[#74101E] dark:hover:bg-[#EBD08B] transition-colors"
              >
                Explore Gifts
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-3.5 rounded-2xl border border-[#EAE0D5] dark:border-white/10 glass-card dark:bg-[#161013] p-3.5 shadow-2xs"
              >
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl glass-soft border border-[#EAE0D5] dark:border-[#D9B15F]/15">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-[#8A7770] dark:text-[#B6A89E]/50">
                      <ImageOff className="w-5 h-5" />
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      to={`/product/${item.id}`}
                      onClick={() => setIsDrawerOpen(false)}
                      className="font-serif text-base font-medium text-[#1F1A1C] dark:text-[#F7F0E6] hover:text-[#5A0B16] dark:hover:text-[#EBD08B] line-clamp-1"
                    >
                      {item.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="text-[#8A7770] dark:text-[#B6A89E]/70 hover:text-[#B85A4E] dark:hover:text-[#C98276] p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-[11px] font-mono text-[#8A7770] dark:text-[#B6A89E]/75 mt-0.5">
                    ID: {item.sku || item.id}
                  </p>

                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center rounded-full border border-[#DFD2C5] dark:border-[#D9B15F]/25 glass-input">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="p-1.5 text-[#1F1A1C] dark:text-[#F7F0E6] hover:text-[#5A0B16] dark:hover:text-[#EBD08B] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-semibold text-[#1F1A1C] dark:text-[#F7F0E6]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="p-1.5 text-[#1F1A1C] dark:text-[#F7F0E6] hover:text-[#5A0B16] dark:hover:text-[#EBD08B] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-sm font-semibold text-[#1F1A1C] dark:text-[#EBD08B]">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#E8DDD2] dark:border-[#D9B15F]/20 glass-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#6E6264] dark:text-[#B6A89E]">Total Amount</span>
              <span className="font-serif text-2xl font-semibold text-[#1F1A1C] dark:text-[#EBD08B]">
                {formatPrice(totalAmount)}
              </span>
            </div>

            {copiedForInsta && (
              <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-500/40 px-3 py-2 text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" />
                Order summary copied! Paste it in our Instagram DM.
              </div>
            )}

            <div className="grid grid-cols-1 gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5A0B16] dark:bg-[#D9B15F] px-5 py-3 text-sm font-semibold text-white dark:text-[#0A0809] hover:bg-[#74101E] dark:hover:bg-[#EBD08B] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Order on WhatsApp
              </a>

              {instagramHref && (
                <button
                  type="button"
                  onClick={handleOrderViaInstagram}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#DFD2C5] dark:border-[#D9B15F]/30 glass-soft px-5 py-2.5 text-sm font-semibold text-[#1F1A1C] dark:text-[#F7F0E6] hover:border-[#5A0B16] dark:hover:border-[#D9B15F] hover:text-[#5A0B16] dark:hover:text-[#EBD08B] transition-colors cursor-pointer"
                >
                  <Instagram className="w-4 h-4 text-[#5A0B16] dark:text-[#D9B15F]" />
                  Copy Order &amp; DM on Instagram
                </button>
              )}

              <Link
                to="/cart"
                onClick={() => setIsDrawerOpen(false)}
                className="inline-flex w-full items-center justify-center text-xs font-medium text-[#6E6264] dark:text-[#B6A89E] hover:text-[#5A0B16] dark:hover:text-[#EBD08B] py-1.5"
              >
                View Full Cart &amp; Add Gift Note →
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
