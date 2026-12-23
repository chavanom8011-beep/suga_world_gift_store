import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CART_STORAGE_KEY = 'suga_world_cart_v1';
const CartContext = createContext(null);

function readInitialCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readInitialCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (err) {
      console.warn('Unable to persist cart:', err);
    }
  }, [items]);

  const addToCart = (product, quantity = 1) => {
    if (!product || !product.id) return;
    const addQty = Math.max(1, Number(quantity) || 1);

    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === product.id);
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + addQty,
          price: Number(product.price) || next[existingIndex].price,
          name: product.name || next[existingIndex].name,
          image: product.images?.[0] || next[existingIndex].image || '',
        };
        return next;
      }

      return [
        ...prev,
        {
          id: product.id,
          sku: product.sku || product.id.slice(0, 8).toUpperCase(),
          name: product.name,
          price: Number(product.price) || 0,
          categoryName: product.categoryName || '',
          image: product.images?.[0] || '',
          quantity: addQty,
        },
      ];
    });
    setIsDrawerOpen(true);
  };

  const updateQuantity = (productId, nextQuantity) => {
    const qty = Number(nextQuantity);
    if (!Number.isFinite(qty) || qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity: Math.floor(qty) } : item))
    );
  };

  const removeFromCart = (productId) => {
    setItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const clearCart = () => {
    setItems([]);
  };

  const summary = useMemo(() => {
    return items.reduce(
      (acc, item) => {
        const qty = Number(item.quantity) || 0;
        const price = Number(item.price) || 0;
        acc.totalItems += qty;
        acc.totalAmount += qty * price;
        return acc;
      },
      { totalItems: 0, totalAmount: 0 }
    );
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems: summary.totalItems,
        totalAmount: summary.totalAmount,
        isDrawerOpen,
        setIsDrawerOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
