import { useState } from 'react';
import { Filter, Search, Download, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { MOCK_VIOLATIONS, VIOLATION_TYPES, MOCK_ZONES } from '../data/mockData';

export default function ViolationsLog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSeverity, setFilterSeverity] = useState('All');
  const [filterType, setFilterType] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredViolations = MOCK_VIOLATIONS.filter(v => {
    const matchesSearch = v.workerId.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          v.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeverity = filterSeverity === 'All' || v.severity === filterSeverity;
    const matchesType = filterType === 'All' || v.type === filterType;
    return matchesSearch && matchesSeverity && matchesType;
  });

  const totalPages = Math.ceil(filteredViolations.length / itemsPerPage);
  const currentItems = filteredViolations.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Violations Log</h1>
          <p className="text-gray-400 mt-1">Audit trail of all detected safety incidents</p>
        </div>
        <button className="flex items-center gap-2 bg-[#1a2535] border border-gray-700 hover:bg-white/5 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </div>

      <div className="bg-[#1a2535] border border-gray-800 rounded-xl flex flex-col flex-1 overflow-hidden shadow-lg">
        {/* Filters */}
        <div className="p-4 border-b border-gray-800 flex flex-col md:flex-row gap-4 items-center justify-between bg-[#0f1923]/50">
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search ID or Worker..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#0f1923] border border-gray-700 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-amber-500 text-white placeholder-gray-500 transition-colors"
            />
          </div>
          
          <div className="flex gap-3 w-full md:w-auto">
            <div className="flex items-center gap-2 bg-[#0f1923] border border-gray-700 rounded-lg px-3 py-1.5 focus-within:border-amber-500 transition-colors">
              <Filter className="w-4 h-4 text-gray-500" />
              <select 
                value={filterSeverity} 
                onChange={(e) => { setFilterSeverity(e.target.value); setCurrentPage(1); }}
                className="bg-transparent border-none text-sm text-gray-300 focus:outline-none appearance-none cursor-pointer"
              >
                <option value="All">All Severities</option>
                <option value="High">High Risk</option>
                <option value="Medium">Medium Risk</option>
                <option value="Low">Low Risk</option>
              </select>
            </div>
            
            <div className="flex items-center gap-2 bg-[#0f1923] border border-gray-700 rounded-lg px-3 py-1.5 focus-within:border-amber-500 transition-colors hidden sm:flex">
              <select 
                value={filterType} 
                onChange={(e) => { setFilterType(e.target.value); setCurrentPage(1); }}
                className="bg-transparent border-none text-sm text-gray-300 focus:outline-none appearance-none cursor-pointer"
              >
                <option value="All">All Violation Types</option>
                {VIOLATION_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Table View */}
        <div className="flex-1 overflow-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#1a2535] sticky top-0 z-10 outline outline-1 outline-gray-800">
              <tr className="text-xs uppercase tracking-wider text-gray-400">
                <th className="py-4 px-6 font-semibold">Incident ID & Time</th>
                <th className="py-4 px-6 font-semibold">Worker</th>
                <th className="py-4 px-6 font-semibold">Violation Type</th>
                <th className="py-4 px-6 font-semibold">Location</th>
                <th className="py-4 px-6 font-semibold">Severity & Status</th>
                <th className="py-4 px-6 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/50">
              {currentItems.length > 0 ? currentItems.map((violation) => (
                <tr key={violation.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="py-4 px-6">
                    <div className="font-semibold text-white group-hover:text-amber-400 transition-colors">{violation.id}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{new Date(violation.timestamp).toLocaleString()}</div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="text-sm text-gray-300 bg-white/5 px-2 py-1 rounded w-fit border border-gray-700/50">
                      {violation.workerId}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="text-sm font-medium text-gray-200">{violation.type}</div>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-400">
                    <div className="flex items-center gap-1.5">
                      {violation.zone}
                      <span className="text-xs px-1.5 bg-black/30 rounded text-gray-500">{violation.camera}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                       <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded border ${
                        violation.severity === 'High' ? 'bg-red-500/10 text-red-500 border-red-500/20' :
                        violation.severity === 'Medium' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
                        'bg-blue-500/10 text-blue-500 border-blue-500/20'
                      }`}>
                        {violation.severity}
                      </span>
                      {violation.status === 'Reviewed' ? (
                        <span className="w-2 h-2 rounded-full bg-green-500" title="Reviewed"></span>
                      ) : (
                        <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" title="Pending Review"></span>
                      )}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="text-gray-500 hover:text-white bg-white/5 hover:bg-white/10 p-2 rounded-lg transition-colors inline-block" title="View Evidence">
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-gray-500">
                     No violations found matching the criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Details */}
        <div className="p-4 border-t border-gray-800 bg-[#0f1923]/50 flex justify-between items-center text-sm text-gray-400">
           <div>
             Showing <span className="text-white">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="text-white">{Math.min(currentPage * itemsPerPage, filteredViolations.length)}</span> of <span className="text-white">{filteredViolations.length}</span> entries
           </div>
           <div className="flex items-center gap-2">
             <button 
               disabled={currentPage === 1}
               onClick={() => setCurrentPage(p => p - 1)}
               className="p-1 rounded-md hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
             >
               <ChevronLeft className="w-5 h-5" />
             </button>
             <div className="px-2 font-medium text-gray-300">
               {currentPage} / {totalPages || 1}
             </div>
             <button 
               disabled={currentPage === totalPages || totalPages === 0}
               onClick={() => setCurrentPage(p => p + 1)}
               className="p-1 rounded-md hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
             >
               <ChevronRight className="w-5 h-5" />
             </button>
           </div>
        </div>
      </div>
    </div>
  );
}
