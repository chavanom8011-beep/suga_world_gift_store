import { useState } from 'react';
import {
  MessageCircle,
  Instagram,
  Mail,
  MapPin,
  ExternalLink,
  Send,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STORE_CONFIG } from '../config/storeConfig';
import { normalizeExternalUrl } from '../utils/format';
import { buildWhatsAppInquiryUrl } from '../utils/whatsapp';

export default function ContactPage() {
  const { settings } = useStore();
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('Product Inquiry');
  const [message, setMessage] = useState('');

  const instagramHref = normalizeExternalUrl(settings.instagramUrl || STORE_CONFIG.instagramUrl);

  function handleWhatsAppSubmit(e) {
    e.preventDefault();
    const composed = [
      `Hello Suga World Gift Store!`,
      name.trim() ? `Name: ${name.trim()}` : '',
      `Topic: ${topic}`,
      message.trim() ? `Message: ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      buildWhatsAppInquiryUrl({
        message: composed,
        whatsappNumber: settings.whatsappNumber,
      }),
      '_blank',
      'noopener,noreferrer'
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="max-w-2xl">
        <span className="text-xs uppercase tracking-[0.18em] text-[#B85A4E] font-semibold">
          Get in Touch
        </span>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#1F1A1C]">
          Contact <span className="text-[#5A0B16] italic font-normal">Suga World</span>
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#6E6264] leading-relaxed">
          Have a question about a gift, gift wrapping, bulk occasion orders, or delivery? Reach out
          directly on WhatsApp or message us on Instagram.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Left: Direct Channels */}
        <div className="lg:col-span-5 space-y-5">
          {/* Instagram Card */}
          <div
            id="instagram-setup"
            className="rounded-3xl border border-[#EAE0D5] bg-gradient-to-br from-[#FBF2F0] to-white p-6 space-y-4 shadow-xs"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5A0B16] text-white">
              <Instagram className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#1F1A1C]">
                Instagram ({STORE_CONFIG.instagramHandle})
              </h2>
              <p className="mt-1 text-sm text-[#6E6264]">
                Check out our latest gift posts, reels, and message us directly on Instagram to
                place an order.
              </p>
              {instagramHref && (
                <a
                  href={instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#5A0B16] px-5 py-3 text-sm font-semibold text-white hover:bg-[#74101E] transition-colors"
                >
                  Open Instagram &amp; View Posts
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* WhatsApp Card */}
          <div className="rounded-3xl border border-[#EAE0D5] glass-card p-6 space-y-4 shadow-xs">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F6E4E1] text-[#5A0B16]">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#1F1A1C]">
                WhatsApp Store Desk
              </h2>
              <p className="mt-1 text-sm text-[#6E6264]">
                Fastest way to check stock, request extra photos, and confirm your gift order.
              </p>
              <p className="mt-2 font-mono text-sm text-[#5A0B16] font-semibold">
                +{settings.whatsappNumber}
              </p>
            </div>
            <a
              href={buildWhatsAppInquiryUrl({ whatsappNumber: settings.whatsappNumber })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#DFD2C5] glass-soft px-5 py-3 text-sm font-semibold text-[#1F1A1C] hover:border-[#5A0B16] hover:text-[#5A0B16] transition-colors"
            >
              Start WhatsApp Chat
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {(settings.storeEmail || settings.storeAddress) && (
            <div className="rounded-3xl border border-[#EAE0D5] glass-card p-6 space-y-3 text-sm text-[#5A4E50]">
              {settings.storeEmail && (
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#5A0B16] shrink-0" />
                  <span>{settings.storeEmail}</span>
                </div>
              )}
              {settings.storeAddress && (
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#5A0B16] shrink-0 mt-0.5" />
                  <span>{settings.storeAddress}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Send a WhatsApp Inquiry Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleWhatsAppSubmit}
            className="rounded-3xl border border-[#EAE0D5] glass-card p-6 sm:p-8 space-y-5 shadow-xs"
          >
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#1F1A1C]">
                Send a Quick Store Inquiry
              </h2>
              <p className="mt-1 text-sm text-[#6E6264]">
                Fill in your question below and send it directly to our WhatsApp chat.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs uppercase tracking-[0.14em] text-[#6E6264] mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-[#DFD2C5] glass-soft px-4 py-3 text-sm text-[#1F1A1C] placeholder:text-[#8A7770] focus:outline-none focus:border-[#5A0B16]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-xs uppercase tracking-[0.14em] text-[#6E6264] mb-1.5"
                >
                  Inquiry Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-xl border border-[#DFD2C5] glass-soft px-4 py-3 text-sm text-[#1F1A1C] focus:outline-none focus:border-[#5A0B16]"
                >
                  <option value="Product Inquiry">Product Inquiry</option>
                  <option value="Gift Wrapping & Personalization">
                    Gift Wrapping &amp; Personalization
                  </option>
                  <option value="Bulk / Occasion Gifting">Bulk / Occasion Gifting</option>
                  <option value="Delivery & Availability">Delivery &amp; Availability</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs uppercase tracking-[0.14em] text-[#6E6264] mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us what kind of gift you are looking for..."
                className="w-full rounded-xl border border-[#DFD2C5] glass-soft px-4 py-3 text-sm text-[#1F1A1C] placeholder:text-[#8A7770] focus:outline-none focus:border-[#5A0B16]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#5A0B16] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#74101E] transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Send via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
