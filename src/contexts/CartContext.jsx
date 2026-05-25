import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEYS } from '../constants/app.constants';
import { getStorageItem, removeStorageItem, setStorageItem } from '../utils/storage';

const CartContext = createContext(null);

const getTotals = (items) => ({
  totalItems: items.reduce((sum, item) => sum + (item.quantity || 0), 0),
  subtotal: items.reduce((sum, item) => sum + ((item.price || 0) * (item.quantity || 0)), 0),
});

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => getStorageItem(STORAGE_KEYS.CART, []));

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.CART, items);
  }, [items]);

  const addItem = (product, rentalOptions = {}) => {
    if (!product) return;
    setItems((current) => {
      const existing = current.find((item) => item.productId === product.id);
      if (existing) {
        return current.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1, rentalOptions: { ...item.rentalOptions, ...rentalOptions } }
            : item,
        );
      }
      return [
        ...current,
        {
          productId: product.id,
          product,
          quantity: 1,
          price: product.rentalPrice || product.price || 0,
          rentalOptions,
        },
      ];
    });
  };

  const removeItem = (productId) => {
    setItems((current) => current.filter((item) => item.productId !== productId));
  };

  const updateItem = (productId, rentalOptions = {}) => {
    setItems((current) =>
      current.map((item) => (item.productId === productId ? { ...item, rentalOptions: { ...item.rentalOptions, ...rentalOptions } } : item)),
    );
  };

  const clearCart = () => {
    setItems([]);
    removeStorageItem(STORAGE_KEYS.CART);
  };

  const isInCart = (productId) => items.some((item) => item.productId === productId);

  const { totalItems, subtotal } = getTotals(items);

  const value = useMemo(
    () => ({ items, totalItems, subtotal, addItem, removeItem, updateItem, clearCart, isInCart }),
    [items, totalItems, subtotal],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCartContext() {
  return useContext(CartContext);
}
