import { useT } from '../lang';
import { FormEvent, useState } from 'react';
import { Bot, Cloud, FishSymbol, Lightbulb, MessageSquare, Navigation, Send, TrendingUp } from 'lucide-react';
import { PageTitle, Panel } from '../ui';

const QUICK = [[Navigation, "What's the best fishing spot for today?"], [Cloud, 'Check weather conditions for tomorrow'], [FishSymbol, 'Recommend sustainable fishing practices'], [TrendingUp, 'Analyze my recent catch data']] as const;
const CAPABILITIES = ['Weather guidance', 'Fishing safety pointers', 'Market and pricing insights', 'Sustainable fishing guidance'];

// Scripted demo replies; no AI service is connected.
function reply(q: string) {
  const t = q.toLowerCase();
  if (/spot|where|இடம்|எங்கே|எங்கு/.test(t)) return 'I have no fish-location data. Ask local fishers, check INCOIS fishing zone advisories, and check the sea forecast on the Disaster Alerts page first.';
  if (/weather|wind|storm|வானிலை|காற்று|புயல்|மழை|அலை/.test(t)) return 'Open the Disaster Alerts page for the live wave and wind forecast, and check IMD and INCOIS before going to sea.';
  if (/sustain|நிலையான/.test(t)) return 'Use the right mesh size, release juveniles, respect seasonal fishing bans and never dump old nets.';
  if (/catch|price|market|data|விலை|சந்தை|தரவு/.test(t)) return 'Open the Dashboard for current listings, order requests and pledges, or the Marketplace for prices.';
  return 'Ask me about fishing spots, weather, sustainable practices or your catch data.';
}
const now = () => new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

export default function Assistant() {
  const t = useT();
  const [log, setLog] = useState([{ me: false, at: now(), text: "Hello! I'm your fishing assistant. How can I assist you today?" }]);
  const [text, setText] = useState('');
  const ask = (q: string) => {
    if (!q.trim()) return;
    setLog((l) => [...l, { me: true, at: now(), text: q }, { me: false, at: now(), text: reply(q) }]);
    setText('');
  };
  return (
    <div className="wrap py-8">
      <PageTitle icon={Bot} title={t('AI Assistant')} sub={t('Insights for your fishing operations')} />
      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title={t('Chat with AI Assistant')} sub={t('Ask about weather, fishing spots, market trends and more')} icon={MessageSquare} className="lg:col-span-2">
          <div className="h-96 space-y-3 overflow-y-auto">
            {log.map((m, i) => (
              <div key={i} className={`w-fit max-w-[80%] rounded-lg p-3 ${m.me ? 'grad ml-auto' : 'bg-sky-50'}`}><p>{m.me ? m.text : t(m.text)}</p><p className="text-xs opacity-60">{m.at}</p></div>
            ))}
          </div>
          <form className="mt-3 flex gap-2" onSubmit={(e: FormEvent) => { e.preventDefault(); ask(text); }}>
            <input className="field" placeholder={t('Ask me anything about fishing...')} value={text} onChange={(e) => setText(e.target.value)} />
            <button className="btn" aria-label={t('Send')}><Send size={16} /></button>
          </form>
        </Panel>
        <div className="space-y-6">
          <Panel title={t('Quick Questions')} icon={Lightbulb}>
            <div className="space-y-3">{QUICK.map(([Icon, q]) => <button key={q} className="btn2 w-full !justify-start text-left" onClick={() => ask(t(q))}><Icon size={16} className="shrink-0" />{t(q)}</button>)}</div>
          </Panel>
          <Panel title={t('AI Capabilities')}><ul className="muted list-disc space-y-2 pl-5 text-sm">{CAPABILITIES.map((c) => <li key={c}>{t(c)}</li>)}</ul></Panel>
        </div>
      </div>
    </div>
  );
}
