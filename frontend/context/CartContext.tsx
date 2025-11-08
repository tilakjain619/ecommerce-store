"use client";
import React, { createContext, useContext, useEffect, useState } from 'react';

type CartItem = { product_id: number; quantity: number; title?: string; price?: string; img?: any };

type CartContextType = {
  items: CartItem[];
  add: (item: CartItem) => void;
  remove: (product_id: number) => void;
  clear: () => void;
  updateQty: (product_id: number, quantity: number) => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = 'ecom_cart_v1';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch (e) {
      setItems([]);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {}
  }, [items]);

  function add(item: CartItem) {
    setItems((prev) => {
      const found = prev.find((p) => p.product_id === item.product_id);
      if (found) return prev.map((p) => (p.product_id === item.product_id ? { ...p, quantity: p.quantity + item.quantity } : p));
      return [...prev, item];
    });
  }

  function remove(product_id: number) {
    setItems((prev) => prev.filter((p) => p.product_id !== product_id));
  }

  function clear() {
    setItems([]);
  }

  function updateQty(product_id: number, quantity: number) {
    setItems((prev) => prev.map((p) => (p.product_id === product_id ? { ...p, quantity } : p)));
  }

  return (
    <CartContext.Provider value={{ items, add, remove, clear, updateQty }}>{children}</CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
