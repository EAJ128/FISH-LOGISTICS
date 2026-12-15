import { useT } from './lang';
import { FormEvent, useState } from 'react';
import { X } from 'lucide-react';

export interface Line { id: number; name: string; qty: number; unit: string; amount: number }
export interface Buyer { name: string; phone: string; address: string; payment: string }

const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;
// Optional: set VITE_UPI_ID in Vercel to let buyers pay straight to that UPI ID.
const UPI = (import.meta as unknown as { env: Record<string, string | undefined> }).env.VITE_UPI_ID;
const PAY_NOW = 'UPI (pay now)';
const METHODS = [...(UPI ? [PAY_NOW] : []), 'Cash on Delivery', 'UPI on Delivery'];

export default function Checkout({ lines, error, onClose, onPlace }: { lines: Line[]; error: string; onClose: () => void; onPlace: (b: Buyer) => Promise<boolean> }) {
  const t = useT();
  const [method, setMethod] = useState(METHODS[0]);
  const [busy, setBusy] = useState(false);
  const [placed, setPlaced] = useState<{ total: number; method: string } | null>(null);
  const total = lines.reduce((s, l) => s + l.amount, 0);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = (k: string) => String(f.get(k)).trim();
    setBusy(true);
    if (await onPlace({ name: text('name'), phone: text('phone'), address: text('address'), payment: method })) setPlaced({ total, method });
    setBusy(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/60 p-4">
      <div role="dialog" aria-modal="true" aria-label={t('Payment')} className="card my-6 w-full max-w-lg">
        <div className="flex items-center justify-between"><h2 className="h2">{t(placed ? 'Order placed' : 'Payment')}</h2>
          <button aria-label={t('Close')} onClick={onClose}><X /></button></div>
        {placed ? (
          <div role="status" className="mt-4 space-y-4">
            <p>{t('Your order of {total} has been placed. Payment: {method}.', { total: inr(placed.total), method: t(placed.method) })}</p>
            {placed.method === PAY_NOW && <a className="btn w-full" href={`upi://pay?pa=${encodeURIComponent(UPI!)}&pn=${encodeURIComponent('Fish Logistics')}&am=${placed.total}&cu=INR`}>{t('Open UPI app to pay {total}', { total: inr(placed.total) })}</a>}
            <button className="btn2 w-full" onClick={onClose}>{t('Continue Shopping')}</button>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-4 space-y-4">
            <ul className="divide-y text-sm">
              {lines.map((l) => <li key={l.id} className="flex justify-between gap-3 py-2"><span>{t(l.name)} × {l.qty} {t(l.unit)}</span><b>{inr(l.amount)}</b></li>)}
              <li className="flex justify-between py-2 text-lg font-bold"><span>{t('Total')}</span><span>{inr(total)}</span></li>
            </ul>
            <input name="name" required maxLength={40} pattern=".*\S.*" placeholder={t('Full name')} autoComplete="name" className="field" />
            <input name="phone" required pattern="[0-9]{10}" title={t('10-digit mobile number')} inputMode="numeric" placeholder={t('Mobile number (10 digits)')} autoComplete="tel-national" className="field" />
            <textarea name="address" required minLength={5} maxLength={200} placeholder={t('Delivery address')} autoComplete="street-address" className="field" />
            <fieldset className="space-y-2"><legend className="font-semibold">{t('Payment method')}</legend>
              {METHODS.map((m) => <label key={m} className="flex items-center gap-2 rounded-lg border p-3 text-sm"><input type="radio" name="method" checked={method === m} onChange={() => setMethod(m)} />{t(m)}</label>)}
            </fieldset>
            {error && <p role="alert" className="text-sm text-red-700">{t(error)}</p>}
            <button className="btn w-full" disabled={busy}>{busy ? t('Placing order…') : `${t('Place Order')} · ${inr(total)}`}</button>
          </form>
        )}
      </div>
    </div>
  );
}
