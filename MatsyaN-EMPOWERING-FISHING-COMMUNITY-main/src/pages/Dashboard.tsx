import { Clock, DollarSign, FishSymbol, MapPin, Users, Wind } from 'lucide-react';
import { Panel, PageTitle } from '../ui';
import { PLACES, assess, useSea } from '../sea';
import { Link } from 'react-router-dom';

const STATS = [['Total Catches', '1,247', '+12%', FishSymbol], ['Revenue This Month', '$8,450', '+18%', DollarSign], ['Active Trips', '23', '+5%', MapPin], ['Community Members', '2,156', '+25%', Users]] as const;
const ACTIVITY = [['Catch recorded', 'North Bay • 2 hours ago', '45kg Tuna'], ['Weather alert', 'East Coast • 4 hours ago', 'Strong winds'], ['Sale completed', 'Harbor Market • 6 hours ago', '$340'], ['Trip planned', 'Deep Waters • 8 hours ago', 'Tomorrow 6 AM']];

export default function Dashboard() {
  const { hours, loading } = useSea(PLACES[0]);
  const now = hours[0];
  return (
    <div className="wrap py-8">
      <PageTitle title="Dashboard" sub="Welcome back! Here's what's happening with your fishing operations." />
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STATS.map(([label, value, change, Icon]) => (
          <div key={label} className="card">
            <div className="muted flex justify-between text-sm">{label}<Icon size={16} className="text-[#1193d4]" /></div>
            <p className="mt-2 text-2xl font-bold">{value}</p><p className="text-xs text-cyan-600">{change} from last month</p>
          </div>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title="Current Conditions" icon={Wind}>
          {[['Temperature', now?.temp != null ? `${now.temp}°C` : '—'], ['Wind Speed', now?.wind != null ? `${now.wind} km/h` : '—'], ['Wave Height', now?.wave != null ? `${now.wave} m` : '—'], ['Next 24 h risk', loading ? 'Loading…' : assess(hours.slice(0, 24)).level]].map(([k, v]) => (
            <p key={k} className="flex justify-between py-2"><span className="muted">{k}</span><b>{v}</b></p>
          ))}
          <p className="muted text-xs">Live forecast for Chennai from Open-Meteo.</p>
          <Link to="/alerts" className="btn mt-3 w-full">Plan Fishing Trip</Link>
        </Panel>
        <Panel title="Recent Activity" sub="Your latest fishing operations and community updates" icon={Clock} className="lg:col-span-2">
          <div className="space-y-3">
            {ACTIVITY.map(([title, meta, value]) => (
              <div key={title} className="row"><div><p className="font-semibold">{title}</p><p className="muted text-sm">{meta}</p></div><b className="text-cyan-600">{value}</b></div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
