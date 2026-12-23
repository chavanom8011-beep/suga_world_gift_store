import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEFAULT_CATEGORIES, STORE_CONFIG } from '../config/storeConfig';
import { isFirebaseConfigured } from '../lib/firebase';
import { fetchStoreData } from '../services/storeService';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [settings, setSettings] = useState({
    instagramUrl: STORE_CONFIG.instagramUrl,
    whatsappNumber: STORE_CONFIG.whatsappNumber,
    announcementText: 'Thoughtfully Wrapped Gifts • Direct WhatsApp Ordering Available',
    storeEmail: '',
    storeAddress: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refreshStoreData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchStoreData();
      setProducts(data.products);
      setCategories(data.categories);
      setSettings(data.settings);
    } catch (err) {
      console.error('Failed to load store data:', err);
      setError('Unable to load store catalog right now. Please try again shortly.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshStoreData();
  }, [refreshStoreData]);

  const getCategoryById = useCallback(
    (categoryId) => categories.find((c) => c.id === categoryId || c.slug === categoryId),
    [categories]
  );

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        settings,
        loading,
        error,
        isFirebaseConfigured,
        refreshStoreData,
        getCategoryById,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
