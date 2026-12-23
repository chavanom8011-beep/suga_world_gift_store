import { Link } from 'react-router-dom';
import { Instagram, MessageCircle, ShieldCheck, Heart } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { useStore } from '../context/StoreContext';
import { normalizeExternalUrl } from '../utils/format';
import { buildWhatsAppInquiryUrl } from '../utils/whatsapp';

export default function Footer() {
  const { categories, settings } = useStore();
  const instagramHref = normalizeExternalUrl(settings.instagramUrl || STORE_CONFIG.instagramUrl);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E8DDD2] dark:border-[#D9B15F]/20 bg-[#F2EAE1]/65 dark:bg-[#070506] text-[#5A4E50] dark:text-[#B6A89E] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3.5 group">
              <img
                src={STORE_CONFIG.logoPath}
                alt="Suga World Gift Store"
                className="h-12 w-12 rounded-xl object-cover border border-[#DFD2C5] dark:border-[#D9B15F]/40 shadow-2xs"
              />
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#1F1A1C] dark:text-[#F7F0E6]">
                  Suga World Gift Store
                </h3>
                <p className="text-xs uppercase tracking-[0.18em] text-[#5A0B16] dark:text-[#D9B15F] font-medium">
                  Little Things. Big Smiles.
                </p>
              </div>
            </Link>

            <p className="text-sm leading-relaxed max-w-sm text-[#6E6264] dark:text-[#B6A89E]">
              Thoughtfully curated gifts for teenagers, friends, couples, and families. Browse
              gifts online and order easily via WhatsApp or Instagram DM.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {instagramHref && (
                <a
                  href={instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Suga World Instagram"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-[#DFD2C5] dark:border-[#D9B15F]/30 glass-card px-4 text-xs font-semibold text-[#1F1A1C] dark:text-[#EBD08B] hover:border-[#5A0B16] hover:text-[#5A0B16] dark:hover:bg-[#D9B15F] dark:hover:text-[#0A0809] transition-colors shadow-2xs"
                >
                  <Instagram className="w-4 h-4 text-[#5A0B16] dark:text-current" />
                  {STORE_CONFIG.instagramHandle}
                </a>
              )}

              <a
                href={buildWhatsAppInquiryUrl({ whatsappNumber: settings.whatsappNumber })}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DFD2C5] dark:border-[#D9B15F]/30 glass-card text-[#1F1A1C] dark:text-[#EBD08B] hover:border-[#5A0B16] hover:text-[#5A0B16] dark:hover:bg-[#D9B15F] dark:hover:text-[#0A0809] transition-colors shadow-2xs"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif text-base font-semibold text-[#1F1A1C] dark:text-[#F7F0E6]">
              Shop
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/products"
                  className="hover:text-[#5A0B16] dark:hover:text-[#EBD08B] transition-colors"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  to="/categories"
                  className="hover:text-[#5A0B16] dark:hover:text-[#EBD08B] transition-colors"
                >
                  Gift Categories
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="hover:text-[#5A0B16] dark:hover:text-[#EBD08B] transition-colors"
                >
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 hover:text-[#5A0B16] dark:hover:text-[#EBD08B] transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#5A0B16] dark:text-[#D9B15F]" />
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-base font-semibold text-[#1F1A1C] dark:text-[#F7F0E6]">
              Categories
            </h4>
            <ul className="space-y-2.5 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/products?category=${encodeURIComponent(cat.id)}`}
                    className="hover:text-[#5A0B16] dark:hover:text-[#EBD08B] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-base font-semibold text-[#1F1A1C] dark:text-[#F7F0E6]">
              Support &amp; Store
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/about"
                  className="hover:text-[#5A0B16] dark:hover:text-[#EBD08B] transition-colors"
                >
                  About Suga World
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#5A0B16] dark:hover:text-[#EBD08B] transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href={buildWhatsAppInquiryUrl({ whatsappNumber: settings.whatsappNumber })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#5A0B16] dark:hover:text-[#EBD08B] transition-colors"
                >
                  WhatsApp: +{settings.whatsappNumber}
                </a>
              </li>
              {instagramHref && (
                <li>
                  <a
                    href={instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#5A0B16] dark:hover:text-[#EBD08B] transition-colors"
                  >
                    Instagram: {STORE_CONFIG.instagramHandle}
                  </a>
                </li>
              )}
              <li className="text-xs text-[#6E6264] dark:text-[#B6A89E]/75 pt-1 leading-relaxed">
                Orders are confirmed manually via WhatsApp or Instagram DM with the store owner.
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#E0D4C7] dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6E6264] dark:text-[#B6A89E]/75">
          <p>© {currentYear} Suga World Gift Store. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            Thoughtfully Wrapped{' '}
            <Heart className="w-3 h-3 text-[#5A0B16] dark:text-[#D9B15F] fill-[#5A0B16] dark:fill-[#D9B15F]" />{' '}
            Little Things. Big Smiles.
          </p>
        </div>
      </div>
    </footer>
  );
}
