import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from 'firebase/storage';
import { db, storage, isFirebaseConfigured } from '../lib/firebase';
import { DEFAULT_CATEGORIES, STORE_CONFIG } from '../config/storeConfig';
import { SEED_PRODUCTS, findSeedProductById } from '../data/seedProducts';
import { slugify } from '../utils/format';

const PRODUCTS_COLLECTION = 'products';
const CATEGORIES_COLLECTION = 'categories';
const SETTINGS_DOC = 'settings/store';

function normalizeImages(images) {
  if (!Array.isArray(images)) return [];
  return images
    .map((img) => (typeof img === 'string' ? img.trim() : img?.url?.trim() || ''))
    .filter(Boolean);
}

function normalizeProduct(docSnap) {
  const data = docSnap.data();
  return {
    id: docSnap.id,
    name: data.name || 'Untitled Gift',
    sku: data.sku || docSnap.id.slice(0, 8).toUpperCase(),
    description: data.description || '',
    price: Number(data.price) || 0,
    categoryId: data.categoryId || 'other-gifts',
    categoryName: data.categoryName || '',
    images: normalizeImages(data.images),
    inStock: data.inStock !== false,
    featured: Boolean(data.featured),
    tags: Array.isArray(data.tags) ? data.tags : [],
    createdAt: data.createdAt?.toMillis ? data.createdAt.toMillis() : data.createdAt || 0,
    updatedAt: data.updatedAt?.toMillis ? data.updatedAt.toMillis() : data.updatedAt || 0,
  };
}

export async function checkIsAdmin(uid) {
  if (!isFirebaseConfigured || !db || !uid) return false;
  try {
    const adminRef = doc(db, 'admins', uid);
    const snap = await getDoc(adminRef);
    return snap.exists() && snap.data()?.active !== false;
  } catch (error) {
    console.error('Error verifying admin status:', error);
    return false;
  }
}

export async function fetchStoreData() {
  if (!isFirebaseConfigured || !db) {
    return {
      products: SEED_PRODUCTS,
      categories: DEFAULT_CATEGORIES,
      settings: {
        instagramUrl: STORE_CONFIG.instagramUrl,
        whatsappNumber: STORE_CONFIG.whatsappNumber,
        announcementText: 'Thoughtfully Wrapped Gifts • Direct WhatsApp Ordering Available',
        storeEmail: '',
        storeAddress: '',
      },
    };
  }

  const [productsSnap, categoriesSnap, settingsSnap] = await Promise.all([
    getDocs(query(collection(db, PRODUCTS_COLLECTION), orderBy('createdAt', 'desc'))).catch(() =>
      getDocs(collection(db, PRODUCTS_COLLECTION))
    ),
    getDocs(collection(db, CATEGORIES_COLLECTION)),
    getDoc(doc(db, SETTINGS_DOC)).catch(() => null),
  ]);

  const products = productsSnap.docs
    .map(normalizeProduct)
    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

  // Merge default categories with Firestore custom/overridden categories
  const categoryMap = new Map();
  DEFAULT_CATEGORIES.forEach((cat) => categoryMap.set(cat.id, cat));

  categoriesSnap.docs.forEach((docSnap) => {
    const data = docSnap.data();
    const id = docSnap.id;
    const existing = categoryMap.get(id) || {};
    if (data.hidden) {
      categoryMap.delete(id);
      return;
    }
    categoryMap.set(id, {
      ...existing,
      id,
      slug: data.slug || existing.slug || id,
      name: data.name || existing.name || 'Category',
      shortName: data.shortName || data.name || existing.shortName || 'Category',
      description: data.description ?? existing.description ?? '',
      subItems: Array.isArray(data.subItems) ? data.subItems : existing.subItems || [],
      icon: data.icon || existing.icon || 'Gift',
      order: Number.isFinite(Number(data.order)) ? Number(data.order) : existing.order || 99,
      isCustom: !DEFAULT_CATEGORIES.some((d) => d.id === id),
    });
  });

  const categories = Array.from(categoryMap.values()).sort((a, b) => (a.order || 99) - (b.order || 99));

  const settingsData = settingsSnap?.exists() ? settingsSnap.data() : {};
  const settings = {
    instagramUrl: (settingsData.instagramUrl || STORE_CONFIG.instagramUrl || '').trim(),
    whatsappNumber: (settingsData.whatsappNumber || STORE_CONFIG.whatsappNumber || '917043832575').replace(
      /\D/g,
      ''
    ),
    announcementText:
      settingsData.announcementText || 'Thoughtfully Wrapped Gifts • Direct WhatsApp Ordering Available',
    storeEmail: settingsData.storeEmail || '',
    storeAddress: settingsData.storeAddress || '',
  };

  return { products, categories, settings };
}

export async function fetchProductById(productId) {
  if (!isFirebaseConfigured || !db || !productId) return findSeedProductById(productId);
  const docSnap = await getDoc(doc(db, PRODUCTS_COLLECTION, productId));
  if (!docSnap.exists()) return null;
  return normalizeProduct(docSnap);
}

export async function createProduct(productData) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase is not configured.');
  }
  const payload = {
    name: productData.name.trim(),
    sku: (productData.sku || '').trim(),
    description: (productData.description || '').trim(),
    price: Number(productData.price) || 0,
    categoryId: productData.categoryId || 'other-gifts',
    categoryName: productData.categoryName || '',
    images: normalizeImages(productData.images),
    inStock: Boolean(productData.inStock),
    featured: Boolean(productData.featured),
    tags: Array.isArray(productData.tags) ? productData.tags : [],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const docRef = await addDoc(collection(db, PRODUCTS_COLLECTION), payload);
  return docRef.id;
}

export async function updateProduct(productId, productData) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase is not configured.');
  }
  const payload = {
    name: productData.name.trim(),
    sku: (productData.sku || '').trim(),
    description: (productData.description || '').trim(),
    price: Number(productData.price) || 0,
    categoryId: productData.categoryId || 'other-gifts',
    categoryName: productData.categoryName || '',
    images: normalizeImages(productData.images),
    inStock: Boolean(productData.inStock),
    featured: Boolean(productData.featured),
    tags: Array.isArray(productData.tags) ? productData.tags : [],
    updatedAt: serverTimestamp(),
  };

  await updateDoc(doc(db, PRODUCTS_COLLECTION, productId), payload);
}

export async function deleteProduct(productId) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase is not configured.');
  }
  await deleteDoc(doc(db, PRODUCTS_COLLECTION, productId));
}

export async function saveCategory(categoryData) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase is not configured.');
  }
  const id = categoryData.id || slugify(categoryData.name);
  if (!id) throw new Error('Category name is required.');

  await setDoc(
    doc(db, CATEGORIES_COLLECTION, id),
    {
      slug: id,
      name: categoryData.name.trim(),
      shortName: (categoryData.shortName || categoryData.name).trim(),
      description: (categoryData.description || '').trim(),
      subItems: Array.isArray(categoryData.subItems) ? categoryData.subItems : [],
      icon: categoryData.icon || 'Gift',
      order: Number(categoryData.order) || 99,
      hidden: false,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
  return id;
}

export async function deleteCategory(categoryId) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase is not configured.');
  }
  const isDefault = DEFAULT_CATEGORIES.some((cat) => cat.id === categoryId);
  if (isDefault) {
    await setDoc(doc(db, CATEGORIES_COLLECTION, categoryId), { hidden: true }, { merge: true });
  } else {
    await deleteDoc(doc(db, CATEGORIES_COLLECTION, categoryId));
  }
}

export async function updateStoreSettings(settingsData) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase is not configured.');
  }
  await setDoc(
    doc(db, SETTINGS_DOC),
    {
      instagramUrl: (settingsData.instagramUrl || '').trim(),
      whatsappNumber: (settingsData.whatsappNumber || '917043832575').replace(/\D/g, ''),
      announcementText: (settingsData.announcementText || '').trim(),
      storeEmail: (settingsData.storeEmail || '').trim(),
      storeAddress: (settingsData.storeAddress || '').trim(),
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export async function uploadProductImage(file, folderKey = 'catalog') {
  if (!isFirebaseConfigured || !storage) {
    throw new Error('Firebase Storage is not configured.');
  }
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const storageRef = ref(storage, `products/${folderKey}/${Date.now()}-${safeName}`);
  const snapshot = await uploadBytes(storageRef, file, {
    contentType: file.type || 'image/jpeg',
  });
  return getDownloadURL(snapshot.ref);
}

export async function deleteStorageImageByUrl(url) {
  if (!isFirebaseConfigured || !storage || !url) return;
  if (!url.includes('firebasestorage.googleapis.com')) return;
  try {
    const fileRef = ref(storage, url);
    await deleteObject(fileRef);
  } catch (err) {
    console.warn('Could not delete image from storage:', err);
  }
}
