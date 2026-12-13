import { useState } from 'react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { RefreshCw, Waves } from 'lucide-react';
import { Panel } from './ui';
import { Level, PLACES, assess, useSea } from './sea';

const STYLE: Record<Level, [string, string]> = {
  High: ['bg-red-100 text-red-800', 'High risk: do not go out'],
  Caution: ['bg-amber-100 text-amber-900', 'Caution: small boats take care'],
  Lower: ['bg-emerald-100 text-emerald-800', 'Lower risk in this forecast'],
  Unknown: ['bg-slate-200 text-slate-800', 'Unknown: data incomplete'],
};
const compass = (d: number | null) => (d == null ? '' : ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(d / 45) % 8]);
const show = (v: number | null | undefined, unit: string, digits = 1) => (v == null ? '—' : `${v.toFixed(digits)} ${unit}`);
const label = (t: string) => `${t.slice(8, 10)}/${t.slice(5, 7)} ${t.slice(11, 16)}`;

export default function SeaAnalysis({ className = '' }: { className?: string }) {
  const [place, setPlace] = useState(PLACES[0]);
  const { hours, loading, error, at, refresh } = useSea(place);
  const now = hours[0];
  const day = assess(hours.slice(0, 24));

  return (
    <Panel title="Live Sea Analysis" sub="Forecast model data, times in IST" icon={Waves} className={className}>
      <div className="flex gap-2">
        <select className="field" value={place.name} onChange={(e) => setPlace(PLACES.find((p) => p.name === e.target.value)!)} aria-label="Harbour">
          {PLACES.map((p) => <option key={p.name}>{p.name}</option>)}
        </select>
        <button className="btn2 shrink-0" onClick={refresh}><RefreshCw size={15} />Refresh</button>
      </div>
      {loading && <p className="muted mt-4">Loading forecast…</p>}
      {error && <p role="alert" className="mt-4 rounded-lg bg-red-100 p-3 text-sm text-red-800">Could not load the forecast ({error}). Do not assume the sea is safe: check IMD and INCOIS.</p>}
      {now && (
        <>
          <div className={`mt-4 rounded-lg p-4 ${STYLE[day.level][0]}`}>
            <p className="font-bold">Next 24 hours: {STYLE[day.level][1]}</p>
            <p className="text-sm">{day.reasons.join(', ')}.</p>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[['Wave height', show(now.wave, 'm')], ['Wave period', show(now.period, 's')], ['Wave from', compass(now.dir) || '—'], ['Swell', show(now.swell, 'm')],
              ['Wind', `${show(now.wind, 'km/h', 0)} ${compass(now.windDir)}`], ['Gusts', show(now.gust, 'km/h', 0)], ['Sea temp', show(now.sst, '°C')], ['Air temp', show(now.temp, '°C')],
              ['Rain', show(now.rain, 'mm')], ['Visibility', show(now.visibility == null ? null : now.visibility / 1000, 'km')]].map(([k, v]) => (
              <div key={k} className="rounded-lg bg-sky-50/70 p-3"><p className="muted text-xs">{k}</p><p className="font-bold">{v}</p></div>
            ))}
          </div>
          {([['wave', 'Wave height (m), 72 hours', '#1193d4'], ['wind', 'Wind speed (km/h), 72 hours', '#0f766e']] as const).map(([key, title, color]) => (
            <div key={key} className="mt-5">
              <p className="mb-1 text-sm font-semibold">{title}</p>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={hours}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" tickFormatter={label} fontSize={11} minTickGap={40} />
                  <YAxis fontSize={11} width={32} />
                  <Tooltip labelFormatter={label} />
                  <Line dataKey={key} stroke={color} dot={false} strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ))}
          <h3 className="mb-2 mt-5 font-semibold">Outlook by day</h3>
          <div className="space-y-2">
            {[...new Set(hours.map((h) => h.time.slice(0, 10)))].map((d) => {
              const a = assess(hours.filter((h) => h.time.startsWith(d)));
              return <div key={d} className={`rounded-lg p-3 text-sm ${STYLE[a.level][0]}`}><b>{d.slice(8)}/{d.slice(5, 7)}: {a.level}</b> · {a.reasons.join(', ')}</div>;
            })}
          </div>
          <p className="muted mt-4 text-xs">
            Updated {at}. Data: <a className="underline" href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a> weather and marine models.
            Coastal accuracy is limited. Risk levels are a simple rule of thumb, not an official warning. Always check IMD and INCOIS before going to sea.
          </p>
        </>
      )}
    </Panel>
  );
}
