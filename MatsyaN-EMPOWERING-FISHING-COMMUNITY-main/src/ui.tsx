import { ReactNode, createContext, useContext } from 'react';
import { LucideIcon } from 'lucide-react';

/** Short pop-up message used by demo buttons. */
export const Notify = createContext<(message: string) => void>(() => {});
export const useNotify = () => useContext(Notify);

export function PageTitle({ icon: Icon, title, sub }: { icon?: LucideIcon; title: string; sub: string }) {
  return (
    <div className="mb-8 flex items-center gap-4">
      {Icon && <span className="grad rounded-full p-3"><Icon /></span>}
      <div><h1 className="text-3xl font-bold">{title}</h1><p className="muted">{sub}</p></div>
    </div>
  );
}

export function Stats({ items }: { items: [LucideIcon, string, string][] }) {
  return (
    <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
      {items.map(([Icon, value, label]) => (
        <div key={label} className="card text-center">
          <Icon className="mx-auto mb-2 text-[#1193d4]" />
          <p className="text-2xl font-bold">{value}</p><p className="muted text-sm">{label}</p>
        </div>
      ))}
    </div>
  );
}

export function Panel({ title, sub, icon: Icon, children, className = '' }: { title: string; sub?: string; icon?: LucideIcon; children: ReactNode; className?: string }) {
  return (
    <section className={`card ${className}`}>
      <h2 className="h2 flex items-center gap-2">{Icon && <Icon size={20} className="text-[#1193d4]" />}{title}</h2>
      {sub && <p className="muted text-sm">{sub}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}
