import { useT } from '../lang';
import { Cloud, Compass, MapPin, Phone, Radio, Shield, TriangleAlert } from 'lucide-react';
import { PageTitle, Panel, useNotify } from '../ui';
import SeaAnalysis from '../SeaAnalysis';

const CONTACTS = [['Coast Guard Search and Rescue', '1554'], ['National Emergency', '112'], ['Coastal Security Helpline', '1093']];
const BEFORE = ['Always check weather conditions before departure', 'Carry safety equipment including life jackets', 'Tell someone your fishing plan and expected return', 'Keep emergency communication devices charged', "Know your vessel's limits in different conditions"];
const GEAR = [[Radio, 'VHF Radio'], [Compass, 'GPS Navigation'], [Shield, 'Life Jackets'], [TriangleAlert, 'Flares & Signals']] as const;

export default function Alerts() {
  const t = useT();
  const notify = useNotify();
  const share = () => navigator.geolocation?.getCurrentPosition(
    ({ coords }) => notify(t('Your location: {place}. Read this to the rescue operator.', { place: `${coords.latitude.toFixed(4)}, ${coords.longitude.toFixed(4)}` })),
    () => notify(t('Could not read your location.')));
  return (
    <div className="wrap py-8">
      <PageTitle icon={TriangleAlert} title={t('Disaster Alerts')} sub={t('Stay informed about weather conditions and safety')} />
      <div className="grid gap-6 lg:grid-cols-3">
        <SeaAnalysis className="lg:col-span-2" />
        <Panel title={t('Emergency Contacts')} sub={t('Indian maritime emergency numbers')} icon={Phone}>
          <div className="space-y-3">{CONTACTS.map(([name, num]) => <div key={num} className="row"><div><p className="font-semibold">{t(name)}</p><p className="font-mono text-[#1193d4]">{num}</p></div><a className="btn2" href={`tel:${num}`}>{t('Call')}</a></div>)}</div>
        </Panel>
        <Panel title={t('Safety Guidelines')} sub={t('Essential safety practices')} icon={Shield} className="lg:col-span-2">
          <div className="grid gap-6 sm:grid-cols-2">
            <div><h3 className="mb-2 font-semibold">{t('Before You Go')}</h3><ul className="muted list-disc space-y-2 pl-5 text-sm">{BEFORE.map((b) => <li key={b}>{t(b)}</li>)}</ul></div>
            <div><h3 className="mb-2 font-semibold">{t('Emergency Equipment')}</h3><div className="space-y-2">{GEAR.map(([Icon, g]) => <p key={g} className="row !justify-start text-sm"><Icon size={16} className="text-[#1193d4]" />{t(g)}</p>)}</div></div>
          </div>
        </Panel>
        <Panel title={t('Quick Actions')} sub={t('Emergency response tools')}>
          <div className="space-y-3">
            <a href="tel:1554" className="btn2 w-full !bg-red-600 text-white"><Phone size={16} />{t('Emergency Call')}</a>
            <button className="btn2 w-full" onClick={share}><MapPin size={16} />{t('Share Location')}</button>
            <button className="btn2 w-full" onClick={() => notify(t('Check: radio on, battery charged, channel 16 monitored.'))}><Radio size={16} />{t('Check Radio')}</button>
            <a className="btn2 w-full" href="https://mausam.imd.gov.in/" target="_blank" rel="noopener noreferrer"><Cloud size={16} />{t('Weather Update')}</a>
          </div>
        </Panel>
      </div>
    </div>
  );
}
