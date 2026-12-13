import { FormEvent, useState } from 'react';
import { ALERTS, Listing } from '../data';

// Rule-based assistant: answers from the data on screen, with no external AI service.
function reply(question: string, listings: Listing[]) {
  const q = question.toLowerCase();
  if (/alert|weather|storm|sea|safe/.test(q))
    return `Sample alerts: ${ALERTS.map((a) => `${a.area} (${a.level})`).join(', ')}. Always check official IMD and INCOIS warnings.`;
  const match = listings.filter((l) => q.split(/\W+/).some((w) => w.length > 3 && `${l.fish} ${l.harbour}`.toLowerCase().includes(w)));
  if (match.length) return match.map((l) => `${l.fish}: ₹${l.pricePerKg}/kg, ${l.kg} kg at ${l.harbour}`).join('. ');
  if (/price|fish|stock|buy/.test(q)) return `We have ${listings.map((l) => l.fish).join(', ')}. Ask about any one for its price.`;
  return 'Ask me about fish prices, stock at a harbour, or sea alerts.';
}

export default function Chatbot({ listings }: { listings: Listing[] }) {
  const [log, setLog] = useState([{ me: false, text: 'Hello! Ask me about fish prices or sea alerts.' }]);
  const [text, setText] = useState('');

  const send = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setLog([...log, { me: true, text }, { me: false, text: reply(text, listings) }]);
    setText('');
  };

  return (
    <div className="card mx-auto max-w-xl">
      <div className="mb-3 h-80 space-y-2 overflow-y-auto">
        {log.map((m, i) => (
          <p key={i} className={`w-fit max-w-[85%] rounded-lg px-3 py-2 text-sm ${m.me ? 'ml-auto bg-cyan-700' : 'bg-white/10'}`}>{m.text}</p>
        ))}
      </div>
      <form onSubmit={send} className="flex gap-2">
        <input className="field" value={text} onChange={(e) => setText(e.target.value)} placeholder="Price of sardine?" />
        <button className="btn">Send</button>
      </form>
    </div>
  );
}
