import { useT } from '../lang';
import { FormEvent, useState } from 'react';
import { DollarSign, Filter, FishSymbol, Minus, Plus, ShoppingCart, TrendingUp, Users } from 'lucide-react';
import { PageTitle, Stats } from '../ui';
import { CATALOGUE } from '../catalogue';
import { Order, Product, saveDelivery, useStored } from '../store';
import Checkout, { Buyer, Line } from '../Checkout';

const CATEGORIES = ['All', 'Fresh Fish', 'Frozen', 'Processed', 'Equipment', 'Bait'];
const unitOf = (cat: string) => (cat === 'Fresh Fish' || cat === 'Frozen' ? 'kg' : cat === 'Equipment' ? 'pc' : 'pack');
const MAX_ORDER = 100000; // same limit as the orders table
const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export default function Marketplace() {
  const t = useT();
  const [listed, addItem, itemError] = useStored<Product>('products');
  const items: (Product & { image?: string })[] = [...listed, ...CATALOGUE];
  const [orders, addOrder, orderError] = useStored<Order>('orders');
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('All');
  const [sort, setSort] = useState(false);
  const [adding, setAdding] = useState(false);
  const shown = items.filter((p) => (cat === 'All' || p.cat === cat) && `${p.name} ${t(p.name)}`.toLowerCase().includes(query.toLowerCase()));
  if (sort) shown.sort((a, b) => a.price - b.price);

  const [cart, setCart] = useState<Record<number, number>>({});
  const [paying, setPaying] = useState<Line[] | null>(null);
  const [payError, setPayError] = useState('');
  const setQty = (id: number, qty: number) => setCart((c) => ({ ...c, [id]: Math.max(0, Math.min(100, Math.floor(qty) || 0)) }));
  const lines: Line[] = items.filter((p) => cart[p.id] > 0).map((p) => ({ id: p.id, name: p.name, qty: cart[p.id], unit: unitOf(p.cat), amount: p.price * cart[p.id] }));
  const total = lines.reduce((s, l) => s + l.amount, 0);

  const place = async (buyer: Buyer) => {
    const order = paying!;
    setPayError('');
    const sum = order.reduce((s, l) => s + l.amount, 0);
    const summary = order.map((l) => `${l.name} x ${l.qty} ${l.unit}`).join(', ').slice(0, 2000);
    if (!(await saveDelivery({ ...buyer, items: summary, total: sum }))) { setPayError('Could not place the order. Please try again.'); return false; }
    const at = new Date().toLocaleDateString('en-IN');
    for (const [i, l] of order.entries()) {
      const suffix = ` x ${l.qty} ${l.unit}`;
      if (!(await addOrder({ id: Date.now() + i, product: l.name.slice(0, 60 - suffix.length) + suffix, amount: l.amount, at }))) {
        setPaying(order.slice(i)); // keep only the unsaved lines so a retry does not repeat orders
        setPayError('Some items could not be saved. Please try again.');
        return false;
      }
      setQty(l.id, 0);
    }
    return true;
  };

  const add = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const ok = await addItem({ id: Date.now(), name: String(f.get('name')), seller: String(f.get('seller')), price: Number(f.get('price')), cat: String(f.get('cat')) });
    if (ok) setAdding(false);
  };

  return (
    <div className="wrap py-8">
      <PageTitle icon={ShoppingCart} title={t('Sustainable Marketplace')} sub={t('Connect directly with buyers and sellers for fresh, sustainable seafood')} />
      {(itemError || orderError) && <p role="alert" className="mb-6 rounded-lg bg-red-100 p-3 text-sm text-red-800">{t(itemError || orderError)}</p>}
      <Stats items={[[ShoppingCart, String(items.length), t('Active Listings')], [DollarSign, inr(orders.reduce((s, o) => s + o.amount, 0)), t('Order Value')], [Users, String(new Set(items.map((i) => i.seller)).size), t('Sellers')], [TrendingUp, String(orders.length), t('Orders')]]} />
      <div className="grid gap-6 lg:grid-cols-4">
        <aside className="card h-fit">
          <h2 className="h2 flex items-center gap-2"><Filter size={18} />{t('Filters')}</h2>
          <input className="field my-4" placeholder={t('Search products...')} value={query} onChange={(e) => setQuery(e.target.value)} />
          {CATEGORIES.map((c) => <button key={c} onClick={() => setCat(c)} className={`block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold ${cat === c ? 'bg-[#1193d4] text-white' : 'hover:bg-sky-50'}`}>{t(c)}</button>)}
          <button className="btn mt-4 w-full" onClick={() => setAdding(!adding)}><Plus size={16} />{t('List Product')}</button>
        </aside>
        <div className="lg:col-span-3">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><h2 className="h2">{t('Available Products')} ({shown.length})</h2>
            <button className="btn2" onClick={() => setSort(true)}>{t('Sort by Price')}</button></div>
          {adding && (
            <form onSubmit={add} className="card mb-4 grid gap-2 sm:grid-cols-5">
              <input name="name" required placeholder={t('Product name')} className="field" />
              <input name="seller" required placeholder={t('Your name')} className="field" />
              <input name="price" required type="number" step="0.01" min="0.01" placeholder={t('Price (₹)')} className="field" />
              <select name="cat" className="field">{CATEGORIES.slice(1).map((c) => <option key={c} value={c}>{t(c)}</option>)}</select>
              <button className="btn">{t('Add')}</button>
            </form>
          )}
          {shown.length === 0 && <p className="card muted">{t('No products yet. Use "List Product" to add the first one.')}</p>}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {shown.map((p) => (
              <div key={p.id} className="card !p-5">
                {p.image ? <img src={p.image} alt={t(p.name)} loading="lazy" className="aspect-[20/13] w-full rounded-lg object-cover" />
                  : <span className="flex aspect-[20/13] w-full items-center justify-center rounded-lg bg-sky-50"><FishSymbol size={48} className="text-[#1193d4]" /></span>}
                <h3 className="mt-3 font-semibold">{t(p.name)}</h3><p className="muted text-sm">{t(p.seller)} • {t(p.cat)}</p>
                <p className="my-3 text-xl font-bold text-[#1193d4]">{inr(p.price)} <span className="muted text-sm font-normal">/ {t(unitOf(p.cat))}</span></p>
                {cart[p.id] > 0 ? (
                  <div className="flex items-center justify-between gap-2">
                    <button className="btn2" aria-label={t('Less {name}', { name: t(p.name) })} onClick={() => setQty(p.id, cart[p.id] - 1)}><Minus size={16} /></button>
                    <label className="flex items-center gap-1 text-sm"><input type="number" min={1} max={100} aria-label={t('Quantity of {name}', { name: t(p.name) })} value={cart[p.id]} onChange={(e) => setQty(p.id, Number(e.target.value))} className="field !w-20 text-center" />{t(unitOf(p.cat))}</label>
                    <button className="btn2" aria-label={t('More {name}', { name: t(p.name) })} onClick={() => setQty(p.id, cart[p.id] + 1)}><Plus size={16} /></button>
                  </div>
                ) : <button className="btn w-full" onClick={() => setQty(p.id, 1)}><ShoppingCart size={16} />{t('Add to Cart')}</button>}
              </div>
            ))}
          </div>
          {lines.length > 0 && (
            <div className="card sticky bottom-4 mt-4 flex flex-wrap items-center justify-between gap-3 !p-4 shadow-xl">
              <p className="font-semibold">{t('Items in cart: {n}', { n: lines.length })} · {inr(total)}{total > MAX_ORDER && <span className="block text-sm text-red-700">{t('Orders are limited to {max}.', { max: inr(MAX_ORDER) })}</span>}</p>
              <button className="btn" disabled={total > MAX_ORDER} onClick={() => { setPayError(''); setPaying(lines); }}>{t('Proceed to Payment')}</button>
            </div>
          )}
        </div>
      </div>
      {paying && <Checkout lines={paying} error={payError || orderError} onClose={() => setPaying(null)} onPlace={place} />}
    </div>
  );
}
