import { FormEvent, useState } from 'react';
import { DollarSign, Filter, FishSymbol, Plus, ShoppingCart, TrendingUp, Users } from 'lucide-react';
import { PageTitle, Stats, useNotify } from '../ui';
import { CATALOGUE } from '../catalogue';
import { Order, Product, useStored } from '../store';

const CATEGORIES = ['All', 'Fresh Fish', 'Frozen', 'Processed', 'Equipment', 'Bait'];
const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export default function Marketplace() {
  const notify = useNotify();
  const [listed, addItem, itemError] = useStored<Product>('products');
  const items: (Product & { image?: string })[] = [...listed, ...CATALOGUE];
  const [orders, addOrder, orderError] = useStored<Order>('orders');
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('All');
  const [sort, setSort] = useState(false);
  const [adding, setAdding] = useState(false);
  const shown = items.filter((p) => (cat === 'All' || p.cat === cat) && p.name.toLowerCase().includes(query.toLowerCase()));
  if (sort) shown.sort((a, b) => a.price - b.price);

  const add = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const ok = await addItem({ id: Date.now(), name: String(f.get('name')), seller: String(f.get('seller')), price: Number(f.get('price')), cat: String(f.get('cat')) });
    if (ok) setAdding(false);
  };

  return (
    <div className="wrap py-8">
      <PageTitle icon={ShoppingCart} title="Sustainable Marketplace" sub="Connect directly with buyers and sellers for fresh, sustainable seafood" />
      {(itemError || orderError) && <p role="alert" className="mb-6 rounded-lg bg-red-100 p-3 text-sm text-red-800">{itemError || orderError}</p>}
      <Stats items={[[ShoppingCart, String(items.length), 'Active Listings'], [DollarSign, inr(orders.reduce((s, o) => s + o.amount, 0)), 'Order Value'], [Users, String(new Set(items.map((i) => i.seller)).size), 'Sellers'], [TrendingUp, String(orders.length), 'Orders']]} />
      <div className="grid gap-6 lg:grid-cols-4">
        <aside className="card h-fit">
          <h2 className="h2 flex items-center gap-2"><Filter size={18} />Filters</h2>
          <input className="field my-4" placeholder="Search products..." value={query} onChange={(e) => setQuery(e.target.value)} />
          {CATEGORIES.map((c) => <button key={c} onClick={() => setCat(c)} className={`block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold ${cat === c ? 'bg-[#1193d4] text-white' : 'hover:bg-sky-50'}`}>{c}</button>)}
          <button className="btn mt-4 w-full" onClick={() => setAdding(!adding)}><Plus size={16} />List Product</button>
        </aside>
        <div className="lg:col-span-3">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><h2 className="h2">Available Products ({shown.length})</h2>
            <button className="btn2" onClick={() => setSort(true)}>Sort by Price</button></div>
          {adding && (
            <form onSubmit={add} className="card mb-4 grid gap-2 sm:grid-cols-5">
              <input name="name" required placeholder="Product name" className="field" />
              <input name="seller" required placeholder="Your name" className="field" />
              <input name="price" required type="number" step="0.01" min="0.01" placeholder="Price (₹)" className="field" />
              <select name="cat" className="field">{CATEGORIES.slice(1).map((c) => <option key={c}>{c}</option>)}</select>
              <button className="btn">Add</button>
            </form>
          )}
          {shown.length === 0 && <p className="card muted">No products yet. Use "List Product" to add the first one.</p>}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {shown.map((p) => (
              <div key={p.id} className="card !p-5">
                {p.image ? <img src={p.image} alt={p.name} loading="lazy" className="aspect-[20/13] w-full rounded-lg object-cover" />
                  : <span className="flex aspect-[20/13] w-full items-center justify-center rounded-lg bg-sky-50"><FishSymbol size={48} className="text-[#1193d4]" /></span>}
                <h3 className="mt-3 font-semibold">{p.name}</h3><p className="muted text-sm">{p.seller} • {p.cat}</p>
                <p className="my-3 text-xl font-bold text-[#1193d4]">{inr(p.price)}</p>
                <button className="btn w-full" onClick={async () => { if (await addOrder({ id: Date.now(), product: p.name, amount: p.price, at: new Date().toLocaleDateString('en-IN') })) notify(`Order request saved for ${p.name}.`); }}>Request Order</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
