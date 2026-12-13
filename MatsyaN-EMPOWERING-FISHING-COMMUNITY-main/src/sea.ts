import { useEffect, useState } from 'react';

// Live forecasts from Open-Meteo (free for non-commercial use, attribution required).
export const PLACES = [
  { name: 'Chennai', lat: 13.1, lon: 80.4 },
  { name: 'Nagapattinam', lat: 10.77, lon: 79.95 },
  { name: 'Rameswaram', lat: 9.28, lon: 79.4 },
  { name: 'Thoothukudi', lat: 8.75, lon: 78.3 },
  { name: 'Kanyakumari', lat: 8.0, lon: 77.55 },
  { name: 'Kochi', lat: 9.95, lon: 76.15 },
];
export type Place = (typeof PLACES)[number];

export interface Hour { time: string; wave: number | null; period: number | null; dir: number | null; swell: number | null; sst: number | null; wind: number | null; gust: number | null; windDir: number | null; rain: number | null; temp: number | null; visibility: number | null }
export type Level = 'High' | 'Caution' | 'Lower' | 'Unknown';

async function get(url: string, signal: AbortSignal) {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()).hourly;
}

export async function loadSea({ lat, lon }: Place, signal: AbortSignal): Promise<Hour[]> {
  const common = `latitude=${lat}&longitude=${lon}&forecast_days=3&timezone=Asia%2FKolkata`;
  const [m, w] = await Promise.all([
    get(`https://marine-api.open-meteo.com/v1/marine?${common}&hourly=wave_height,wave_period,wave_direction,swell_wave_height,sea_surface_temperature`, signal),
    get(`https://api.open-meteo.com/v1/forecast?${common}&hourly=wind_speed_10m,wind_gusts_10m,wind_direction_10m,precipitation,temperature_2m,visibility`, signal),
  ]);
  const wi = new Map<string, number>(w.time.map((t: string, i: number) => [t, i]));
  const hourStart = new Date(Date.now() + 5.5 * 3600_000).toISOString().slice(0, 13); // current hour in IST
  return (m.time as string[]).map((time, i) => {
    const j = wi.get(time) ?? -1;
    return {
      time, wave: m.wave_height[i], period: m.wave_period[i], dir: m.wave_direction[i], swell: m.swell_wave_height[i], sst: m.sea_surface_temperature[i],
      wind: w.wind_speed_10m[j] ?? null, gust: w.wind_gusts_10m[j] ?? null, windDir: w.wind_direction_10m[j] ?? null,
      rain: w.precipitation[j] ?? null, temp: w.temperature_2m[j] ?? null, visibility: w.visibility[j] ?? null,
    };
  }).filter((h) => h.time.slice(0, 13) >= hourStart);
}

/** Rule of thumb for small boats. Not an official warning. Missing data is never treated as calm. */
export function assess(hours: Hour[]): { level: Level; reasons: string[] } {
  if (!hours.length) return { level: 'Unknown', reasons: ['No forecast data.'] };
  const max = (k: 'wave' | 'wind' | 'gust') => Math.max(...hours.map((h) => h[k] ?? -1));
  const wave = max('wave'), wind = max('wind'), gust = max('gust');
  const reasons = [`Peak waves ${wave < 0 ? 'unknown' : wave.toFixed(1) + ' m'}`, `peak wind ${wind < 0 ? 'unknown' : Math.round(wind) + ' km/h'}`, `peak gusts ${gust < 0 ? 'unknown' : Math.round(gust) + ' km/h'}`];
  if (wave >= 2.5 || wind >= 45 || gust >= 60) return { level: 'High', reasons };
  if (hours.some((h) => h.wave == null || h.wind == null || h.gust == null)) return { level: 'Unknown', reasons };
  if (wave >= 1.5 || wind >= 30 || gust >= 45) return { level: 'Caution', reasons };
  return { level: 'Lower', reasons };
}

export function useSea(place: Place) {
  const [state, setState] = useState<{ hours: Hour[]; loading: boolean; error: string; at: string }>({ hours: [], loading: true, error: '', at: '' });
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const ctrl = new AbortController();
    setState({ hours: [], loading: true, error: '', at: '' });
    loadSea(place, ctrl.signal)
      .then((hours) => setState({ hours, loading: false, error: '', at: new Date().toLocaleTimeString('en-IN') }))
      .catch((e) => { if (!ctrl.signal.aborted) setState({ hours: [], loading: false, error: String(e.message), at: '' }); });
    return () => ctrl.abort();
  }, [place, tick]);
  return { ...state, refresh: () => setTick((t) => t + 1) };
}
