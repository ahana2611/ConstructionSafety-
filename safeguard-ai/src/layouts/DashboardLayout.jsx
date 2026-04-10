import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Video, AlertTriangle, Users, FileText, Settings, Bell, ChevronDown, ShieldAlert } from 'lucide-react';
import { useState } from 'react';
import { MOCK_SITES } from '../data/mockData';

export default function DashboardLayout() {
  const navigate = useNavigate();
  const [selectedSite, setSelectedSite] = useState(MOCK_SITES[0]);

  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/monitor', label: 'Live Monitor', icon: Video },
    { path: '/violations', label: 'Violations', icon: AlertTriangle },
    { path: '/workers', label: 'Workers', icon: Users },
    { path: '/reports', label: 'Reports', icon: FileText },
    { path: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-[#0f1923] text-gray-200 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1a2535] border-r border-gray-800 flex flex-col transition-all duration-300">
        <div className="p-5 flex items-center gap-3 border-b border-gray-800">
          <ShieldAlert className="text-amber-500 w-8 h-8" />
          <div className="flex flex-col">
            <span className="font-bold text-xl tracking-wide text-white">SafeGuard AI</span>
            <span className="text-xs text-gray-400">AI-Powered Site Safety</span>
          </div>
        </div>

        <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                  isActive 
                    ? 'bg-amber-500/10 text-amber-500 font-medium border border-amber-500/20' 
                    : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative min-w-0">
        {/* Top Navbar */}
        <header className="h-16 bg-[#1a2535] border-b border-gray-800 flex items-center justify-between px-6 sticky top-0 z-10">
          {/* Site Selector */}
          <div className="relative group cursor-pointer">
            <div className="flex items-center gap-2 bg-[#0f1923] px-4 py-2 rounded-md border border-gray-700 hover:border-gray-500 transition-colors">
              <span className="text-sm font-medium">{selectedSite.name}</span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </div>
            {/* Simple dropdown simulation on hover */}
            <div className="absolute top-full left-0 mt-1 w-48 bg-[#1a2535] border border-gray-700 rounded-md shadow-lg hidden group-hover:block z-20">
              {MOCK_SITES.map(site => (
                <div 
                  key={site.id} 
                  className="px-4 py-2 text-sm hover:bg-white/5 cursor-pointer"
                  onClick={() => setSelectedSite(site)}
                >
                  {site.name}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-[#1a2535]"></span>
            </button>
            
            <div className="flex items-center gap-3 pl-6 border-l border-gray-700">
              <div className="flex flex-col items-end">
                <span className="text-sm font-medium">Safety Officer</span>
                <span className="text-xs text-gray-400">Admin</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-500 to-orange-400 flex items-center justify-center text-white font-bold shadow-md cursor-pointer hover:ring-2 ring-amber-500/50 transition-all">
                SO
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-6 scroll-smooth">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
