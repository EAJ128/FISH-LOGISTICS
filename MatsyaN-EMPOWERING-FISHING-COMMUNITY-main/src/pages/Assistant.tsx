import { FormEvent, useState } from 'react';
import { Bot, Cloud, FishSymbol, Lightbulb, MessageSquare, Navigation, Send, TrendingUp } from 'lucide-react';
import { PageTitle, Panel } from '../ui';

const QUICK = [[Navigation, "What's the best fishing spot for today?"], [Cloud, 'Check weather conditions for tomorrow'], [FishSymbol, 'Recommend sustainable fishing practices'], [TrendingUp, 'Analyze my recent catch data']] as const;
const CAPABILITIES = ['Weather guidance', 'Fishing safety pointers', 'Market and pricing insights', 'Sustainable fishing guidance'];

// Scripted demo replies; no AI service is connected.
function reply(q: string) {
  const t = q.toLowerCase();
  if (/spot|where/.test(t)) return 'I have no fish-location data. Ask local fishers, check INCOIS fishing zone advisories, and check the sea forecast on the Disaster Alerts page first.';
  if (/weather|wind|storm/.test(t)) return 'Open the Disaster Alerts page for the live wave and wind forecast, and check IMD and INCOIS before going to sea.';
  if (/sustain/.test(t)) return 'Use the right mesh size, release juveniles, respect seasonal fishing bans and never dump old nets.';
  if (/catch|price|market|data/.test(t)) return 'Open the Dashboard for current listings, order requests and pledges, or the Marketplace for prices.';
  return 'Ask me about fishing spots, weather, sustainable practices or your catch data.';
}
const now = () => new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

export default function Assistant() {
  const [log, setLog] = useState([{ me: false, at: now(), text: "Hello! I'm your fishing assistant (demo). How can I assist you today?" }]);
  const [text, setText] = useState('');
  const ask = (q: string) => {
    if (!q.trim()) return;
    setLog((l) => [...l, { me: true, at: now(), text: q }, { me: false, at: now(), text: reply(q) }]);
    setText('');
  };
  return (
    <div className="wrap py-8">
      <PageTitle icon={Bot} title="AI Assistant" sub="Insights for your fishing operations (scripted demo)" />
      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title="Chat with AI Assistant" sub="Ask about weather, fishing spots, market trends and more" icon={MessageSquare} className="lg:col-span-2">
          <div className="h-96 space-y-3 overflow-y-auto">
            {log.map((m, i) => (
              <div key={i} className={`w-fit max-w-[80%] rounded-lg p-3 ${m.me ? 'grad ml-auto' : 'bg-sky-50'}`}><p>{m.text}</p><p className="text-xs opacity-60">{m.at}</p></div>
            ))}
          </div>
          <form className="mt-3 flex gap-2" onSubmit={(e: FormEvent) => { e.preventDefault(); ask(text); }}>
            <input className="field" placeholder="Ask me anything about fishing..." value={text} onChange={(e) => setText(e.target.value)} />
            <button className="btn" aria-label="Send"><Send size={16} /></button>
          </form>
        </Panel>
        <div className="space-y-6">
          <Panel title="Quick Questions" icon={Lightbulb}>
            <div className="space-y-3">{QUICK.map(([Icon, q]) => <button key={q} className="btn2 w-full !justify-start text-left" onClick={() => ask(q)}><Icon size={16} className="shrink-0" />{q}</button>)}</div>
          </Panel>
          <Panel title="AI Capabilities"><ul className="muted list-disc space-y-2 pl-5 text-sm">{CAPABILITIES.map((c) => <li key={c}>{c}</li>)}</ul></Panel>
        </div>
      </div>
    </div>
  );
}
