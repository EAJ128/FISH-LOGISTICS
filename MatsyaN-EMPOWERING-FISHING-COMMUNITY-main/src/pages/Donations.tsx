import { useT } from '../lang';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { DollarSign, Heart, School, Shield, Ship, Target, Users } from 'lucide-react';
import { PageTitle, Panel, Stats } from '../ui';
import { Pledge, useStored } from '../store';

const CAMPAIGNS = [
  [Shield, 'Emergency Relief Fund', 'Urgent', 'Supporting fishing families affected by storms', 25000],
  [Ship, 'New Fishing Boat for Community', 'Equipment', 'Help purchase a shared fishing vessel for small-scale fishers', 45000],
  [School, 'Fishing Skills Training Program', 'Education', 'Educational program for sustainable fishing techniques', 10000],
] as const;
const HELPS = ['Emergency supplies for affected families', 'Safety equipment for fishing operations', 'Community training programmes', 'Shared fishing equipment'];
const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export default function Donations() {
  const t = useT();
  const [amount, setAmount] = useState(0);
  const [pledges, , error] = useStored<Pledge>('pledges');
  const total = pledges.reduce((s, p) => s + p.amount, 0);
  return (
    <div className="wrap py-8">
      <PageTitle icon={Heart} title={t('Community Donations')} sub={t('Support fishing communities and build a stronger future together')} />
      {error && <p role="alert" className="mb-6 rounded-lg bg-red-100 p-3 text-sm text-red-800">{t(error)}</p>}
      <Stats items={[[DollarSign, inr(total), t('Total Pledged')], [Heart, String(pledges.length), t('Pledges')], [Users, String(new Set(pledges.map((p) => p.name)).size), t('Supporters')], [Target, String(CAMPAIGNS.length), t('Campaigns')]]} />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <h2 className="h2">{t('Campaigns')}</h2>
          {CAMPAIGNS.map(([Icon, title, tag, text, goal]) => {
            const mine = pledges.filter((p) => p.campaign === title);
            const raised = mine.reduce((s, p) => s + p.amount, 0);
            return (
              <div key={title} className="card">
                <div className="flex items-center gap-3"><span className="grad rounded-full p-3"><Icon size={20} /></span>
                  <h3 className="flex-1 text-lg font-semibold">{t(title)}</h3>
                  <span className={`rounded-full px-3 py-0.5 text-xs font-bold ${tag === 'Urgent' ? 'bg-red-100 text-red-700' : 'bg-sky-100'}`}>{t(tag)}</span></div>
                <p className="muted my-4">{t(text)}</p>
                <p className="flex justify-between text-sm"><span className="muted">{t('Progress')}</span><b>{t('{raised} of {goal}', { raised: inr(raised), goal: inr(goal) })}</b></p>
                <div className="my-2 h-2.5 overflow-hidden rounded-full bg-sky-100"><div className="h-full bg-[#1193d4]" style={{ width: `${Math.min(100, (raised / goal) * 100)}%` }} /></div>
                <p className="muted text-sm">{t(mine.length === 1 ? '{n} pledge' : '{n} pledges', { n: mine.length })}</p>
                <Link to="/payment" state={{ campaign: title }} className="btn mt-4 w-full"><Heart size={16} />{t('Pledge Now')}</Link>
              </div>
            );
          })}
        </div>
        <div className="space-y-6">
          <Panel title={t('Quick Pledge')} icon={DollarSign}>
            <div className="grid grid-cols-3 gap-2">{[100, 500, 1000].map((v) => <button key={v} className={`btn2 ${amount === v ? '!border-[#1193d4]' : ''}`} onClick={() => setAmount(v)}>{inr(v)}</button>)}</div>
            <label className="mt-4 block text-sm font-semibold">{t('Custom Amount (₹)')}<input type="number" min={1} className="field mt-1" placeholder={t('Enter amount')} value={amount || ''} onChange={(e) => setAmount(Number(e.target.value))} /></label>
            <Link to="/payment" state={{ amount }} className="btn mt-4 w-full"><Heart size={16} />{t('Pledge {amount}', { amount: inr(amount) })}</Link>
          </Panel>
          <Panel title={t('How Your Support Helps')}><ul className="muted list-disc space-y-2 pl-5 text-sm">{HELPS.map((h) => <li key={h}>{t(h)}</li>)}</ul></Panel>
          <Panel title={t('Recent Pledges')}>
            {pledges.length === 0 ? <p className="muted text-sm">{t('No pledges yet.')}</p> : (
              <div className="space-y-3">{pledges.slice(0, 6).map((p) => <div key={p.id} className="row"><div><p className="font-semibold">{p.name === 'Anonymous' ? t(p.name) : p.name}</p><p className="muted text-sm">{t(p.campaign)}</p></div><div className="text-right"><b className="text-[#1193d4]">{inr(p.amount)}</b><p className="muted text-xs">{p.at}</p></div></div>)}</div>
            )}
          </Panel>
        </div>
      </div>
    </div>
  );
}
