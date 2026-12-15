import { useT } from '../lang';
import { Link } from 'react-router-dom';
import { Anchor, ArrowRight, Compass, FishSymbol, Shield, TrendingUp, Users, Waves } from 'lucide-react';

const FEATURES = [
  [Shield, 'Safe Fishing', 'Weather updates, safety protocols and emergency assistance for secure fishing operations.'],
  [TrendingUp, 'Sustainable Marketplace', 'Connect directly with buyers, get fair prices, and promote sustainable fishing practices.'],
  [Compass, 'Smart Navigation', 'Fishing spot recommendations and route planning for better catches.'],
  [Users, 'Community Support', 'Join a network of fishers sharing knowledge, resources, and mutual support.'],
] as const;

export default function Home() {
  const t = useT();
  return (
    <>
      <section className="wrap py-16 text-center">
        <div className="relative mx-auto w-32"><FishSymbol size={120} className="text-[#1193d4]" /><Waves size={48} className="absolute bottom-2 right-0 text-[#2adcec]" /></div>
        <h1 className="mt-4 text-5xl font-extrabold sm:text-7xl">{t('Empowering')}<br /><span className="text-[#1193d4]">{t('Fishing Communities')}</span></h1>
        <p className="muted mx-auto mt-5 max-w-2xl text-lg">{t('Your platform for safe fishing, a sustainable marketplace, disaster preparedness and community support.')}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/dashboard" className="btn">{t('Get Started')} <ArrowRight size={16} /></Link>
          <Link to="/marketplace" className="btn2 text-[#1193d4]">{t('Explore Marketplace')}</Link>
        </div>
      </section>
      <section className="wrap py-12 text-center">
        <h2 className="text-4xl font-bold">{t('Everything You Need to Thrive')}</h2>
        <p className="muted mx-auto mt-3 max-w-2xl text-lg">{t('From safety to sustainability, tools and community support to help fishing communities prosper.')}</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(([Icon, title, text]) => (
            <div key={title} className="card">
              <span className="grad mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full"><Icon /></span>
              <h3 className="mb-3 text-lg font-semibold">{t(title)}</h3><p className="muted text-sm leading-6">{t(text)}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mt-12 bg-gradient-to-b from-[#24375a] to-[#236b8c] py-20 text-center text-white">
        <Anchor size={64} className="mx-auto mb-6" />
        <h2 className="px-4 text-3xl font-bold">{t('Ready to Transform Your Fishing Operations?')}</h2>
        <p className="mx-auto mt-4 max-w-2xl px-4 text-slate-200">{t('Join a community of fishers working towards safer operations, better prices and stronger connections.')}</p>
        <Link to="/dashboard" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-sky-100 px-8 py-3 font-semibold text-[#12244d]">{t('Start Your Journey')} <ArrowRight size={16} /></Link>
      </section>
    </>
  );
}
