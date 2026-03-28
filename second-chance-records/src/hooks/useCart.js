import { useState, useCallback } from 'react';

const STORAGE_KEY = 'scr_cart';

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

export function useCart() {
  const [cart, setCart] = useState(loadCart);

  const persist = useCallback((next) => {
    setCart(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }, []);

  const addToCart = useCallback((item) => {
    setCart((prev) => {
      if (prev.some((c) => c.id === item.id)) return prev;
      const next = [...prev, item];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart((prev) => {
      const next = prev.filter((c) => c.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    persist([]);
  }, [persist]);

  const isInCart = useCallback((id) => cart.some((c) => c.id === id), [cart]);

  return { cart, addToCart, removeFromCart, clearCart, isInCart };
}
