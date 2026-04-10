import { useState } from 'react';
import { FileText, Download, Calendar, BarChart2, PieChart, ShieldAlert } from 'lucide-react';
import { MOCK_SITES } from '../data/mockData';

export default function Reports() {
  const [dateRange, setDateRange] = useState('This Week');

  const reportTypes = [
    { title: 'Daily Summary', desc: 'KPIs and alerts for the past 24 hours', icon: BarChart2, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { title: 'Weekly Assessment', desc: 'Comprehensive compliance and trend analysis', icon: FileText, color: 'text-green-500', bg: 'bg-green-500/10' },
    { title: 'Zone-wise Analysis', desc: 'Risk breakdown by site zones', icon: PieChart, color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { title: 'Critical Incidents', desc: 'Detailed log of high-severity violations', icon: ShieldAlert, color: 'text-red-500', bg: 'bg-red-500/10' },
  ];

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-purple-500" />
            Safety Reports
          </h1>
          <p className="text-gray-400 mt-1">Generate, download, and analyze site safety data</p>
        </div>
        <div className="flex items-center gap-2 bg-[#1a2535] border border-gray-700 rounded-lg px-3 py-1.5 focus-within:border-amber-500 transition-colors">
          <Calendar className="w-4 h-4 text-gray-500" />
          <select 
            value={dateRange} 
            onChange={(e) => setDateRange(e.target.value)}
            className="bg-transparent border-none text-sm text-gray-300 focus:outline-none appearance-none cursor-pointer pr-4"
          >
            <option value="Today">Today</option>
             <option value="Yesterday">Yesterday</option>
            <option value="This Week">This Week</option>
            <option value="Last Week">Last Week</option>
            <option value="This Month">This Month</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
         {reportTypes.map((report, idx) => (
           <div key={idx} className="bg-[#1a2535] border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-all flex flex-col justify-between group">
             <div>
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${report.bg}`}>
                  <report.icon className={`w-5 h-5 ${report.color}`} />
                </div>
                <h3 className="text-white font-bold mb-1">{report.title}</h3>
                <p className="text-xs text-gray-400 mb-6">{report.desc}</p>
             </div>
             <button className="w-full py-2 bg-[#0f1923] border border-gray-700 hover:bg-white/5 rounded-lg text-sm text-white font-medium flex items-center justify-center gap-2 transition-colors">
                <Download className="w-4 h-4" /> Download PDF
             </button>
           </div>
         ))}
      </div>

      {/* Sample Report Preview */}
      <div className="bg-[#1a2535] border border-gray-800 rounded-xl flex-1 flex flex-col overflow-hidden shadow-2xl">
         <div className="p-4 border-b border-gray-800 bg-[#0f1923]/50 flex justify-between items-center">
            <h2 className="text-sm font-bold text-gray-300 uppercase letter-spacing tracking-wider">Report Preview</h2>
            <button className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-[#0f1923] px-4 py-1.5 rounded-lg text-sm font-bold transition-colors">
               <Download className="w-4 h-4" /> Export Report
            </button>
         </div>
         <div className="flex-1 p-8 overflow-y-auto custom-scrollbar bg-white text-gray-900 rounded-b-xl max-w-4xl mx-auto w-full border-x border-gray-800 my-4 shadow-lg shrink-0 h-max min-h-max scale-[0.9] origin-top">
            {/* Mock PDF Header */}
            <div className="flex justify-between items-start border-b-2 border-gray-200 pb-6 mb-8">
               <div>
                 <h1 className="text-3xl font-black text-gray-900 tracking-tight">SAFEGUARD AI</h1>
                 <p className="text-gray-500 font-medium tracking-widest text-sm mt-1 uppercase">Automated Safety Analysis</p>
               </div>
               <div className="text-right text-sm text-gray-500 flex flex-col gap-1">
                 <p><span className="font-bold text-gray-700">Site:</span> {MOCK_SITES[0].name}</p>
                 <p><span className="font-bold text-gray-700">Period:</span> {dateRange}</p>
                 <p><span className="font-bold text-gray-700">Generated:</span> {new Date().toLocaleDateString()}</p>
               </div>
            </div>

            {/* Mock PDF Content */}
            <h2 className="text-xl font-bold mb-4 text-gray-800 border-l-4 border-blue-500 pl-3">Executive Summary</h2>
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="bg-gray-50 p-4 rounded border border-gray-100">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Total Workers Monitored</p>
                <p className="text-3xl font-black text-blue-600">145</p>
              </div>
              <div className="bg-gray-50 p-4 rounded border border-gray-100">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Overall Compliance</p>
                <p className="text-3xl font-black text-green-600">86%</p>
              </div>
               <div className="bg-gray-50 p-4 rounded border border-gray-100">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Critical Incidents</p>
                <p className="text-3xl font-black text-red-600">3</p>
              </div>
            </div>

            <h2 className="text-xl font-bold mb-4 text-gray-800 border-l-4 border-amber-500 pl-3">Top Violations Detected</h2>
            <table className="w-full text-left border-collapse mb-8 text-sm">
               <thead>
                 <tr className="bg-gray-100 text-gray-700">
                   <th className="p-3 font-bold border-b-2 border-gray-200">Violation Type</th>
                   <th className="p-3 font-bold border-b-2 border-gray-200">Zone</th>
                   <th className="p-3 font-bold border-b-2 border-gray-200">Frequency</th>
                 </tr>
               </thead>
               <tbody>
                 <tr className="border-b border-gray-100">
                   <td className="p-3">No Helmet</td><td className="p-3">Zone B (Scaffolding)</td><td className="p-3 font-bold">18</td>
                 </tr>
                 <tr className="border-b border-gray-100">
                   <td className="p-3">No Reflective Vest</td><td className="p-3">Entry Gate</td><td className="p-3 font-bold">12</td>
                 </tr>
                  <tr className="border-b border-gray-100">
                   <td className="p-3 text-red-600 font-medium">Restricted Zone Entry</td><td className="p-3">Rooftop</td><td className="p-3 font-bold">4</td>
                 </tr>
               </tbody>
            </table>

            <h2 className="text-xl font-bold mb-4 text-gray-800 border-l-4 border-green-500 pl-3">AI Recommendations</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700 text-sm">
               <li><strong className="text-gray-900">Mandatory Tool-box Talk:</strong> Highly recommended for scaffolding teams regarding helmet protocol due to highest frequency of PPE violations recorded.</li>
               <li><strong className="text-gray-900">Access Control Audit:</strong> Rooftop zone breached 4 times; consider physical barriers or stricter access policies.</li>
               <li><strong className="text-gray-900">Asset Redeployment:</strong> Camera 3 (Zone B) has poor visibility during evening hours; repositioning recommended for accurate AI inference.</li>
            </ul>

            <div className="mt-16 pt-8 border-t border-gray-200 text-center text-xs text-gray-500 font-mono">
               SAFEGUARD AI PROPRIETARY SYSTEM GENERATED REPORT • 0x48A9C2F
            </div>
         </div>
      </div>
    </div>
  );
}
