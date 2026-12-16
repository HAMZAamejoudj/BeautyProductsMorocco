"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";

export interface QuoteItem {
  slug: string;
  name: string;
  format: string;
  quantity: string;
  unit: string;
  packaging: string;
}

interface QuoteContextValue {
  items: QuoteItem[];
  addItem: (item: QuoteItem) => void;
  updateItem: (slug: string, patch: Partial<QuoteItem>) => void;
  removeItem: (slug: string) => void;
  clearItems: () => void;
  hasItem: (slug: string) => boolean;
}

const QuoteContext = createContext<QuoteContextValue | null>(null);
const STORAGE_KEY = "bpm_quote_shortlist_v1";
const EMPTY_ITEMS: QuoteItem[] = [];

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedParsed: QuoteItem[] = EMPTY_ITEMS;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): QuoteItem[] {
  if (typeof window === "undefined") return EMPTY_ITEMS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_ITEMS;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw);
    cachedParsed = Array.isArray(parsed) ? parsed : EMPTY_ITEMS;
    return cachedParsed;
  } catch {
    return EMPTY_ITEMS;
  }
}

function getServerSnapshot(): QuoteItem[] {
  return EMPTY_ITEMS;
}

function writeStore(next: QuoteItem[]) {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(next);
    cachedRaw = serialized;
    cachedParsed = next;
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // ignore storage errors
  }
  for (const listener of listeners) {
    listener();
  }
}

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const addItem = (item: QuoteItem) => {
    const prev = getSnapshot();
    const idx = prev.findIndex((i) => i.slug === item.slug);
    if (idx >= 0) {
      const next = [...prev];
      next[idx] = { ...next[idx], ...item };
      writeStore(next);
    } else {
      writeStore([...prev, item]);
    }
  };

  const updateItem = (slug: string, patch: Partial<QuoteItem>) => {
    const prev = getSnapshot();
    writeStore(
      prev.map((item) => (item.slug === slug ? { ...item, ...patch } : item))
    );
  };

  const removeItem = (slug: string) => {
    const prev = getSnapshot();
    writeStore(prev.filter((item) => item.slug !== slug));
  };

  const clearItems = () => writeStore([]);

  const hasItem = (slug: string) => items.some((i) => i.slug === slug);

  return (
    <QuoteContext.Provider
      value={{ items, addItem, updateItem, removeItem, clearItems, hasItem }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuoteShortlist() {
  const ctx = useContext(QuoteContext);
  if (!ctx) {
    throw new Error("useQuoteShortlist must be used within QuoteProvider");
  }
  return ctx;
}
