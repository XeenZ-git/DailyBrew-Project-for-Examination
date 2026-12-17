"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { MenuItem } from "@/lib/menu";

export interface BasketLine {
  item: MenuItem;
  quantity: number;
}

interface BasketContextValue {
  lines: BasketLine[];
  count: number;
  total: number;
  isOpen: boolean;
  openBasket: () => void;
  closeBasket: () => void;
  addItem: (item: MenuItem) => void;
  changeQuantity: (id: string, delta: number) => void;
  clear: () => void;
}

const BasketContext = createContext<BasketContextValue | null>(null);

export function BasketProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<BasketLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const value = useMemo<BasketContextValue>(() => {
    const count = lines.reduce((sum, l) => sum + l.quantity, 0);
    const total = lines.reduce((sum, l) => sum + l.quantity * l.item.price, 0);
    return {
      lines,
      count,
      total,
      isOpen,
      openBasket: () => setIsOpen(true),
      closeBasket: () => setIsOpen(false),
      addItem: (item) =>
        setLines((prev) => {
          const found = prev.find((l) => l.item.id === item.id);
          if (found) {
            return prev.map((l) =>
              l.item.id === item.id ? { ...l, quantity: l.quantity + 1 } : l,
            );
          }
          return [...prev, { item, quantity: 1 }];
        }),
      changeQuantity: (id, delta) =>
        setLines((prev) =>
          prev
            .map((l) => (l.item.id === id ? { ...l, quantity: l.quantity + delta } : l))
            .filter((l) => l.quantity > 0),
        ),
      clear: () => setLines([]),
    };
  }, [lines, isOpen]);

  return <BasketContext.Provider value={value}>{children}</BasketContext.Provider>;
}

export function useBasket(): BasketContextValue {
  const ctx = useContext(BasketContext);
  if (!ctx) throw new Error("useBasket must be used inside BasketProvider");
  return ctx;
}
