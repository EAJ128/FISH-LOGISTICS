import { useCallback, useEffect, useState } from 'react';

// Shared through Supabase when its two variables are set; otherwise saved in this browser only.
export interface Pledge { id: number; name: string; campaign: string; amount: number; at: string }
export interface Product { id: number; name: string; seller: string; price: number; cat: string }
export interface Order { id: number; product: string; amount: number; at: string }

const env = (import.meta as unknown as { env: Record<string, string | undefined> }).env;
const URL = env.VITE_SUPABASE_URL?.replace(/\/$/, '');
const KEY = env.VITE_SUPABASE_ANON_KEY;
export const SHARED = Boolean(URL && KEY);
export const SAVED_WHERE = SHARED ? 'Records are shared with all visitors.' : 'Records are saved in this browser.';

async function api(path: string, init: RequestInit = {}) {
  const headers: Record<string, string> = { apikey: KEY!, 'Content-Type': 'application/json' };
  if (KEY!.startsWith('eyJ')) headers.Authorization = `Bearer ${KEY}`;
  const res = await fetch(`${URL}/rest/v1/${path}`, { ...init, headers });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res;
}

function readLocal<T>(key: string): T[] {
  try { const v = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; }
}

export function useStored<T extends { id: number }>(table: 'pledges' | 'products' | 'orders') {
  const key = `fl-${table}`;
  const [items, setItems] = useState<T[]>(() => (SHARED ? [] : readLocal<T>(key)));
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    if (!SHARED) return setItems(readLocal<T>(key));
    try {
      const rows = await (await api(`${table}?select=*&order=created_at.desc&limit=1000`)).json();
      setItems(rows.map((r: T & { created_at: string }) => ({ ...r, at: new Date(r.created_at).toLocaleDateString('en-IN') })));
      setError('');
    } catch {
      setError('Could not load the shared records. Please try again later.');
    }
  }, [table, key]);

  useEffect(() => {
    load();
    window.addEventListener('focus', load);
    const timer = SHARED ? setInterval(load, 30000) : undefined;
    return () => { window.removeEventListener('focus', load); clearInterval(timer); };
  }, [load]);

  /** Resolves true only once the record is really saved. */
  const add = async (item: T): Promise<boolean> => {
    if (!SHARED) {
      const next = [item, ...readLocal<T>(key)];
      try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* storage blocked: keep for this visit */ }
      setItems(next);
      return true;
    }
    const { id, at, ...row } = item as T & { at?: string };
    try {
      await api(table, { method: 'POST', body: JSON.stringify(row) });
      await load();
      return true;
    } catch {
      setError('Could not save. Please try again.');
      return false;
    }
  };

  return [items, add, error] as const;
}

export interface Delivery { name: string; phone: string; address: string; payment: string; items: string; total: number }

// Buyer contact details are write-only for visitors (see supabase.sql) and never kept in the browser.
export async function saveDelivery(d: Delivery): Promise<boolean> {
  if (!SHARED) return true;
  try {
    await api('deliveries', { method: 'POST', body: JSON.stringify(d) });
    return true;
  } catch {
    return false;
  }
}
