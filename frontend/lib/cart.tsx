"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type CartItem = {
  sku: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  color?: string;
};

type CartCtx = {
  items: CartItem[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  checkoutOpen: boolean;
  setCheckoutOpen: (v: boolean) => void;
  openCheckout: () => void;
  addItem: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  updateQty: (sku: string, quantity: number) => void;
  removeItem: (sku: string) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "podsmile_cart_v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(KEY, JSON.stringify(items));
  }, [items, ready]);

  const addItem = useCallback(
    (item: Omit<CartItem, "quantity"> & { quantity?: number }) => {
      setItems((prev) => {
        const existing = prev.find((p) => p.sku === item.sku);
        if (existing) {
          return prev.map((p) =>
            p.sku === item.sku
              ? { ...p, quantity: Math.min(10, p.quantity + (item.quantity || 1)) }
              : p
          );
        }
        return [...prev, { ...item, quantity: item.quantity || 1 }];
      });
      setOpen(true);
    },
    []
  );

  const updateQty = useCallback((sku: string, quantity: number) => {
    setItems((prev) =>
      prev
        .map((p) => (p.sku === sku ? { ...p, quantity } : p))
        .filter((p) => p.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((sku: string) => {
    setItems((prev) => prev.filter((p) => p.sku !== sku));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const openCheckout = useCallback(() => {
    setOpen(false);
    setCheckoutOpen(true);
  }, []);

  const value = useMemo<CartCtx>(() => {
    const count = items.reduce((s, i) => s + i.quantity, 0);
    const total = items.reduce((s, i) => s + i.price * i.quantity, 0);
    return {
      items,
      count,
      total,
      open,
      setOpen,
      checkoutOpen,
      setCheckoutOpen,
      openCheckout,
      addItem,
      updateQty,
      removeItem,
      clear,
    };
  }, [items, open, checkoutOpen, openCheckout, addItem, updateQty, removeItem, clear]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
