import { ClipboardList, Clock, DollarSign, Heart, ShoppingCart, Wind } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Panel, PageTitle, Stats } from '../ui';
import { PLACES, assess, useSea } from '../sea';
import { Order, Pledge, Product, useStored } from '../store';

const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export default function Dashboard() {
  const { hours, loading } = useSea(PLACES[0]);
  const now = hours[0];
  const [products, , e1] = useStored<Product>('products');
  const [orders, , e2] = useStored<Order>('orders');
  const [pledges, , e3] = useStored<Pledge>('pledges');
  const activity = [
    ...orders.map((o) => ({ key: `o${o.id}`, id: o.id, title: 'Order request', meta: `${o.product} • ${o.at}`, amount: o.amount })),
    ...pledges.map((p) => ({ key: `p${p.id}`, id: p.id, title: 'Pledge', meta: `${p.campaign} • ${p.at}`, amount: p.amount })),
  ].slice(0, 6);
  return (
    <div className="wrap py-8">
      <PageTitle title="Dashboard" sub="Welcome back! Here's what's happening on Fish Logistics." />
      <Stats items={[[ShoppingCart, String(products.length), 'Listings'], [ClipboardList, String(orders.length), 'Order Requests'], [DollarSign, inr(orders.reduce((s, o) => s + o.amount, 0)), 'Order Value'], [Heart, inr(pledges.reduce((s, p) => s + p.amount, 0)), 'Pledged']]} />
      {(e1 || e2 || e3) && <p role="alert" className="mb-6 rounded-lg bg-red-100 p-3 text-sm text-red-800">{e1 || e2 || e3}</p>}
      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title="Current Conditions" icon={Wind}>
          {[['Temperature', now?.temp != null ? `${now.temp}°C` : '—'], ['Wind Speed', now?.wind != null ? `${now.wind} km/h` : '—'], ['Wave Height', now?.wave != null ? `${now.wave} m` : '—'], ['Next 24 h risk', loading ? 'Loading…' : assess(hours.slice(0, 24)).level]].map(([k, v]) => (
            <p key={k} className="flex justify-between py-2"><span className="muted">{k}</span><b>{v}</b></p>
          ))}
          <p className="muted text-xs">Live forecast for Chennai from Open-Meteo.</p>
          <Link to="/alerts" className="btn mt-3 w-full">Plan Fishing Trip</Link>
        </Panel>
        <Panel title="Recent Activity" sub="Latest order requests and pledges" icon={Clock} className="lg:col-span-2">
          {activity.length === 0 ? <p className="muted text-sm">Nothing yet. Orders and pledges will appear here.</p> : (
            <div className="space-y-3">
              {activity.map((a) => (
                <div key={a.key} className="row"><div><p className="font-semibold">{a.title}</p><p className="muted text-sm">{a.meta}</p></div><b className="text-cyan-600">{inr(a.amount)}</b></div>
              ))}
            </div>
          )}
        </Panel>
      </div>
    </div>
  );
}
