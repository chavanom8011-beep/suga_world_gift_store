import { DEFAULT_CATEGORIES } from '../config/storeConfig';

/**
 * Local demo catalog. Used when Firebase is not configured, so the storefront
 * can still be browsed, ordered from and tested on localhost.
 *
 * Each item row is: [product name, price in INR, primary image file name].
 * Images live in /public/images/products and were supplied category-wise.
 */
const CATALOG = [
  {
    categoryId: 'soft-toys-teddy-bears',
    imagePrefix: 'soft-toys',
    items: [
      ['White Bunny', 499, '01_White_Bunny.png'],
      ['Baby Penguin', 449, '02_Baby_Penguin.png'],
      ['Baby Panda', 549, '03_Baby_Panda.png'],
      ['Brown Teddy Bear', 699, '04_Brown_Teddy_Bear.png'],
      ['Pastel Octopus', 399, '05_Pastel_Octopus.png'],
      ['White Unicorn', 649, '06_White_Unicorn.png'],
      ['Baby Blue Elephant', 599, '07_Baby_Blue_Elephant.png'],
      ['Yellow Chick', 349, '08_Yellow_Chick.png'],
      ['Spotted Giraffe', 599, '09_Spotted_Giraffe.png'],
      ['Pastel Green Frog', 399, '10_Pastel_Green_Frog.png'],
    ],
  },
  {
    categoryId: 'showpieces-artifacts',
    imagePrefix: 'showpieces',
    items: [
      ['White Reading Figurine', 899, '01_White_Reading_Figurine.png'],
      ['Gold Deer Statue Pair', 1499, '02_Gold_Deer_Statue_Pair.png'],
      ['Vintage Brass Gramophone', 2499, '03_Vintage_Brass_Gramophone.png'],
      ['Gold Ginkgo Leaf Sculpture', 1299, '04_Gold_Ginkgo_Leaf_Sculpture.png'],
      ['Matte Black Reading Figurine', 899, '05_Matte_Black_Reading_Figurine.png'],
      ['White Ceramic Swan Pair', 999, '06_White_Ceramic_Swan_Pair.png'],
      ['Antique Elephant Globe', 1799, '07_Antique_Elephant_Globe.png'],
      ['Brass Hand Bookend', 1199, '08_Brass_Hand_Bookend.png'],
      ['Ceramic Elephant Pair', 899, '09_Ceramic_Elephant_Pair.png'],
      ['Bronze Birds on Branch', 1599, '10_Bronze_Birds_on_Branch.png'],
    ],
  },
  {
    categoryId: 'kitchen-home-products',
    imagePrefix: 'kitchen-home',
    items: [
      ['Ceramic Canister Set (Coffee, Tea & Sugar)', 1199, '01_Ceramic_Canister_Set.png'],
      ['Wooden Spice Rack', 899, '02_Wooden_Spice_Rack.png'],
      ['Sage Green Electric Kettle', 1799, '03_Sage_Green_Electric_Kettle.png'],
      ['Bamboo Chopping Board Set', 699, '04_Bamboo_Chopping_Board_Set.png'],
      ['Glass Pantry Storage Jars', 799, '05_Glass_Pantry_Storage_Jars.png'],
      ['Ribbed Ceramic Dinnerware Set', 2999, '06_Ribbed_Ceramic_Dinnerware_Set.png'],
      ['Amber Glass Soap Dispenser Set', 599, '07_Amber_Glass_Soap_Dispenser_Set.png'],
      ['Woven Seagrass Storage Basket', 799, '08_Woven_Seagrass_Storage_Basket.png'],
      ['Terracotta Dutch Oven', 1899, '09_Terracotta_Dutch_Oven.png'],
      ['Glass Oil Dispenser Bottles', 499, '10_Glass_Oil_Dispenser_Bottles.png'],
    ],
  },
  {
    categoryId: 'bracelets-accessories',
    imagePrefix: 'bracelets',
    items: [
      ['Gold Charm Bracelet', 499, '01_Gold_Charm_Bracelet.png'],
      ['Gold Open Cuff Bangle', 399, '02_Gold_Open_Cuff_Bangle.png'],
      ['Silver Crystal Tennis Bracelet', 699, '03_Silver_Crystal_Tennis_Bracelet.png'],
      ['Black Braided Leather Bracelets', 349, '04_Black_Braided_Leather_Bracelets.png'],
      ['Pastel Beaded Charm Bracelet', 299, '05_Pastel_Beaded_Charm_Bracelet.png'],
      ['Stacked Gold Bangles', 599, '06_Stacked_Gold_Bangles.png'],
      ['Pearl Gold Chain Bracelet', 449, '07_Pearl_Gold_Chain_Bracelet.png'],
      ['Couple Cord Bracelets', 249, '08_Couple_Cord_Bracelets.png'],
      ['Onyx Tiger Eye Bracelets', 499, '09_Onyx_Tiger_Eye_Bracelets.png'],
      ['Silver Link Chain Bracelet', 399, '10_Silver_Link_Chain_Bracelet.png'],
    ],
  },
  {
    categoryId: 'necklaces',
    imagePrefix: 'necklaces',
    items: [
      ['Gold Solitaire Pendant Necklace', 599, '01_Gold_Solitaire_Pendant_Necklace.png'],
      ['Layered Gold Necklace', 699, '02_Layered_Gold_Necklace.png'],
      ['Moon Star Silver Necklace', 499, '03_Moon_Star_Silver_Necklace.png'],
      ['Gold Heart Pendant Necklace', 549, '04_Gold_Heart_Pendant_Necklace.png'],
      ['Emerald Gold Statement Necklace', 1299, '05_Emerald_Gold_Statement_Necklace.png'],
      ['Traditional Gold Necklace Set', 1999, '06_Traditional_Gold_Necklace_Set.png'],
      ['Pearl Drop Gold Necklace', 699, '07_Pearl_Drop_Gold_Necklace.png'],
      ['Gold Sunburst Pendant Necklace', 599, '08_Gold_Sunburst_Pendant_Necklace.png'],
      ['Silver Butterfly Necklace', 449, '09_Silver_Butterfly_Necklace.png'],
      ['Gold Pearl Choker Set', 999, '10_Gold_Pearl_Choker_Set.png'],
    ],
  },
  {
    categoryId: 'other-gifts',
    imagePrefix: 'other-gifts',
    items: [
      ['Scented Soy Candle', 399, '01_Scented_Soy_Candle.png'],
      ['Gift Hamper Box', 1299, '02_Gift_Hamper_Box.png'],
      ['Reed Diffuser Gift Set', 799, '03_Reed_Diffuser_Gift_Set.png'],
      ['Velvet Jewelry Box', 599, '04_Velvet_Jewelry_Box.png'],
      ['Linen Journal and Pen', 499, '05_Linen_Journal_and_Pen.png'],
      ['Botanical Soap Gift Set', 549, '06_Botanical_Soap_Gift_Set.png'],
      ['Glowing Moon Lamp', 699, '07_Glowing_Moon_Lamp.png'],
      ['Pastel Insulated Tumbler', 749, '08_Pastel_Insulated_Tumbler.png'],
      ['Crystal Dome Music Box', 999, '09_Crystal_Dome_Music_Box.png'],
      ['Dried Flower Mini Bouquet', 349, '10_Dried_Flower_Mini_Bouquet.png'],
    ],
  },
];

function toId(value) {
  return value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

let sequence = 0;

export const SEED_PRODUCTS = CATALOG.flatMap((group) => {
  const category = DEFAULT_CATEGORIES.find((cat) => cat.id === group.categoryId);
  const categoryName = category?.name || group.categoryId;

  return group.items.map(([name, price, imageFile], index) => {
    sequence += 1;
    return {
      id: `${group.categoryId}-${toId(name)}`,
      sku: `SW-${String(sequence).padStart(3, '0')}`,
      name,
      price,
      categoryId: group.categoryId,
      categoryName,
      description: `${name} — a thoughtfully chosen piece from our ${categoryName} collection. Perfect for birthdays, anniversaries and everyday surprises. Gift wrapping and a personal message can be arranged when you order on WhatsApp.`,
      images: [`/images/products/${group.imagePrefix}-${imageFile}`],
      inStock: true,
      featured: index === 0,
      tags: [categoryName, 'gift'],
      createdAt: sequence,
      updatedAt: sequence,
    };
  });
});

/**
 * Extra photo items requested with their exact primary photos (copied verbatim,
 * never edited or replaced). Additional matching views are kept in the gallery
 * after the primary image.
 *
 * Row: [id, name, price, categoryId, primary image, extra gallery images, description]
 */
const EXTRA_CATALOG = [
  [
    'soft-toys-teddy-bears-dog-soft-toy',
    'Dog soft toy (black ya red)',
    400,
    'soft-toys-teddy-bears',
    'dog-soft-toy.png',
    ['dog-soft-toy-maroon.png'],
    'Soft cuddly dog soft toy available in black or red. Mention your preferred colour when you order on WhatsApp.',
  ],
  [
    'soft-toys-teddy-bears-pink-teddy-heart',
    'Pink teddy bear with heart',
    450,
    'soft-toys-teddy-bears',
    'pink-teddy-heart.png',
    ['pink-teddy-heart-maroon.png', 'pink-teddy-heart-maroon-2.png'],
    'Plush pink teddy bear holding a white heart cushion with delicate floral embroidery.',
  ],
  [
    'necklaces-rose-gold-snowflake-set',
    'Rose gold snowflake pendant + earrings set',
    299,
    'necklaces',
    'rose-gold-snowflake-set.png',
    ['rose-gold-snowflake-maroon.png', 'rose-gold-snowflake-maroon-2.png'],
    'Matching rose gold snowflake pendant necklace and stud earrings. ₹299 per set.',
  ],
  [
    'showpieces-artifacts-ganesha-key-holder',
    'Ganesha key holder',
    549,
    'showpieces-artifacts',
    'ganesha-key-holder.png',
    ['ganesha-key-holder-alt.png', 'silver-swastik-ganesha.png'],
    'Ornate silver-finish Ganesha wall key holder with five sturdy hooks for keys and small accessories.',
  ],
  [
    'keychains-unicorn-keychain',
    'Unicorn Keychain',
    40,
    'keychains',
    'keychain-1.png',
    [],
    'Pastel unicorn charm keychain with rainbow wings and metal key ring.',
  ],
  [
    'keychains-character-keychains',
    'Character Keychains',
    70,
    'keychains',
    'keychain-2.png',
    [],
    'Handmade character, teddy, superhero and emoji charm keychains.',
  ],
];

SEED_PRODUCTS.push(
  ...EXTRA_CATALOG.map(([id, name, price, categoryId, primaryImage, gallery, description], index) => {
    sequence += 1;
    const category = DEFAULT_CATEGORIES.find((cat) => cat.id === categoryId);
    return {
      id,
      sku: `SW-${String(sequence).padStart(3, '0')}`,
      name,
      price,
      categoryId,
      categoryName: category?.name || categoryId,
      description,
      images: [
        `/images/products/${primaryImage}`,
        ...gallery.map((file) => `/images/products/${file}`),
      ],
      inStock: true,
      featured: false,
      tags: [category?.name || categoryId, 'gift', 'photo item'],
      createdAt: sequence,
      updatedAt: sequence,
    };
  })
);

export function findSeedProductById(productId) {
  return SEED_PRODUCTS.find((product) => product.id === productId) || null;
}
