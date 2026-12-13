import { FormEvent, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { Pledge, useStored } from '../store';

export default function Payment() {
  const state = useLocation().state as { amount?: number; campaign?: string } | null;
  const [, addPledge, error] = useStored<Pledge>('pledges');
  const [done, setDone] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const amount = Number(f.get('amount'));
    if (!(amount > 0)) return;
    const ok = await addPledge({ id: Date.now(), name: String(f.get('name')).trim() || 'Anonymous', campaign: String(f.get('campaign')), amount, at: new Date().toLocaleDateString('en-IN') });
    if (ok) setDone(true);
  };

  return (
    <div className="wrap py-16">
      <Link to="/donations" className="btn">Back to Donations</Link>
      <div className="card mx-auto mt-8 max-w-lg">
        <h1 className="h2 flex items-center gap-2"><Heart />Make a Pledge</h1>
        <p className="mt-3 rounded-lg bg-amber-100 p-3 text-sm text-amber-900">No money is collected and no card details are needed.</p>
        {done ? <p role="status" className="mt-4 font-semibold text-emerald-700">Pledge recorded. Thank you.</p> : (
          <form onSubmit={submit} className="mt-4 space-y-4">
            <input name="name" placeholder="Your name (optional)" maxLength={40} className="field" />
            <select name="campaign" defaultValue={state?.campaign} className="field">
              {['Emergency Relief Fund', 'New Fishing Boat for Community', 'Fishing Skills Training Program'].map((c) => <option key={c}>{c}</option>)}
            </select>
            <input name="amount" type="number" required min={1} defaultValue={state?.amount || ''} placeholder="Amount (₹)" className="field" />
            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
            <button className="btn w-full">Record Pledge</button>
          </form>
        )}
      </div>
    </div>
  );
}
