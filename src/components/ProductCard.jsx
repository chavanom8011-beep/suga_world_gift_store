import { Link } from 'react-router-dom';
import { ShoppingBag, Sparkles, Eye, ImageOff } from 'lucide-react';
import { formatPrice } from '../utils/format';
import { useCart } from '../context/CartContext';
import LikeButton, { useLikedProducts } from './LikeButton';

export default function ProductCard({ product, categoryLabel }) {
  const { addToCart } = useCart();
  const { isLiked, toggleLike } = useLikedProducts();
  const primaryImage = product.images?.[0];
  const displayCategory = categoryLabel || product.categoryName || 'Gift Item';

  return (
    <article className="group flex flex-col rounded-2xl glass-card border border-[#EAE0D5] dark:border-[#D9B15F]/15 hover:border-[#C26356]/55 dark:hover:border-[#D9B15F]/45 transition-all duration-300 overflow-hidden shadow-[0_8px_28px_-14px_rgba(31,26,28,0.12)] dark:shadow-[0_14px_40px_-20px_rgba(0,0,0,0.85)]">
      <div className="relative aspect-[4/5] w-full overflow-hidden glass-soft">
        <Link
          to={`/product/${product.id}`}
          className="absolute inset-0 block"
          aria-label={`View ${product.name}`}
        >
        {primaryImage ? (
          <img
            src={primaryImage}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full flex flex-col items-center justify-center gap-2 text-[#8A7770] dark:text-[#B6A89E]/70 px-4 text-center glass-soft">
            <ImageOff className="w-8 h-8 text-[#B85A4E]/50 dark:text-[#D9B15F]/50" />
            <span className="text-xs tracking-wide uppercase">Image Coming Soon</span>
          </div>
        )}

        <div className="hidden dark:block absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0A0809]/75 via-[#0A0809]/20 to-transparent pointer-events-none" />

        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          {product.featured ? (
            <span className="inline-flex items-center gap-1 rounded-full glass-pill border border-[#E2D4C6] dark:border-[#D9B15F]/40 px-2.5 py-1 text-[11px] font-semibold text-[#5A0B16] dark:text-[#EBD08B] shadow-xs">
              <Sparkles className="w-3 h-3 text-[#B98732] dark:text-[#D9B15F]" />
              Featured
            </span>
          ) : (
            <span />
          )}

          {!product.inStock && (
            <span className="inline-flex items-center rounded-full bg-[#1F1A1C]/85 dark:bg-[#0A0809]/85 border border-transparent dark:border-white/15 px-2.5 py-1 text-[11px] font-medium text-white dark:text-[#C98276] backdrop-blur-xs">
              Out of Stock
            </span>
          )}
        </div>

        </Link>

        {/* Like heart overlay — sibling of the Link so clicks never navigate */}
        <div className="absolute top-2 right-2 z-30 flex items-center justify-center rounded-full glass-pill shadow-xs">
          <LikeButton
            productId={product.id}
            checked={isLiked(product.id)}
            onChange={() => toggleLike(product.id)}
            title={isLiked(product.id) ? `Unlike ${product.name}` : `Like ${product.name}`}
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <span className="text-[11px] uppercase tracking-[0.14em] text-[#B85A4E] dark:text-[#D9B15F]/85 font-semibold">
          {displayCategory}
        </span>

        <Link
          to={`/product/${product.id}`}
          className="mt-1.5 font-serif text-lg sm:text-xl font-medium text-[#1F1A1C] dark:text-[#F7F0E6] group-hover:text-[#5A0B16] dark:group-hover:text-[#EBD08B] transition-colors line-clamp-2 leading-snug"
        >
          {product.name}
        </Link>

        <div className="mt-2 flex items-baseline justify-between gap-2">
          <p className="text-lg font-semibold text-[#1F1A1C] dark:text-[#EBD08B]">
            {formatPrice(product.price)}
          </p>
          <span className="text-[11px] text-[#8A7770] dark:text-[#B6A89E]/75 font-mono">
            ID: {product.sku || product.id.slice(0, 6).toUpperCase()}
          </span>
        </div>

        <div className="mt-4 pt-3 border-t border-[#F2EAE1] dark:border-white/5 flex items-center gap-2">
          <button
            type="button"
            disabled={!product.inStock}
            onClick={() =>
              addToCart({
                ...product,
                categoryName: displayCategory,
              })
            }
            className={`flex-1 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all min-h-[42px] ${
              product.inStock
                ? 'bg-[#5A0B16] dark:bg-[#D9B15F] text-white dark:text-[#0A0809] hover:bg-[#74101E] dark:hover:bg-[#EBD08B] active:scale-[0.98] cursor-pointer shadow-xs'
                : 'bg-[#F2EAE1] dark:bg-[#1B1517] text-[#8A7770] dark:text-[#B6A89E]/50 cursor-not-allowed'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            {product.inStock ? 'Add to Cart' : 'Unavailable'}
          </button>

          <Link
            to={`/product/${product.id}`}
            aria-label={`View details for ${product.name}`}
            className="inline-flex items-center justify-center rounded-full border border-[#E2D4C6] dark:border-[#D9B15F]/25 glass-soft hover:border-[#5A0B16] dark:hover:border-[#D9B15F]/60 hover:text-[#5A0B16] dark:hover:text-[#EBD08B] text-[#1F1A1C] dark:text-[#F7F0E6] p-2.5 min-w-[42px] min-h-[42px] transition-colors"
          >
            <Eye className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
