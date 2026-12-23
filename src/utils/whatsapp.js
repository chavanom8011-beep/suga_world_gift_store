import { STORE_CONFIG } from '../config/storeConfig.js';
import { formatPrice } from './format.js';

export function buildOrderSummaryText({
  items = [],
  total = 0,
  currencySymbol = STORE_CONFIG.currencySymbol,
  customerName = '',
  customerNote = '',
}) {
  const lines = [
    `Hello *${STORE_CONFIG.storeName}*!`,
    `I would like to inquire and place an order for the following gift(s):`,
    '',
  ];

  items.forEach((item, index) => {
    const unitPrice = Number(item.price) || 0;
    const qty = Number(item.quantity) || 1;
    const subtotal = unitPrice * qty;
    const productId = item.sku || item.id || 'N/A';

    lines.push(`${index + 1}. *${item.name}*`);
    lines.push(`   • Product ID: ${productId}`);
    lines.push(`   • Price: ${formatPrice(unitPrice, currencySymbol)}`);
    lines.push(`   • Quantity: ${qty}`);
    lines.push(`   • Subtotal: ${formatPrice(subtotal, currencySymbol)}`);
    lines.push('');
  });

  lines.push(`*Total Amount: ${formatPrice(total, currencySymbol)}*`);

  if (customerName.trim()) {
    lines.push(`Customer Name: ${customerName.trim()}`);
  }
  if (customerNote.trim()) {
    lines.push(`Gift / Delivery Note: ${customerNote.trim()}`);
  }

  lines.push('');
  lines.push('Please confirm product availability, delivery details, and payment instructions.');

  return lines.join('\n');
}

export function buildWhatsAppOrderUrl({
  items = [],
  total = 0,
  whatsappNumber = STORE_CONFIG.whatsappNumber,
  currencySymbol = STORE_CONFIG.currencySymbol,
  customerName = '',
  customerNote = '',
}) {
  const cleanNumber = String(whatsappNumber || STORE_CONFIG.whatsappNumber).replace(/\D/g, '');
  const message = buildOrderSummaryText({
    items,
    total,
    currencySymbol,
    customerName,
    customerNote,
  });

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppInquiryUrl({
  message = `Hello Suga World Gift Store! I have a question about your gifts.`,
  whatsappNumber = STORE_CONFIG.whatsappNumber,
} = {}) {
  const cleanNumber = String(whatsappNumber || STORE_CONFIG.whatsappNumber).replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
