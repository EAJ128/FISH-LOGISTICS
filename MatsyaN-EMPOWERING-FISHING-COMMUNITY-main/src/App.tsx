import { useState } from 'react';
import { Fish, LayoutDashboard, MessageCircle, TriangleAlert, Store } from 'lucide-react';
import Market from './components/Market';
import Alerts from './components/Alerts';
import Dashboard from './components/Dashboard';
import Chatbot from './components/Chatbot';
import { LISTINGS, Listing, Order } from './data';

const TABS = [
  { id: 'market', label: 'Market', icon: Store },
  { id: 'alerts', label: 'Alerts', icon: TriangleAlert },
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'chat', label: 'Assistant', icon: MessageCircle },
] as const;

export default function App() {
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('market');
  const [listings, setListings] = useState<Listing[]>(LISTINGS);
  const [orders, setOrders] = useState<Order[]>([]);

  const order = (id: number, kg: number) => {
    const item = listings.find((l) => l.id === id);
    if (!item || kg <= 0 || kg > item.kg) return;
    setListings(listings.map((l) => (l.id === id ? { ...l, kg: l.kg - kg } : l)));
    setOrders([{ id: Date.now(), fish: item.fish, kg, total: kg * item.pricePerKg, harbour: item.harbour }, ...orders]);
  };
  const addListing = (l: Omit<Listing, 'id'>) => setListings([{ ...l, id: Date.now() }, ...listings]);

  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <h1 className="flex items-center gap-2 text-xl font-bold text-cyan-300"><Fish /> Fish Logistics</h1>
          <nav className="flex flex-wrap gap-1">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => setTab(id)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm ${tab === id ? 'bg-cyan-600 text-white' : 'text-slate-300 hover:bg-white/10'}`}>
                <Icon size={15} /> {label}
              </button>
            ))}
          </nav>
        </div>
      </header>
      <p className="bg-amber-500/15 px-4 py-2 text-center text-xs text-amber-200">
        Demo with sample data. Alerts are examples only: check official IMD and INCOIS warnings before going to sea.
      </p>
      <main className="mx-auto max-w-5xl px-4 py-6">
        {tab === 'market' && <Market listings={listings} onOrder={order} onAdd={addListing} />}
        {tab === 'alerts' && <Alerts />}
        {tab === 'dashboard' && <Dashboard listings={listings} orders={orders} />}
        {tab === 'chat' && <Chatbot listings={listings} />}
      </main>
    </div>
  );
}
