import { Link } from 'react-router-dom';
import { Heart, Gift, Sparkles, MessageCircle, Instagram, ArrowRight } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { useStore } from '../context/StoreContext';
import { normalizeExternalUrl } from '../utils/format';
import { buildWhatsAppInquiryUrl } from '../utils/whatsapp';

export default function AboutPage() {
  const { settings } = useStore();
  const instagramHref = normalizeExternalUrl(settings.instagramUrl || STORE_CONFIG.instagramUrl);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      <section className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E5D6C9] glass-card px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-[#5A0B16] font-semibold">
            <Heart className="w-3.5 h-3.5 text-[#B85A4E]" />
            About Suga World Gift Store
          </span>

          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1F1A1C] leading-tight">
            Little Things.{' '}
            <span className="text-[#5A0B16] italic font-normal">Big Smiles.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#6E6264] leading-relaxed">
            Suga World Gift Store was created to make online gift shopping simple, personal, and
            trustworthy. Whether you are shopping for a birthday, anniversary, festival, housewarming,
            or a spontaneous surprise, we help you find thoughtful keepsakes without the clutter.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full bg-[#5A0B16] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#74101E] transition-colors"
            >
              Browse Gifts
              <ArrowRight className="w-4 h-4" />
            </Link>
            {instagramHref && (
              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#DFD2C5] glass-card px-6 py-3.5 text-sm font-semibold text-[#1F1A1C] hover:border-[#5A0B16] hover:text-[#5A0B16] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#5A0B16]" />
                Instagram Posts
              </a>
            )}
            <a
              href={buildWhatsAppInquiryUrl({ whatsappNumber: settings.whatsappNumber })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#DFD2C5] glass-soft px-6 py-3.5 text-sm font-semibold text-[#1F1A1C] hover:border-[#5A0B16] hover:text-[#5A0B16] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#5A0B16]" />
              WhatsApp Us
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center">
          <div className="rounded-3xl border border-[#EAE0D5] glass-card p-5 shadow-lg">
            <img
              src={STORE_CONFIG.logoPath}
              alt="Suga World Logo"
              className="w-64 h-64 sm:w-72 sm:h-72 rounded-2xl object-cover"
            />
          </div>
        </div>
      </section>

      <section className="grid sm:grid-cols-3 gap-6">
        {[
          {
            icon: Gift,
            title: 'Six Curated Departments',
            text: 'From plush teddy bears and decorative showpieces to kitchen & home accessories, bracelets, necklaces, and unique gift articles.',
          },
          {
            icon: Sparkles,
            title: 'Genuine Product Details',
            text: 'Every item listed on our website displays real product photos and actual prices supplied directly by our store owner.',
          },
          {
            icon: MessageCircle,
            title: 'Human-First Ordering',
            text: 'Order one item or several items together on WhatsApp or Instagram DM and confirm every detail personally before you pay.',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="rounded-2xl border border-[#EAE0D5] glass-card p-7 space-y-3 shadow-2xs"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F6E4E1] text-[#5A0B16]">
                <Icon className="w-5 h-5" />
              </div>
              <h2 className="font-serif text-xl font-semibold text-[#1F1A1C]">{card.title}</h2>
              <p className="text-sm text-[#6E6264] leading-relaxed">{card.text}</p>
            </div>
          );
        })}
      </section>
    </div>
  );
}
