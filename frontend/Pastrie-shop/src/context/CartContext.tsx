import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { Cake, CartLine } from '../types';

interface CartContextValue {
  lines: CartLine[];
  addCake: (cake: Cake) => void;
  removeCake: (cakeId: number) => void;
  setQuantity: (cakeId: number, quantity: number) => void;
  clear: () => void;
  itemCount: number;
  subtotal: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  const addCake = (cake: Cake) => {
    setLines((prev) => {
      const existing = prev.find((line) => line.cake.id === cake.id);
      if (existing) {
        return prev.map((line) =>
          line.cake.id === cake.id ? { ...line, quantity: line.quantity + 1 } : line,
        );
      }
      return [...prev, { cake, quantity: 1 }];
    });
  };

  const removeCake = (cakeId: number) => {
    setLines((prev) => prev.filter((line) => line.cake.id !== cakeId));
  };

  const setQuantity = (cakeId: number, quantity: number) => {
    if (quantity < 1) {
      removeCake(cakeId);
      return;
    }
    setLines((prev) =>
      prev.map((line) => (line.cake.id === cakeId ? { ...line, quantity } : line)),
    );
  };

  const clear = () => setLines([]);

  const itemCount = useMemo(
    () => lines.reduce((sum, line) => sum + line.quantity, 0),
    [lines],
  );

  const subtotal = useMemo(
    () => lines.reduce((sum, line) => sum + Number(line.cake.price) * line.quantity, 0),
    [lines],
  );

  const value = useMemo(
    () => ({ lines, addCake, removeCake, setQuantity, clear, itemCount, subtotal }),
    [lines, itemCount, subtotal],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
