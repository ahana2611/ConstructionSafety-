import { useState } from 'react';
import { Settings as SettingsIcon, Bell, Shield, Video, Mail, Smartphone, MapPin, Trash2, Edit2, Plus } from 'lucide-react';
import { MOCK_ZONES } from '../data/mockData';

export default function Settings() {
  const [alerts, setAlerts] = useState({
    ppe: true,
    zone: true,
    fire: false,
    fall: true,
  });

  const [delivery, setDelivery] = useState({
    dashboard: true,
    email: true,
    sms: false,
  });

  const Toggle = ({ checked, onChange }) => (
    <div 
      onClick={onChange}
      className={`w-11 h-6 rounded-full p-1 cursor-pointer transition-colors ${checked ? 'bg-green-500' : 'bg-gray-700'}`}
    >
      <div className={`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform ${checked ? 'translate-x-5' : 'translate-x-0'}`}></div>
    </div>
  );

  return (
    <div className="h-full flex flex-col space-y-6 overflow-y-auto custom-scrollbar pb-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
           <SettingsIcon className="w-6 h-6 text-gray-400" />
           System Settings
        </h1>
        <p className="text-gray-400 mt-1">Configure AI inference thresholds, alerts, and zones</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Detection Toggles */}
        <div className="bg-[#1a2535] border border-gray-800 rounded-xl p-6 shadow-lg">
           <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2 border-b border-gray-800 pb-4">
             <Shield className="w-5 h-5 text-amber-500" /> AI Detection Modules
           </h2>
           <div className="space-y-6">
             <div className="flex justify-between items-center">
                 <div>
                    <h3 className="font-medium text-gray-200">PPE Violation Detection</h3>
                    <p className="text-xs text-gray-500">Detect absence of hard hats and high-vis vests</p>
                 </div>
                 <Toggle checked={alerts.ppe} onChange={() => setAlerts(p => ({...p, ppe: !p.ppe}))} />
             </div>
             <div className="flex justify-between items-center">
                 <div>
                    <h3 className="font-medium text-gray-200">Restricted Zone Breach</h3>
                    <p className="text-xs text-gray-500">Alert when unauthorized personnel enter marked zones</p>
                 </div>
                 <Toggle checked={alerts.zone} onChange={() => setAlerts(p => ({...p, zone: !p.zone}))} />
             </div>
             <div className="flex justify-between items-center">
                 <div>
                    <h3 className="font-medium text-gray-200">Fire & Smoke Detection <span className="text-[10px] bg-amber-500/20 text-amber-500 px-1 rounded ml-1">BETA</span></h3>
                    <p className="text-xs text-gray-500">Identify early signs of fire hazards in view</p>
                 </div>
                 <Toggle checked={alerts.fire} onChange={() => setAlerts(p => ({...p, fire: !p.fire}))} />
             </div>
             <div className="flex justify-between items-center">
                 <div>
                    <h3 className="font-medium text-gray-200">Fall Detection</h3>
                    <p className="text-xs text-gray-500">Detect sudden falls or man-down scenarios</p>
                 </div>
                 <Toggle checked={alerts.fall} onChange={() => setAlerts(p => ({...p, fall: !p.fall}))} />
             </div>
           </div>
        </div>

        {/* Alert Delivery */}
        <div className="bg-[#1a2535] border border-gray-800 rounded-xl p-6 shadow-lg">
           <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2 border-b border-gray-800 pb-4">
             <Bell className="w-5 h-5 text-blue-500" /> Alert Delivery Methods
           </h2>
           <div className="space-y-6">
             <div className="flex justify-between items-center">
                 <div className="flex gap-3 items-center">
                    <div className="w-8 h-8 rounded bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                       <Video className="w-4 h-4 text-blue-500" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-200">On-Screen Dashboard</h3>
                      <p className="text-xs text-gray-500">Popups and notifications in this app</p>
                    </div>
                 </div>
                 <Toggle checked={delivery.dashboard} onChange={() => setDelivery(p => ({...p, dashboard: !p.dashboard}))} />
             </div>
             <div className="flex justify-between items-center">
                 <div className="flex gap-3 items-center">
                    <div className="w-8 h-8 rounded bg-green-500/10 flex items-center justify-center border border-green-500/20">
                       <Mail className="w-4 h-4 text-green-500" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-200">Email Notifications</h3>
                      <p className="text-xs text-gray-500">Daily summaries and high-severity alerts</p>
                    </div>
                 </div>
                 <Toggle checked={delivery.email} onChange={() => setDelivery(p => ({...p, email: !p.email}))} />
             </div>
             <div className="flex justify-between items-center">
                 <div className="flex gap-3 items-center">
                    <div className="w-8 h-8 rounded bg-gray-700/50 flex items-center justify-center border border-gray-600">
                       <Smartphone className="w-4 h-4 text-gray-400" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-200">SMS Alerts</h3>
                      <p className="text-xs text-gray-500">Immediate texts for critical breaches</p>
                    </div>
                 </div>
                 <Toggle checked={delivery.sms} onChange={() => setDelivery(p => ({...p, sms: !p.sms}))} />
             </div>
             {delivery.email && (
                 <div className="mt-4 bg-[#0f1923] p-4 rounded-lg border border-gray-700">
                    <label className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-2 block">Recipient Email address</label>
                    <input type="email" placeholder="safety@company.com" defaultValue="safety@company.com" className="w-full bg-[#1a2535] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors" />
                 </div>
             )}
           </div>
        </div>

        {/* Zone Configuration */}
        <div className="bg-[#1a2535] border border-gray-800 rounded-xl p-6 shadow-lg lg:col-span-2">
           <div className="flex justify-between items-center mb-6 border-b border-gray-800 pb-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-purple-500" /> Zone Configuration
              </h2>
              <button className="flex items-center gap-1 bg-white/5 hover:bg-white/10 border border-gray-700 text-xs font-semibold px-3 py-1.5 rounded transition-colors text-white">
                <Plus className="w-3 h-3" /> Add Zone
              </button>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
             {MOCK_ZONES.map(zone => (
                <div key={zone.id} className="bg-[#0f1923] border border-gray-800 rounded-lg p-4 group hover:border-gray-700 transition-colors">
                   <div className="flex justify-between items-start mb-3">
                      <h3 className="font-bold text-white text-sm">{zone.name}</h3>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1 text-gray-400 hover:text-blue-400 transition-colors"><Edit2 className="w-3 h-3" /></button>
                        <button className="p-1 text-gray-400 hover:text-red-400 transition-colors"><Trash2 className="w-3 h-3" /></button>
                      </div>
                   </div>
                   <div className="flex justify-between items-center text-xs">
                     <span className="text-gray-500">Camera Attached:</span>
                     <span className="text-gray-300 bg-white/5 px-2 py-0.5 rounded border border-gray-700/50">cam_0{zone.id.replace('z','')}</span>
                   </div>
                   <div className="flex justify-between items-center text-xs mt-2">
                     <span className="text-gray-500">Risk Profile:</span>
                     <span className={`px-2 py-0.5 rounded uppercase font-bold text-[10px] ${
                       zone.risk === 'high' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 
                       (zone.risk === 'medium' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' : 'bg-green-500/20 text-green-400 border border-green-500/30')
                      }`}>
                       {zone.risk}
                     </span>
                   </div>
                </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
}
