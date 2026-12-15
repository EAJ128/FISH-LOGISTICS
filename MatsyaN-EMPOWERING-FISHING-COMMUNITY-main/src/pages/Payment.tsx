import { useT } from '../lang';
import { FormEvent, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { Pledge, useStored } from '../store';

export default function Payment() {
  const t = useT();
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
      <Link to="/donations" className="btn">{t('Back to Donations')}</Link>
      <div className="card mx-auto mt-8 max-w-lg">
        <h1 className="h2 flex items-center gap-2"><Heart />{t('Make a Pledge')}</h1>
        {done ? <p role="status" className="mt-4 font-semibold text-emerald-700">{t('Pledge recorded. Thank you.')}</p> : (
          <form onSubmit={submit} className="mt-4 space-y-4">
            <input name="name" placeholder={t('Your name (optional)')} maxLength={40} className="field" />
            <select name="campaign" defaultValue={state?.campaign} className="field">
              {['Emergency Relief Fund', 'New Fishing Boat for Community', 'Fishing Skills Training Program'].map((c) => <option key={c} value={c}>{t(c)}</option>)}
            </select>
            <input name="amount" type="number" required min={1} defaultValue={state?.amount || ''} placeholder={t('Amount (₹)')} className="field" />
            {error && <p role="alert" className="text-sm text-red-700">{t(error)}</p>}
            <button className="btn w-full">{t('Record Pledge')}</button>
          </form>
        )}
      </div>
    </div>
  );
}
