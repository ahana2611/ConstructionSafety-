import { useState } from 'react';
import { Search, ChevronRight, X, User, Activity, MapPin } from 'lucide-react';
import { MOCK_WORKERS, MOCK_VIOLATIONS, MOCK_ZONES } from '../data/mockData';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

// Simple mock trend for worker
const mockWorkerTrend = [
  { day: 'Mon', score: 80 },
  { day: 'Tue', score: 85 },
  { day: 'Wed', score: 82 },
  { day: 'Thu', score: 88 },
  { day: 'Fri', score: 90 },
];

export default function Workers() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedWorker, setSelectedWorker] = useState(null);

  const filteredWorkers = MOCK_WORKERS.filter(w => 
    w.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    w.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    w.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getComplianceColor = (score) => {
    if (score >= 90) return 'text-green-500 bg-green-500/10 border-green-500/20';
    if (score >= 70) return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
    return 'text-red-500 bg-red-500/10 border-red-500/20';
  };

  const getWorkerHistory = (workerId) => {
    return MOCK_VIOLATIONS.filter(v => v.workerId === workerId).slice(0, 5);
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <User className="w-6 h-6 text-green-500" />
            Workers Directory
          </h1>
          <p className="text-gray-400 mt-1">Manage personnel safety profiles and compliance scores</p>
        </div>
        <div className="relative w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input 
            type="text" 
            placeholder="Search workers..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#1a2535] border border-gray-700 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-amber-500 text-white placeholder-gray-500 transition-colors"
          />
        </div>
      </div>

      <div className="flex flex-1 gap-6 overflow-hidden">
        {/* Workers List */}
        <div className={`flex-1 overflow-y-auto custom-scrollbar transition-all duration-300 ${selectedWorker ? 'hidden lg:block lg:w-1/2' : 'w-full'}`}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
            {filteredWorkers.map(worker => (
              <div 
                key={worker.id}
                onClick={() => setSelectedWorker(worker)}
                className={`bg-[#1a2535] border ${selectedWorker?.id === worker.id ? 'border-amber-500' : 'border-gray-800 hover:border-gray-700'} rounded-xl p-5 cursor-pointer transition-all hover:-translate-y-1 box-shadow-lg`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-3 items-center">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center font-bold text-gray-300 border border-gray-600 shadow-inner text-lg">
                      {worker.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-lg leading-tight">{worker.name}</h3>
                      <p className="text-sm text-gray-400">{worker.role} • {worker.id}</p>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mt-2">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Compliance</p>
                    <div className={`inline-flex items-center px-2.5 py-1 rounded border font-bold text-sm ${getComplianceColor(worker.complianceScore)}`}>
                      {worker.complianceScore}%
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Alerts Today</p>
                    <div className="text-sm font-semibold text-white">
                      {worker.todayViolations > 0 ? (
                        <span className="text-red-500">{worker.todayViolations} Incidents</span>
                      ) : (
                        <span className="text-gray-400">None</span>
                      )}
                    </div>
                  </div>
                  <div className="col-span-2 mt-1">
                     <p className="text-xs text-gray-500 mb-1">Last Seen</p>
                     <p className="text-sm text-gray-300 flex items-center gap-1">
                       <MapPin className="w-3 h-3 text-gray-500" /> {worker.lastSeenZone}
                     </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Worker Details Sidebar */}
        {selectedWorker && (
          <div className="w-full lg:w-1/2 bg-[#1a2535] border border-gray-800 rounded-xl flex flex-col h-full animate-in slide-in-from-right-8 duration-300 shadow-2xl">
            <div className="p-6 border-b border-gray-800 flex justify-between items-start bg-[#0f1923]/50 rounded-t-xl">
               <div className="flex gap-4 items-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center font-bold text-gray-300 border-2 border-gray-600 shadow-inner text-2xl">
                    {selectedWorker.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white leading-tight">{selectedWorker.name}</h2>
                    <p className="text-gray-400 text-sm mt-1">{selectedWorker.role} • Employee {selectedWorker.id}</p>
                    <div className="flex gap-2 mt-2">
                       <span className={`text-xs px-2 py-0.5 rounded border font-semibold ${getComplianceColor(selectedWorker.complianceScore)}`}>
                         {selectedWorker.complianceScore}% Compliance
                       </span>
                    </div>
                  </div>
               </div>
              <button 
                onClick={() => setSelectedWorker(null)}
                className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 flex-1 overflow-y-auto custom-scrollbar space-y-8">
               {/* Trend Chart */}
               <div>
                 <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                   <Activity className="w-4 h-4" /> Compliance Trend
                 </h3>
                 <div className="h-32 bg-[#0f1923] p-4 rounded-xl border border-gray-800">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={mockWorkerTrend}>
                        <Line type="monotone" dataKey="score" stroke={selectedWorker.complianceScore >= 80 ? '#22c55e' : '#f59e0b'} strokeWidth={3} dot={{r:4}} />
                      </LineChart>
                    </ResponsiveContainer>
                 </div>
               </div>

               {/* Zone Heatmap (Contextual for worker) */}
               <div>
                 <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                   <MapPin className="w-4 h-4" /> Frequent Zones
                 </h3>
                 <div className="grid grid-cols-2 gap-2">
                    {MOCK_ZONES.slice(0, 4).map((zone, i) => (
                      <div key={zone.id} className="bg-[#0f1923] p-3 rounded-lg border border-gray-800 flex justify-between items-center">
                         <span className="text-sm text-gray-300">{zone.name}</span>
                         <span className={`text-xs font-mono font-bold ${i === 0 ? 'text-blue-400' : 'text-gray-500'}`}>
                           {i === 0 ? '64%' : i === 1 ? '20%' : '8%'}
                         </span>
                      </div>
                    ))}
                 </div>
               </div>

               {/* Violation History */}
               <div>
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Recent History</h3>
                  <div className="space-y-3">
                    {getWorkerHistory(selectedWorker.id).length > 0 ? (
                      getWorkerHistory(selectedWorker.id).map(v => (
                        <div key={v.id} className="bg-[#0f1923] p-4 rounded-xl border border-gray-800 hover:border-gray-700 transition-colors cursor-pointer group">
                           <div className="flex justify-between items-start mb-2">
                             <div className="font-semibold text-white group-hover:text-amber-400 transition-colors">{v.type}</div>
                             <span className="text-xs text-gray-500">{new Date(v.timestamp).toLocaleDateString()}</span>
                           </div>
                           <div className="flex items-center gap-3 text-xs text-gray-400">
                             <span className="px-2 py-0.5 rounded bg-white/5 border border-gray-700">{v.severity} Risk</span>
                             <span>{v.zone}</span>
                           </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8 text-gray-500 text-sm bg-[#0f1923] rounded-xl border border-gray-800 border-dashed">
                        No recent violations on record. Excellent compliance!
                      </div>
                    )}
                  </div>
               </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
