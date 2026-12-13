import { Listing, Order } from '../data';

export default function Dashboard({ listings, orders }: { listings: Listing[]; orders: Order[] }) {
  const stats = [
    ['Listings', listings.length],
    ['Stock (kg)', listings.reduce((s, l) => s + l.kg, 0)],
    ['Orders', orders.length],
    ['Sales', `₹${orders.reduce((s, o) => s + o.total, 0).toLocaleString('en-IN')}`],
  ];
  const max = Math.max(...listings.map((l) => l.kg), 1);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map(([k, v]) => (
          <div key={k} className="card"><p className="text-xs text-slate-400">{k}</p><p className="text-2xl font-bold text-cyan-300">{v}</p></div>
        ))}
      </div>
      <div className="card space-y-2">
        <h3 className="font-semibold">Stock by fish</h3>
        {listings.map((l) => (
          <div key={l.id} className="text-xs">
            <div className="flex justify-between"><span>{l.fish}</span><span>{l.kg} kg</span></div>
            <div className="h-2 rounded bg-white/10"><div className="h-2 rounded bg-cyan-500" style={{ width: `${(l.kg / max) * 100}%` }} /></div>
          </div>
        ))}
      </div>
      <div className="card">
        <h3 className="mb-2 font-semibold">Recent orders</h3>
        {orders.length === 0 ? <p className="text-sm text-slate-400">No orders yet.</p> : orders.map((o) => (
          <p key={o.id} className="text-sm">{o.kg} kg {o.fish} from {o.harbour}: ₹{o.total.toLocaleString('en-IN')}</p>
        ))}
      </div>
    </div>
  );
}
