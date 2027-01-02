import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const CART_STORAGE_KEY = 'sa-sanergy-cart';
const CartContext = createContext(null);

function getProductKey(product) {
  return `${product.companySlug}/${product.slug}`;
}

function readCart() {
  try {
    const stored = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!stored) return [];

    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) {
      throw new TypeError('Stored cart data must be an array.');
    }

    const validItems = parsed.filter(
      (item) =>
        item &&
        typeof item.id === 'string' &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0,
    );
    const mergedType = /^(sanergy\/(?:filament-cylinder-and-tube|copper-riser-and-assembly-board))-type-(?:0[1-9]|1[0-2])$/;
    const quantities = new Map();
    for (const item of validItems) {
      const id = item.id.replace(mergedType, '$1');
      quantities.set(id, (quantities.get(id) ?? 0) + item.quantity);
    }
    return Array.from(quantities, ([id, quantity]) => ({ id, quantity }));
  } catch (error) {
    console.error('Unable to read the saved cart from local storage.', error);
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [hasLoadedCart, setHasLoadedCart] = useState(false);

  useEffect(() => {
    setItems(readCart());
    setHasLoadedCart(true);
  }, []);

  useEffect(() => {
    if (!hasLoadedCart) return;

    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error('Unable to save the cart to local storage.', error);
    }
  }, [items, hasLoadedCart]);

  const addToCart = useCallback((product) => {
    const id = getProductKey(product);
    setItems((current) => {
      const existing = current.find((item) => item.id === id);
      if (existing) {
        return current.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...current, { id, quantity: 1 }];
    });
  }, []);

  const increaseQuantity = useCallback((id) => {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }, []);

  const decreaseQuantity = useCallback((id) => {
    setItems((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item,
      ),
    );
  }, []);

  const removeFromCart = useCallback((id) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  const value = useMemo(
    () => ({
      items,
      totalItems,
      addToCart,
      increaseQuantity,
      decreaseQuantity,
      removeFromCart,
      clearCart,
    }),
    [items, totalItems, addToCart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider.');
  }
  return context;
}

export { getProductKey };
