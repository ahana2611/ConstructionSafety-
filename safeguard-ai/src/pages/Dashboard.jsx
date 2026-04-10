import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { Shield, AlertTriangle, Users, BellRing, Activity } from 'lucide-react';
import { MOCK_VIOLATIONS, MOCK_ZONES, MOCK_WORKERS } from '../data/mockData';

const COLORS = ['#f59e0b', '#22c55e', '#ef4444', '#3b82f6', '#8b5cf6', '#ec4899'];

// Mock Trend Data
const trendData = [
  { name: 'Mon', compliance: 82 },
  { name: 'Tue', compliance: 85 },
  { name: 'Wed', compliance: 81 },
  { name: 'Thu', compliance: 88 },
  { name: 'Fri', compliance: 92 },
  { name: 'Sat', compliance: 90 },
  { name: 'Sun', compliance: 94 },
];

// Violation Breakdown Data
const violationCounts = MOCK_VIOLATIONS.reduce((acc, v) => {
  acc[v.type] = (acc[v.type] || 0) + 1;
  return acc;
}, {});
const pieData = Object.entries(violationCounts).map(([name, value]) => ({ name, value }));

export default function Dashboard() {
  const activeViolationsCount = MOCK_VIOLATIONS.filter(v => v.status === 'Pending').length;
  const recentViolations = MOCK_VIOLATIONS.slice(0, 10);
  const avgCompliance = Math.round(
    MOCK_WORKERS.reduce((sum, w) => sum + w.complianceScore, 0) / MOCK_WORKERS.length
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <Activity className="w-6 h-6 text-amber-500" />
            Safety operations overview
          </h1>
          <p className="text-gray-400 mt-1">Real-time metrics and active anomalies</p>
        </div>
        <div className="text-sm text-gray-400">
          Last updated: <span className="text-white">Just now</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Workers', value: MOCK_WORKERS.length, icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { label: 'PPE Compliance %', value: `${avgCompliance}%`, icon: Shield, color: 'text-green-500', bg: 'bg-green-500/10' },
          { label: 'Active Violations', value: activeViolationsCount, icon: AlertTriangle, color: 'text-red-500', bg: 'bg-red-500/10' },
          { label: 'Alerts Today', value: 12, icon: BellRing, color: 'text-amber-500', bg: 'bg-amber-500/10' },
        ].map((kpi, idx) => (
          <div key={idx} className="bg-[#1a2535] border border-gray-800 rounded-xl p-5 shadow-lg hover:border-gray-700 transition-colors">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-400 text-sm font-medium mb-1">{kpi.label}</p>
                <h3 className="text-3xl font-bold text-white">{kpi.value}</h3>
              </div>
              <div className={`p-2 rounded-lg ${kpi.bg}`}>
                <kpi.icon className={`w-6 h-6 ${kpi.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Compliance Trend Chart */}
        <div className="lg:col-span-2 bg-[#1a2535] border border-gray-800 rounded-xl p-5 shadow-lg">
          <h3 className="text-lg font-semibold text-white mb-4">7-Day Compliance Trend</h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" tick={{fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                <YAxis stroke="#94a3b8" tick={{fill: '#94a3b8'}} axisLine={false} tickLine={false} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f1923', borderColor: '#374151', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Line type="monotone" dataKey="compliance" stroke="#22c55e" strokeWidth={3} dot={{ r: 4, fill: '#22c55e', strokeWidth: 2, stroke: '#0f1923' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Violation Breakdown Chart */}
        <div className="bg-[#1a2535] border border-gray-800 rounded-xl p-5 shadow-lg">
          <h3 className="text-lg font-semibold text-white mb-4">Violation Breakdown</h3>
          <div className="h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f1923', borderColor: '#374151', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold text-white">{MOCK_VIOLATIONS.length}</span>
              <span className="text-xs text-gray-400">Total</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-6">
        {/* Live Violation Feed */}
        <div className="bg-[#1a2535] border border-gray-800 rounded-xl p-5 shadow-lg flex flex-col max-h-[400px]">
          <h3 className="text-lg font-semibold text-white mb-4 flex justify-between items-center">
            <span>Live Violation Feed</span>
            <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-red-500 text-xs font-semibold animate-pulse border border-red-500/50">
              LIVE
            </span>
          </h3>
          <div className="overflow-y-auto pr-2 space-y-3 flex-1 custom-scrollbar">
            {recentViolations.map((v) => (
              <div key={v.id} className="p-3 bg-white/5 hover:bg-white/10 rounded-lg border border-gray-700/50 transition-colors cursor-pointer group">
                <div className="flex justify-between items-start mb-1">
                  <div className="flex gap-2 items-center">
                    <span className="text-sm font-semibold text-white group-hover:text-amber-400 transition-colors uppercase tracking-wider">{v.id}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                      v.severity === 'High' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                      v.severity === 'Medium' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                      'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    }`}>
                      {v.severity} Risk
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">{new Date(v.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                </div>
                <div className="text-sm text-gray-300">
                  <span className="font-medium text-white">{v.type}</span> detected at <span className="text-amber-500">{v.zone}</span>
                </div>
                <div className="text-xs text-gray-500 mt-2 flex gap-3">
                  <span>👤 {v.workerId}</span>
                  <span>📷 {v.camera}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Zone Risk Heatmap Overview */}
        <div className="bg-[#1a2535] border border-gray-800 rounded-xl p-5 shadow-lg">
          <h3 className="text-lg font-semibold text-white mb-4">Zone Risk Map</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 h-[calc(100%-2rem)]">
            {MOCK_ZONES.map(zone => (
              <div key={zone.id} className={`rounded-xl border p-4 flex flex-col justify-between transition-all hover:scale-[1.02] cursor-pointer ${
                zone.risk === 'high' ? 'bg-red-500/10 border-red-500/30 hover:bg-red-500/20' :
                zone.risk === 'medium' ? 'bg-amber-500/10 border-amber-500/30 hover:bg-amber-500/20' :
                'bg-green-500/10 border-green-500/30 hover:bg-green-500/20'
              }`}>
                <div className="flex justify-between items-start">
                  <Shield border="currentColor" className={`w-5 h-5 ${
                    zone.risk === 'high' ? 'text-red-500' :
                    zone.risk === 'medium' ? 'text-amber-500' :
                    'text-green-500'
                  }`} />
                  <span className={`w-2 h-2 rounded-full ${
                    zone.risk === 'high' ? 'bg-red-500 animate-pulse' :
                    zone.risk === 'medium' ? 'bg-amber-500' :
                    'bg-green-500'
                  }`}></span>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white h-10 flex items-center">{zone.name}</h4>
                  <p className="text-xs text-gray-400 capitalize mt-1">{zone.risk} Risk</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
