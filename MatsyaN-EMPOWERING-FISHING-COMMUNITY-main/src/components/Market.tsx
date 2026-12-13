import { FormEvent, useState } from 'react';
import { Listing } from '../data';

interface Props {
  listings: Listing[];
  onOrder: (id: number, kg: number) => void;
  onAdd: (l: Omit<Listing, 'id'>) => void;
}

function Card({ item, onOrder }: { item: Listing; onOrder: Props['onOrder'] }) {
  const [kg, setKg] = useState(1);
  return (
    <div className="card">
      <h3 className="font-semibold">{item.fish}</h3>
      <p className="text-sm text-slate-400">{item.harbour} · {item.seller}</p>
      <p className="my-2 text-lg text-cyan-300">₹{item.pricePerKg}/kg <span className="text-xs text-slate-400">({item.kg} kg left)</span></p>
      <div className="flex gap-2">
        <input type="number" min={1} max={item.kg} value={kg} onChange={(e) => setKg(Number(e.target.value))} className="field" aria-label="Quantity in kg" />
        <button className="btn shrink-0" disabled={kg <= 0 || kg > item.kg} onClick={() => onOrder(item.id, kg)}>Order</button>
      </div>
    </div>
  );
}

export default function Market({ listings, onOrder, onAdd }: Props) {
  const [query, setQuery] = useState('');
  const shown = listings.filter((l) => `${l.fish} ${l.harbour}`.toLowerCase().includes(query.toLowerCase()));

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    onAdd({ fish: String(f.get('fish')), harbour: String(f.get('harbour')), seller: 'Your listing', pricePerKg: Number(f.get('price')), kg: Number(f.get('kg')) });
    e.currentTarget.reset();
  };

  return (
    <div className="space-y-6">
      <input className="field" placeholder="Search fish or harbour" value={query} onChange={(e) => setQuery(e.target.value)} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((l) => <Card key={l.id} item={l} onOrder={onOrder} />)}
      </div>
      <form onSubmit={submit} className="card grid gap-2 sm:grid-cols-5">
        <h3 className="font-semibold sm:col-span-5">Fishermen: list your catch</h3>
        <input name="fish" required placeholder="Fish" className="field" />
        <input name="harbour" required placeholder="Harbour" className="field" />
        <input name="price" required type="number" min={1} placeholder="₹ per kg" className="field" />
        <input name="kg" required type="number" min={1} placeholder="Kg" className="field" />
        <button className="btn">Add</button>
      </form>
    </div>
  );
}
