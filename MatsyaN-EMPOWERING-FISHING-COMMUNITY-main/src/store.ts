import { useEffect, useState } from 'react';

// Records live in this browser only. Sharing them between visitors needs a database.
export interface Pledge { id: number; name: string; campaign: string; amount: number; at: string }
export interface Product { id: number; name: string; seller: string; price: number; cat: string }
export interface Order { id: number; product: string; amount: number; at: string }

export function useStored<T>(key: string) {
  const read = (): T[] => {
    try { const v = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; }
  };
  const [items, setItems] = useState<T[]>(read);
  useEffect(() => {
    const sync = (e: StorageEvent) => { if (e.key === key) setItems(read()); };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [key]);
  const add = (item: T) => {
    const next = [item, ...read()];
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* storage blocked: keep for this visit */ }
    setItems(next);
  };
  return [items, add] as const;
}
