import { STORE_CONFIG } from '../config/storeConfig.js';

export function formatPrice(amount, currencySymbol = STORE_CONFIG.currencySymbol) {
  const num = Number(amount);
  if (!Number.isFinite(num) || num < 0) {
    return `${currencySymbol}0`;
  }
  const formatted = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: num % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(num);
  return `${currencySymbol}${formatted}`;
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function normalizeExternalUrl(url) {
  const raw = String(url || '').trim();
  if (!raw) return '';
  if (/^https?:\/\//i.test(raw)) return raw;
  return `https://${raw}`;
}
