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
import type { CartItem, OrderCustomer, StoredOrder } from "@/lib/types";
import { getProduct } from "@/lib/products";
import { ORDER_ID_PREFIX } from "@/lib/site";

const FAV_KEY = "capsula:favs";
const CART_KEY = "capsula:cart";
const ORDER_KEY = "capsula:orders";

type Store = {
  favs: string[];
  cart: CartItem[];
  orders: StoredOrder[];
  ready: boolean;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  toggleFav: (id: string) => void;
  isFav: (id: string) => boolean;
  addToCart: (item: CartItem) => void;
  addMany: (items: CartItem[]) => void;
  updateQty: (item: CartItem, qty: number) => void;
  remove: (item: CartItem) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  placeOrder: (customer: OrderCustomer) => StoredOrder;
};

const Ctx = createContext<Store | null>(null);

function same(a: CartItem, b: Pick<CartItem, "id" | "color" | "size">) {
  return a.id === b.id && a.color === b.color && a.size === b.size;
}

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [favs, setFavs] = useState<string[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<StoredOrder[]>([]);
  const [ready, setReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    setFavs(load<string[]>(FAV_KEY, []));
    setCart(load<CartItem[]>(CART_KEY, []));
    setOrders(load<StoredOrder[]>(ORDER_KEY, []));
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(FAV_KEY, JSON.stringify(favs));
  }, [favs, ready]);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart, ready]);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(ORDER_KEY, JSON.stringify(orders));
  }, [orders, ready]);

  const toggleFav = useCallback((id: string) => {
    setFavs((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const isFav = useCallback((id: string) => favs.includes(id), [favs]);

  const addToCart = useCallback((item: CartItem) => {
    setCart((prev) => {
      const i = prev.findIndex((x) => same(x, item));
      if (i >= 0) {
        const next = [...prev];
        next[i] = { ...next[i], qty: next[i].qty + item.qty };
        return next;
      }
      return [...prev, item];
    });
    setCartOpen(true);
  }, []);

  const addMany = useCallback((items: CartItem[]) => {
    setCart((prev) => {
      const next = [...prev];
      for (const item of items) {
        const i = next.findIndex((x) => same(x, item));
        if (i >= 0) next[i] = { ...next[i], qty: next[i].qty + item.qty };
        else next.push(item);
      }
      return next;
    });
    setCartOpen(true);
  }, []);

  const updateQty = useCallback((item: CartItem, qty: number) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((x) => !same(x, item))
        : prev.map((x) => (same(x, item) ? { ...x, qty } : x)),
    );
  }, []);

  const remove = useCallback((item: CartItem) => {
    setCart((prev) => prev.filter((x) => !same(x, item)));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartCount = useMemo(() => cart.reduce((n, i) => n + i.qty, 0), [cart]);

  const cartTotal = useMemo(
    () =>
      cart.reduce((n, i) => {
        const p = getProduct(i.id);
        return n + (p ? p.price * i.qty : 0);
      }, 0),
    [cart],
  );

  const placeOrder = useCallback(
    (customer: OrderCustomer): StoredOrder => {
      const id = `${ORDER_ID_PREFIX}-${Date.now().toString(36).toUpperCase()}`;
      const order: StoredOrder = {
        id,
        createdAt: new Date().toISOString(),
        items: cart,
        customer,
        total: cartTotal,
      };
      setOrders((prev) => [order, ...prev]);
      setCart([]);
      setCartOpen(false);
      return order;
    },
    [cart, cartTotal],
  );

  const value = useMemo(
    () => ({
      favs,
      cart,
      orders,
      ready,
      cartOpen,
      setCartOpen,
      toggleFav,
      isFav,
      addToCart,
      addMany,
      updateQty,
      remove,
      clearCart,
      cartCount,
      cartTotal,
      placeOrder,
    }),
    [
      favs,
      cart,
      orders,
      ready,
      cartOpen,
      toggleFav,
      isFav,
      addToCart,
      addMany,
      updateQty,
      remove,
      clearCart,
      cartCount,
      cartTotal,
      placeOrder,
    ],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
