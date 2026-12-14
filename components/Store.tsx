"use client";
import { createContext, useContext, useEffect, useState } from "react";
import type { Product } from "@/lib/data";

export type CartItem = Product & { vehicle: string; count: number };
type Last = { path: string; name: string };
type State = { last?: Last; cart: CartItem[]; favs: (Product & { vehicle: string })[] };
const EMPTY: State = { cart: [], favs: [] };
const KEY = "franemoto";

function useValue() {
  const [state, set] = useState<State>(EMPTY);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      set({ ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") });
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(state));
  }, [state, ready]);

  return {
    ...state,
    ready,
    setLast: (last: Last) => set((s) => ({ ...s, last })),
    add: (p: Product, vehicle: string) =>
      set((s) => ({
        ...s,
        cart: s.cart.some((c) => c.id === p.id)
          ? s.cart.map((c) => (c.id === p.id ? { ...c, count: c.count + p.qty } : c))
          : [...s.cart, { ...p, vehicle, count: p.qty }],
      })),
    clearCart: () => set((s) => ({ ...s, cart: [] })),
    setCount: (id: string, count: number) =>
      set((s) => ({ ...s, cart: count < 1 ? s.cart.filter((c) => c.id !== id) : s.cart.map((c) => (c.id === id ? { ...c, count } : c)) })),
    toggleFav: (p: Product, vehicle: string) =>
      set((s) => ({
        ...s,
        favs: s.favs.some((f) => f.id === p.id) ? s.favs.filter((f) => f.id !== p.id) : [...s.favs, { ...p, vehicle }],
      })),
  };
}

const Ctx = createContext<ReturnType<typeof useValue> | null>(null);
export function StoreProvider({ children }: { children: React.ReactNode }) {
  return <Ctx.Provider value={useValue()}>{children}</Ctx.Provider>;
}
export const useStore = () => useContext(Ctx)!;
