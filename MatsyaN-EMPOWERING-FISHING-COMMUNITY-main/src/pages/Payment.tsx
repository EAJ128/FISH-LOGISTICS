import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CreditCard } from 'lucide-react';

export default function Payment() {
  const amount = (useLocation().state as { amount?: number } | null)?.amount;
  const [done, setDone] = useState(false);
  return (
    <div className="wrap py-16">
      <Link to="/donations" className="btn">Back to Donations</Link>
      <div className="card mx-auto mt-8 max-w-lg">
        <h1 className="h2 flex items-center gap-2"><CreditCard />Payment Details (Demo)</h1>
        <p className="mt-3 rounded-lg bg-amber-100 p-3 text-sm text-amber-900">No payment gateway is connected. Card fields are switched off, so never enter real card details here.</p>
        {[['Card Number', '•••• •••• •••• ••••'], ['Expiry Date', 'MM/YY'], ['CVV', '•••']].map(([label, ph]) => (
          <label key={label} className="mt-4 block text-sm font-semibold">{label}<input disabled className="field mt-1 cursor-not-allowed" placeholder={ph} /></label>
        ))}
        <button className="btn mt-6 w-full" onClick={() => setDone(true)}>Simulate Payment{amount ? ` of $${amount}` : ''}</button>
        {done && <p role="status" className="mt-3 text-center text-sm font-semibold text-emerald-700">Demo complete. No money was charged.</p>}
      </div>
    </div>
  );
}
