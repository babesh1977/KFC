import React, { createContext, useContext, useState, useEffect } from 'react';

const CART_STORAGE_KEY = 'makani_cart_v1';
import { DbProduct } from '@/hooks/useStore';
import { getPrepFeesForItem } from '@/lib/preparations';
import { getCountry } from '@/lib/money';

export interface CartItem {
  product: DbProduct;
  quantity: number;
  preparations?: string[];
}

// Fees are configured per country in local currency; converted back to the
// base (KWD) prices the cart works with.
const freeDeliveryThresholdBase = () => {
  const c = getCountry();
  return c.freeDeliveryOver / c.rateFromKwd;
};
const deliveryFeeBase = () => {
  const c = getCountry();
  return c.deliveryFee / c.rateFromKwd;
};
const FREE_DELIVERY_THRESHOLD = freeDeliveryThresholdBase();
const DELIVERY_FEE = deliveryFeeBase();

interface CartContextType {
  items: CartItem[];
  addItem: (product: DbProduct, quantity?: number, preparations?: string[]) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  preparationFees: number;
  savings: number;
  savingsPercent: number;
  deliveryFee: number;
  freeDeliveryThreshold: number;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  });
  const addItem = (product: DbProduct, quantity = 1, preparations?: string[]) => {
    setItems(prev => {
      const prepKey = (preparations || []).sort().join(',');
      const existing = prev.find(i => i.product.id === product.id && (i.preparations || []).sort().join(',') === prepKey);
      if (existing) {
        return prev.map(i => i === existing ? { ...i, quantity: i.quantity + quantity } : i);
      }
      return [...prev, { product, quantity, preparations }];
    });
  };

  const removeItem = (productId: string) => setItems(prev => prev.filter(i => i.product.id !== productId));

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) return removeItem(productId);
    setItems(prev => prev.map(i => i.product.id === productId ? { ...i, quantity } : i));
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + Number(i.product.price) * i.quantity, 0);
  const preparationFees = items.reduce((sum, i) => sum + getPrepFeesForItem(i.preparations, i.quantity), 0);
  const originalSubtotal = items.reduce((sum, i) => {
    const old = i.product.old_price ? Number(i.product.old_price) : Number(i.product.price);
    return sum + Math.max(old, Number(i.product.price)) * i.quantity;
  }, 0);
  const savings = Math.max(originalSubtotal - subtotal, 0);
  const savingsPercent = originalSubtotal > 0 ? Math.round((savings / originalSubtotal) * 100) : 0;
  const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = subtotal + preparationFees + deliveryFee;

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, totalItems, subtotal, preparationFees, savings, savingsPercent, deliveryFee, freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD, total }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};
