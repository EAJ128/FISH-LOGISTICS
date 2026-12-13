import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, DollarSign, Heart, MapPin, School, Shield, Ship, Target, Users } from 'lucide-react';
import { PageTitle, Panel, Stats, useNotify } from '../ui';

const CAMPAIGNS = [
  [Shield, 'Emergency Relief Fund', 'Coastal Region', 'Urgent', 'Supporting fishing families affected by storms', 12450, 25000, 156, 22],
  [Ship, 'New Fishing Boat for Community', 'Harbor Bay', 'Equipment', 'Help purchase a shared fishing vessel for small-scale fishers', 8900, 45000, 89, 45],
  [School, 'Fishing Skills Training Program', 'Training Center', 'Education', 'Educational program for sustainable fishing techniques', 3200, 10000, 34, 30],
] as const;
const RECENT = [['Anonymous', 'Emergency Relief', 100, 2], ['Maria S.', 'Training Program', 50, 4], ['John D.', 'New Boat Fund', 75, 6], ['Anonymous', 'Emergency Relief', 200, 8]] as const;
const HELPS = ['$25 provides emergency supplies for one family', '$50 funds safety equipment', '$100 supports community training', '$500 helps purchase fishing equipment'];

export default function Donations() {
  const notify = useNotify();
  const [amount, setAmount] = useState(0);
  return (
    <div className="wrap py-8">
      <PageTitle icon={Heart} title="Community Donations" sub="Support fishing communities and build a stronger future together" />
      <p className="mb-6 rounded-lg bg-amber-100 p-3 text-sm text-amber-900">Demo only: campaigns and figures are made-up samples, and no money can be donated.</p>
      <Stats items={[[Users, '1,247', 'Families Helped'], [DollarSign, '$89,450', 'Total Donated'], [Target, '12', 'Active Campaigns'], [Heart, '2,156', 'Community Members']]} />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="flex justify-between"><h2 className="h2">Sample Campaigns</h2><button className="btn2" onClick={() => notify('Demo: starting campaigns is not available.')}>Start Campaign</button></div>
          {CAMPAIGNS.map(([Icon, title, place, tag, text, raised, goal, donors, days]) => (
            <div key={title} className="card">
              <div className="flex items-center gap-3"><span className="grad rounded-full p-3"><Icon size={20} /></span>
                <div className="flex-1"><h3 className="text-lg font-semibold">{title}</h3><p className="muted flex items-center gap-1 text-sm"><MapPin size={13} />{place}</p></div>
                <span className={`rounded-full px-3 py-0.5 text-xs font-bold ${tag === 'Urgent' ? 'bg-red-100 text-red-700' : 'bg-sky-100'}`}>{tag}</span></div>
              <p className="muted my-4">{text}</p>
              <p className="flex justify-between text-sm"><span className="muted">Progress</span><b>${raised.toLocaleString('en-US')} of ${goal.toLocaleString('en-US')}</b></p>
              <div className="my-2 h-2.5 rounded-full bg-sky-100"><div className="h-full rounded-full bg-[#1193d4]" style={{ width: `${(raised / goal) * 100}%` }} /></div>
              <p className="muted flex justify-between text-sm"><span className="flex items-center gap-1"><Users size={13} />{donors} donors</span><span className="flex items-center gap-1"><Calendar size={13} />{days} days left</span></p>
              <div className="mt-4 flex gap-2"><Link to="/payment" className="btn flex-1"><Heart size={16} />Donate Now</Link><button className="btn2" onClick={() => notify(text)}>Learn More</button></div>
            </div>
          ))}
        </div>
        <div className="space-y-6">
          <Panel title="Quick Donation" sub="Try the demo flow" icon={DollarSign}>
            <div className="grid grid-cols-3 gap-2">{[25, 50, 100].map((v) => <button key={v} className={`btn2 ${amount === v ? '!border-[#1193d4]' : ''}`} onClick={() => setAmount(v)}>${v}</button>)}</div>
            <label className="mt-4 block text-sm font-semibold">Custom Amount<input type="number" min={0} className="field mt-1" placeholder="Enter amount" value={amount || ''} onChange={(e) => setAmount(Number(e.target.value))} /></label>
            <Link to="/payment" state={{ amount }} className="btn mt-4 w-full"><Heart size={16} />Donate ${amount}</Link>
          </Panel>
          <Panel title="How Your Donation Helps"><ul className="muted space-y-2 text-sm">{HELPS.map((h) => <li key={h}>{h}</li>)}</ul></Panel>
          <Panel title="Recent Donations" sub="Sample entries">
            <div className="space-y-3">{RECENT.map(([who, what, sum, h], i) => <div key={i} className="row"><div><p className="font-semibold">{who}</p><p className="muted text-sm">{what}</p></div><div className="text-right"><b className="text-[#1193d4]">${sum}</b><p className="muted text-xs">{h}h ago</p></div></div>)}</div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
