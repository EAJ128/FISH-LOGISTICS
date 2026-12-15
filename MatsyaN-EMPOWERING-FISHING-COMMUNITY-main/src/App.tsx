import { useEffect, useState } from 'react';
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { Bot, FishSymbol, Heart, LayoutGrid, ShoppingCart, TriangleAlert, Languages } from 'lucide-react';
import { Lang, LangContext } from './lang';
import { TA } from './ta';
import { Notify } from './ui';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Assistant from './pages/Assistant';
import Alerts from './pages/Alerts';
import Donations from './pages/Donations';
import Payment from './pages/Payment';
import Marketplace from './pages/Marketplace';

const NAV = [['/', 'Home', FishSymbol], ['/dashboard', 'Dashboard', LayoutGrid], ['/assistant', 'AI Assistant', Bot], ['/alerts', 'Disaster Alerts', TriangleAlert], ['/donations', 'Donations', Heart], ['/marketplace', 'Marketplace', ShoppingCart]] as const;

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0); // braces matter: newer browsers return a Promise here
  }, [pathname]);
  return null;
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => { try { return localStorage.getItem('fl-lang') === 'ta' ? 'ta' : 'en'; } catch { return 'en'; } });
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem('fl-lang', lang); } catch { /* storage blocked */ }
  }, [lang]);
  const t = (en: string) => (lang === 'ta' && TA[en]) || en;
  const [toast, setToast] = useState('');
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 6000);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <LangContext.Provider value={lang}>
    <Notify.Provider value={setToast}>
      <BrowserRouter>
        <ScrollTop />
        <header className="grad sticky top-0 z-10 shadow-lg shadow-sky-100">
          <div className="wrap flex flex-wrap items-center justify-between gap-2 py-4">
            <Link to="/" className="flex items-center gap-2 text-2xl font-bold"><FishSymbol size={30} />{t('Fish Logistics')}</Link>
            <nav className="flex flex-wrap gap-1">
              {NAV.map(([to, label, Icon]) => (
                <NavLink key={to} to={to} end className={({ isActive }) => `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${isActive ? 'bg-white/25' : 'hover:bg-white/15'}`}><Icon size={16} />{t(label)}</NavLink>
              ))}
              <button onClick={() => setLang(lang === 'en' ? 'ta' : 'en')} aria-label="Change language" className="flex items-center gap-2 rounded-lg border border-white/60 px-3 py-2 text-sm font-semibold hover:bg-white/15"><Languages size={16} />{lang === 'en' ? 'தமிழ்' : 'English'}</button>
            </nav>
          </div>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/assistant" element={<Assistant />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/donations" element={<Donations />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        {toast && <p role="status" className="fixed bottom-4 left-1/2 z-20 w-max max-w-[90vw] -translate-x-1/2 rounded-lg bg-[#12244d] px-4 py-3 text-sm text-white shadow-xl">{toast}</p>}
      </BrowserRouter>
    </Notify.Provider>
    </LangContext.Provider>
  );
}
