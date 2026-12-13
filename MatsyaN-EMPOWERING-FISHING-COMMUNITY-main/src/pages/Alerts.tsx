import { useState } from 'react';
import { Cloud, Compass, MapPin, Phone, Radio, Shield, TriangleAlert, Waves, Wind } from 'lucide-react';
import { PageTitle, Panel, useNotify } from '../ui';

const ALERTS = [
  [Wind, 'bg-orange-500', 'Strong Wind Advisory', 'East Coast Region', 'Medium', 'Wind speeds of 25-35 km/h expected in coastal areas'],
  [Cloud, 'bg-blue-500', 'Heavy Rain Watch', 'North Bay Area', 'Low', 'Potential for heavy rainfall developing overnight'],
  [Waves, 'bg-yellow-500', 'High Wave Conditions', 'Deep Water Zone', 'Medium', 'Wave heights 2-3 meters, use caution in small vessels'],
] as const;
const CONTACTS = [['Coast Guard Search and Rescue', '1554'], ['National Emergency', '112'], ['Coastal Security Helpline', '1093']];
const BEFORE = ['Always check weather conditions before departure', 'Carry safety equipment including life jackets', 'Tell someone your fishing plan and expected return', 'Keep emergency communication devices charged', "Know your vessel's limits in different conditions"];
const GEAR = [[Radio, 'VHF Radio'], [Compass, 'GPS Navigation'], [Shield, 'Life Jackets'], [TriangleAlert, 'Flares & Signals']] as const;

export default function Alerts() {
  const notify = useNotify();
  const [open, setOpen] = useState('');
  const share = () => navigator.geolocation?.getCurrentPosition(
    ({ coords }) => notify(`Your location: ${coords.latitude.toFixed(4)}, ${coords.longitude.toFixed(4)}. Read this to the rescue operator.`),
    () => notify('Could not read your location.'));
  return (
    <div className="wrap py-8">
      <PageTitle icon={TriangleAlert} title="Disaster Alerts" sub="Stay informed about weather conditions and safety" />
      <p className="mb-6 rounded-lg bg-amber-100 p-3 text-sm text-amber-900">The alerts below are samples, not live warnings. Check official IMD and INCOIS bulletins before going to sea.</p>
      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title="Sample Alerts" icon={TriangleAlert} className="lg:col-span-2">
          <div className="space-y-4">
            {ALERTS.map(([Icon, color, title, area, level, text]) => (
              <div key={title} className="rounded-lg border p-4">
                <div className="flex items-start gap-3">
                  <span className={`${color} rounded-full p-2.5 text-white`}><Icon size={18} /></span>
                  <div className="flex-1"><p className="font-semibold">{title}</p><p className="muted flex items-center gap-1 text-sm"><MapPin size={13} />{area}</p></div>
                  <span className={`${color} rounded-full px-3 py-0.5 text-xs font-bold text-white`}>{level}</span>
                </div>
                <p className="mt-3">{text}</p>
                <button className="btn2 mt-3" onClick={() => setOpen(open === title ? '' : title)}>{open === title ? 'Hide Details' : 'View Details'}</button>
                {open === title && <p className="muted mt-2 text-sm">Sample advisory: small boats should stay near the harbour and keep radios on.</p>}
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Emergency Contacts" sub="Indian maritime emergency numbers" icon={Phone}>
          <div className="space-y-3">{CONTACTS.map(([name, num]) => <div key={num} className="row"><div><p className="font-semibold">{name}</p><p className="font-mono text-[#1193d4]">{num}</p></div><a className="btn2" href={`tel:${num}`}>Call</a></div>)}</div>
        </Panel>
        <Panel title="Safety Guidelines" sub="Essential safety practices" icon={Shield} className="lg:col-span-2">
          <div className="grid gap-6 sm:grid-cols-2">
            <div><h3 className="mb-2 font-semibold">Before You Go</h3><ul className="muted list-disc space-y-2 pl-5 text-sm">{BEFORE.map((b) => <li key={b}>{b}</li>)}</ul></div>
            <div><h3 className="mb-2 font-semibold">Emergency Equipment</h3><div className="space-y-2">{GEAR.map(([Icon, g]) => <p key={g} className="row !justify-start text-sm"><Icon size={16} className="text-[#1193d4]" />{g}</p>)}</div></div>
          </div>
        </Panel>
        <Panel title="Quick Actions" sub="Emergency response tools">
          <div className="space-y-3">
            <a href="tel:1554" className="btn2 w-full !bg-red-600 text-white"><Phone size={16} />Emergency Call</a>
            <button className="btn2 w-full" onClick={share}><MapPin size={16} />Share Location</button>
            <button className="btn2 w-full" onClick={() => notify('Check: radio on, battery charged, channel 16 monitored.')}><Radio size={16} />Check Radio</button>
            <a className="btn2 w-full" href="https://mausam.imd.gov.in/" target="_blank" rel="noopener noreferrer"><Cloud size={16} />Weather Update</a>
          </div>
        </Panel>
      </div>
    </div>
  );
}
