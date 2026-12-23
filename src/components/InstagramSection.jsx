import { Instagram, ExternalLink, MessageCircle, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STORE_CONFIG } from '../config/storeConfig';
import { normalizeExternalUrl } from '../utils/format';
import { buildWhatsAppInquiryUrl } from '../utils/whatsapp';

export default function InstagramSection() {
  const { settings } = useStore();
  const instagramHref = normalizeExternalUrl(settings.instagramUrl || STORE_CONFIG.instagramUrl);

  return (
    <section className="py-14 sm:py-18 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="relative overflow-hidden rounded-3xl border border-[#EAE0D5] dark:border-[#D9B15F]/25 bg-gradient-to-br from-[#FBF2F0] via-white to-[#F4ECE4] dark:from-[#2C050B] dark:via-[#170C10] dark:to-[#0E0A0B] p-7 sm:p-12 lg:p-14 shadow-[0_18px_50px_-24px_rgba(90,11,22,0.16)] dark:shadow-none">
        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full glass-pill dark:border dark:border-[#D9B15F]/35 px-3.5 py-1.5 text-xs uppercase tracking-[0.16em] text-[#5A0B16] dark:text-[#EBD08B] font-semibold">
              <Instagram className="w-3.5 h-3.5" />
              Follow &amp; Order on Instagram
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#1F1A1C] dark:text-[#F7F0E6] leading-tight">
              Check Out Our Latest Posts &amp; Order via{' '}
              <span className="text-[#5A0B16] dark:text-[#EBD08B] italic font-normal">
                Instagram DM
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#6E6264] dark:text-[#B6A89E] max-w-2xl leading-relaxed">
              Visit{' '}
              <strong className="text-[#1F1A1C] dark:text-[#F7F0E6]">
                {STORE_CONFIG.instagramHandle}
              </strong>{' '}
              on Instagram to see real gift photos, reels, new arrivals, and message us directly to
              place your order in seconds.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#5A0B16] dark:bg-[#D9B15F] px-6 py-3.5 text-sm font-semibold text-white dark:text-[#0A0809] hover:bg-[#74101E] dark:hover:bg-[#EBD08B] transition-colors shadow-sm"
              >
                <Instagram className="w-4 h-4" />
                Check Posts &amp; Order on Instagram
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={buildWhatsAppInquiryUrl({
                  message:
                    'Hello Suga World Gift Store! I saw your website and would like to inquire about a gift.',
                  whatsappNumber: settings.whatsappNumber,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#DFD2C5] dark:border-white/15 glass-soft px-5 py-3.5 text-sm font-medium text-[#1F1A1C] dark:text-[#F7F0E6] hover:border-[#5A0B16] dark:hover:border-[#D9B15F]/45 hover:text-[#5A0B16] dark:hover:text-[#EBD08B] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#5A0B16] dark:text-[#D9B15F]" />
                Order on WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <a
              href={instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl border border-[#EAE0D5] dark:border-[#D9B15F]/20 glass-card p-6 shadow-sm hover:border-[#5A0B16]/40 dark:hover:border-[#D9B15F]/50 transition-all space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <img
                    src={STORE_CONFIG.logoPath}
                    alt="Suga World Gift Store"
                    className="h-14 w-14 rounded-xl object-cover border border-[#E2D4C6] dark:border-[#D9B15F]/35"
                  />
                  <div>
                    <p className="font-serif text-lg font-semibold text-[#1F1A1C] dark:text-[#F7F0E6]">
                      Suga World Gift Store
                    </p>
                    <p className="text-xs font-medium text-[#5A0B16] dark:text-[#D9B15F]">
                      {STORE_CONFIG.instagramHandle}
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#8A7770] dark:text-[#D9B15F]" />
              </div>

              <div className="grid grid-cols-3 gap-2.5 pt-1">
                {['New Posts', 'Gift Reels', 'DM Orders'].map((label) => (
                  <div
                    key={label}
                    className="aspect-square rounded-xl border border-[#F0E6DC] dark:border-[#D9B15F]/15 glass-soft flex flex-col items-center justify-center p-2 text-center"
                  >
                    <Sparkles className="w-4 h-4 text-[#B85A4E] dark:text-[#D9B15F]/75 mb-1.5" />
                    <span className="text-[11px] text-[#5A4E50] dark:text-[#B6A89E] font-medium leading-tight">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-xs text-[#6E6264] dark:text-[#B6A89E]/85 leading-relaxed">
                Tap here to open our official Instagram page, browse posts, or send us a quick DM
                for any gift.
              </p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
