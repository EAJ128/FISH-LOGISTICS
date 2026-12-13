import { FormEvent, useState } from 'react';
import { DollarSign, Filter, FishSymbol, Plus, ShoppingCart, Star, TrendingUp, Users } from 'lucide-react';
import { PageTitle, Stats, useNotify } from '../ui';

const CATEGORIES = ['All', 'Fresh Fish', 'Frozen', 'Processed', 'Equipment', 'Bait'];
const START = [
  { name: 'Fresh Atlantic Salmon', by: 'Ocean Catch Co. • North Bay', price: 25.99, unit: 'per kg', rating: 4.8, reviews: 24, cat: 'Fresh Fish' },
  { name: 'Premium Tuna Steaks', by: 'Deep Sea Fishers • East Coast', price: 45, unit: 'per kg', rating: 4.9, reviews: 18, cat: 'Fresh Fish' },
  { name: 'Fishing Net - Professional', by: 'Marine Equipment Ltd. • Harbor Market', price: 120, unit: 'each', rating: 4.6, reviews: 12, cat: 'Equipment' },
  { name: 'Frozen Cod Fillets', by: 'Arctic Waters • Processing Plant', price: 18.5, unit: 'per kg', rating: 4.7, reviews: 31, cat: 'Frozen' },
];

export default function Marketplace() {
  const notify = useNotify();
  const [items, setItems] = useState(START);
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('All');
  const [sort, setSort] = useState<'' | 'price' | 'rating'>('');
  const [adding, setAdding] = useState(false);
  const shown = items.filter((p) => (cat === 'All' || p.cat === cat) && p.name.toLowerCase().includes(query.toLowerCase()));
  if (sort) shown.sort((a, b) => (sort === 'price' ? a.price - b.price : b.rating - a.rating));

  const add = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setItems([{ name: String(f.get('name')), by: 'Your listing', price: Number(f.get('price')), unit: 'per kg', rating: 0, reviews: 0, cat: String(f.get('cat')) }, ...items]);
    setAdding(false);
  };

  return (
    <div className="wrap py-8">
      <PageTitle icon={ShoppingCart} title="Sustainable Marketplace" sub="Connect directly with buyers and sellers for fresh, sustainable seafood" />
      <p className="mb-6 rounded-lg bg-amber-100 p-3 text-sm text-amber-900">Demo marketplace with sample figures. Nothing is bought or sold.</p>
      <Stats items={[[ShoppingCart, '234', 'Active Listings'], [DollarSign, '$45.2K', 'Total Sales'], [Users, '89', 'Sellers'], [Star, '4.7', 'Avg. Rating']]} />
      <div className="grid gap-6 lg:grid-cols-4">
        <aside className="card h-fit">
          <h2 className="h2 flex items-center gap-2"><Filter size={18} />Filters</h2>
          <input className="field my-4" placeholder="Search products..." value={query} onChange={(e) => setQuery(e.target.value)} />
          {CATEGORIES.map((c) => <button key={c} onClick={() => setCat(c)} className={`block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold ${cat === c ? 'bg-[#1193d4] text-white' : 'hover:bg-sky-50'}`}>{c}</button>)}
          <button className="btn mt-4 w-full" onClick={() => setAdding(!adding)}><Plus size={16} />List Product</button>
          <button className="btn2 mt-2 w-full" onClick={() => notify('Sample trend: tuna demand is up this week.')}><TrendingUp size={16} />Market Trends</button>
        </aside>
        <div className="lg:col-span-3">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><h2 className="h2">Available Products ({shown.length})</h2>
            <div className="flex gap-2"><button className="btn2" onClick={() => setSort('price')}>Sort by Price</button><button className="btn2" onClick={() => setSort('rating')}>Sort by Rating</button></div></div>
          {adding && (
            <form onSubmit={add} className="card mb-4 grid gap-2 sm:grid-cols-4">
              <input name="name" required placeholder="Product name" className="field" />
              <input name="price" required type="number" step="0.01" min="0.01" placeholder="Price ($)" className="field" />
              <select name="cat" className="field">{CATEGORIES.slice(1).map((c) => <option key={c}>{c}</option>)}</select>
              <button className="btn">Add</button>
            </form>
          )}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {shown.map((p, i) => (
              <div key={p.name + i} className="card !p-5">
                <div className="flex items-start justify-between"><FishSymbol size={36} className="text-[#1193d4]" /><span className="rounded-full bg-[#1193d4] px-3 py-0.5 text-xs font-semibold text-white">In Stock</span></div>
                <h3 className="mt-3 font-semibold">{p.name}</h3><p className="muted text-sm">{p.by}</p>
                <div className="my-3 flex justify-between"><p><b className="text-xl text-[#1193d4]">${p.price}</b><br /><span className="muted text-xs">{p.unit}</span></p><p className="text-right text-sm">★ {p.rating || 'New'}<br /><span className="muted text-xs">({p.reviews} reviews)</span></p></div>
                <div className="flex gap-2"><button className="btn flex-1" onClick={() => notify(`Demo order placed for ${p.name}. Nothing was charged.`)}>Buy Now</button><button className="btn2" onClick={() => notify('Demo: seller contact is not connected.')}>Contact</button></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
