import { ALERTS } from '../data';

const COLOR: Record<string, string> = { High: 'border-red-500 text-red-300', Medium: 'border-amber-400 text-amber-200', Low: 'border-emerald-400 text-emerald-300' };

export default function Alerts() {
  return (
    <div className="space-y-3">
      <h2 className="text-lg font-bold">Disaster and sea alerts</h2>
      {ALERTS.map((a) => (
        <div key={a.area} className={`card border-l-4 ${COLOR[a.level]}`}>
          <p className="text-xs font-bold uppercase">{a.level} · {a.area}</p>
          <p className="mt-1 text-sm text-slate-200">{a.text}</p>
        </div>
      ))}
    </div>
  );
}
