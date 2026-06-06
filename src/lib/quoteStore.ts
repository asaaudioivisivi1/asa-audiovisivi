import { useSyncExternalStore } from "react";
import { computeTotalPrice } from "./catalog";
import { INVENTORY as INV } from "./catalog";

// Re-export inventory limits from the shared catalog so every consumer
// (Rental, QuoteModal, Header, Preventivo) uses the same source of truth.
export { INVENTORY, CATALOG } from "./catalog";

type State = { items: Record<string, number>; bumpTick: number };

const STORAGE_KEY = "asa.quote.v1";
const isBrowser = typeof window !== "undefined";

function loadInitial(): State {
  if (!isBrowser) return { items: {}, bumpTick: 0 };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { items: {}, bumpTick: 0 };
    const parsed = JSON.parse(raw) as { items?: Record<string, number> };
    const items: Record<string, number> = {};
    if (parsed && parsed.items) {
      for (const [id, qty] of Object.entries(parsed.items)) {
        const max = INV[id] ?? 0;
        const n = Math.max(0, Math.min(Number(qty) || 0, max));
        if (n > 0) items[id] = n;
      }
    }
    return { items, bumpTick: 0 };
  } catch {
    return { items: {}, bumpTick: 0 };
  }
}

let state: State = loadInitial();
const ssrSnapshot: State = { items: {}, bumpTick: 0 };
const listeners = new Set<() => void>();

function persist() {
  if (!isBrowser) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ items: state.items }));
  } catch {
    // ignore quota / privacy errors
  }
}

function emit() {
  persist();
  for (const l of listeners) l();
}

export const quoteStore = {
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
  get() {
    return state;
  },
  getServerSnapshot() {
    return ssrSnapshot;
  },
  set(id: string, qty: number) {
    const max = INV[id] ?? 1;
    const clamped = Math.max(0, Math.min(qty, max));
    const items = { ...state.items };
    if (clamped === 0) delete items[id];
    else items[id] = clamped;
    state = { items, bumpTick: state.bumpTick + 1 };
    emit();
  },
  remove(id: string) {
    if (!(id in state.items)) return;
    const items = { ...state.items };
    delete items[id];
    state = { items, bumpTick: state.bumpTick + 1 };
    emit();
  },
  totalCount() {
    return Object.values(state.items).reduce((a, b) => a + b, 0);
  },
  totalPrice() {
    return computeTotalPrice(state.items);
  },
};

export function useQuote() {
  return useSyncExternalStore(
    quoteStore.subscribe,
    quoteStore.get,
    quoteStore.getServerSnapshot,
  );
}
