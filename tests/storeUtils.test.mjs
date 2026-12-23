import test from 'node:test';
import assert from 'node:assert/strict';
import { formatPrice, slugify, normalizeExternalUrl } from '../src/utils/format.js';
import {
  buildOrderSummaryText,
  buildWhatsAppOrderUrl,
  buildWhatsAppInquiryUrl,
} from '../src/utils/whatsapp.js';
import { DEFAULT_CATEGORIES, STORE_CONFIG } from '../src/config/storeConfig.js';

test('DEFAULT_CATEGORIES includes all 6 required gift categories', () => {
  assert.equal(DEFAULT_CATEGORIES.length, 6);
  const names = DEFAULT_CATEGORIES.map((c) => c.name);
  assert.deepEqual(names, [
    'Soft Toys & Teddy Bears',
    'Showpieces & Artifacts',
    'Kitchen & Home Products',
    'Bracelets & Accessories',
    'Necklaces',
    'Other Gifts',
  ]);
});

test('STORE_CONFIG uses correct WhatsApp number and official Instagram URL', () => {
  assert.equal(STORE_CONFIG.whatsappNumber, '917043832575');
  assert.equal(
    STORE_CONFIG.instagramUrl,
    'https://www.instagram.com/sugagiftstore.a1?knvt=c2g2Z3Bub2tzbXMy'
  );
  assert.equal(STORE_CONFIG.instagramHandle, '@sugagiftstore.a1');
  assert.equal(STORE_CONFIG.storeName, 'Suga World Gift Store');
  assert.equal(STORE_CONFIG.tagline, 'Little Things. Big Smiles.');
});

test('formatPrice formats INR values cleanly', () => {
  assert.equal(formatPrice(499), '₹499');
  assert.equal(formatPrice(1299), '₹1,299');
  assert.equal(formatPrice(-10), '₹0');
});

test('slugify and normalizeExternalUrl handle edge cases', () => {
  assert.equal(slugify('Soft Toys & Teddy Bears'), 'soft-toys-teddy-bears');
  assert.equal(normalizeExternalUrl('instagram.com/sugaworld'), 'https://instagram.com/sugaworld');
  assert.equal(normalizeExternalUrl(''), '');
});

test('buildWhatsAppOrderUrl encodes multi-product details and total properly', () => {
  const url = buildWhatsAppOrderUrl({
    items: [
      { id: 'p1', sku: 'SW-01', name: 'Velvet Teddy', price: 500, quantity: 2 },
      { id: 'p2', sku: 'SW-02', name: 'Pearl Necklace', price: 750, quantity: 1 },
    ],
    total: 1750,
    customerName: 'Aarav',
    customerNote: 'Gift wrap please',
  });

  assert.ok(url.startsWith('https://wa.me/917043832575?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /Velvet Teddy/);
  assert.match(decoded, /Product ID: SW-01/);
  assert.match(decoded, /Quantity: 2/);
  assert.match(decoded, /Pearl Necklace/);
  assert.match(decoded, /Total Amount: ₹1,750/);
  assert.match(decoded, /Customer Name: Aarav/);
  assert.match(decoded, /Gift \/ Delivery Note: Gift wrap please/);
});

test('buildWhatsAppInquiryUrl points to configured WhatsApp number', () => {
  const url = buildWhatsAppInquiryUrl({ message: 'Hi Suga World!' });
  assert.equal(url, 'https://wa.me/917043832575?text=Hi%20Suga%20World!');
});
