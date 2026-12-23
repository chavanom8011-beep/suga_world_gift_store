import { Link } from 'react-router-dom';
import { Gift, MessageCircle, Instagram, ShieldCheck } from 'lucide-react';
import { buildWhatsAppInquiryUrl } from '../utils/whatsapp';
import { normalizeExternalUrl } from '../utils/format';
import { STORE_CONFIG } from '../config/storeConfig';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';

export default function EmptyCatalogState({
  title = 'Collection Being Curated',
  description = 'No products have been published in this section yet. Actual products, real photos, and prices are added directly by the store owner.',
  categoryName = '',
  showClearFilter = false,
  onClearFilter,
}) {
  const { settings } = useStore();
  const { isAdmin } = useAuth();

  const instagramHref = normalizeExternalUrl(settings.instagramUrl || STORE_CONFIG.instagramUrl);

  const inquiryMsg = categoryName
    ? `Hello Suga World Gift Store! I am looking for gifts in the "${categoryName}" category. Could you share available options?`
    : `Hello Suga World Gift Store! Could you share your currently available gifts and prices?`;

  return (
    <div className="rounded-3xl border border-dashed border-[#D8C7B8] dark:border-[#D9B15F]/30 glass-card dark:bg-gradient-to-b dark:from-[#161013] dark:to-[#0F0B0D] px-6 py-12 sm:px-10 sm:py-16 text-center max-w-3xl mx-auto shadow-2xs">
      <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F6E4E1] dark:bg-[#4E060F]/70 border border-transparent dark:border-[#D9B15F]/35 text-[#5A0B16] dark:text-[#EBD08B]">
        <Gift className="w-7 h-7" />
      </div>

      <span className="inline-block rounded-full glass-soft border border-[#E8DDD2] dark:border-[#D9B15F]/25 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[#8A7770] dark:text-[#D9B15F] font-medium">
        Storefront Placeholder
      </span>

      <h3 className="mt-4 font-serif text-2xl sm:text-3xl font-semibold text-[#1F1A1C] dark:text-[#F7F0E6]">
        {title}
      </h3>

      <p className="mt-3 text-sm sm:text-base text-[#6E6264] dark:text-[#B6A89E] max-w-xl mx-auto leading-relaxed">
        {description}
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        {showClearFilter && onClearFilter && (
          <button
            type="button"
            onClick={onClearFilter}
            className="inline-flex items-center justify-center rounded-full border border-[#DFD2C5] dark:border-[#D9B15F]/35 glass-soft px-6 py-3 text-sm font-medium text-[#1F1A1C] dark:text-[#F7F0E6] hover:border-[#5A0B16] dark:hover:border-[#D9B15F] hover:text-[#5A0B16] dark:hover:text-[#EBD08B] transition-colors cursor-pointer"
          >
            View All Categories
          </button>
        )}

        <a
          href={buildWhatsAppInquiryUrl({
            message: inquiryMsg,
            whatsappNumber: settings.whatsappNumber,
          })}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#5A0B16] dark:bg-[#D9B15F] px-6 py-3 text-sm font-semibold text-white dark:text-[#0A0809] hover:bg-[#74101E] dark:hover:bg-[#EBD08B] transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          Ask on WhatsApp
        </a>

        {instagramHref && (
          <a
            href={instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#DFD2C5] dark:border-[#D9B15F]/35 glass-card dark:bg-[#1B1517] px-6 py-3 text-sm font-semibold text-[#1F1A1C] dark:text-[#F7F0E6] hover:border-[#5A0B16] dark:hover:border-[#D9B15F] hover:text-[#5A0B16] dark:hover:text-[#EBD08B] transition-colors"
          >
            <Instagram className="w-4 h-4 text-[#5A0B16] dark:text-[#D9B15F]" />
            Check Instagram Posts
          </a>
        )}

        {isAdmin && (
          <Link
            to="/admin"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#5A0B16]/25 dark:border-[#D9B15F]/35 bg-[#F6E4E1] dark:bg-[#4E060F]/60 px-6 py-3 text-sm font-semibold text-[#5A0B16] dark:text-[#EBD08B] hover:bg-[#EED5D1] dark:hover:bg-[#4E060F] transition-colors"
          >
            <ShieldCheck className="w-4 h-4" />
            Add Products in Admin
          </Link>
        )}
      </div>
    </div>
  );
}
