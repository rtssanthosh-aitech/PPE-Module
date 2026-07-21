import React from 'react';
import { useApp } from '../context/AppContext';
import { getThemeClasses } from '../utils/themeUtils';
import { NavView } from '../types';
import { 
  LayoutDashboard, 
  UserCheck, 
  Users, 
  PackageSearch, 
  ShieldCheck, 
  FileText, 
  Database,
  Layers, 
  PanelLeftClose, 
  PanelLeftOpen,
  ChevronRight,
  Sparkles
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { activeView, setActiveView, theme, sidebarOpen, setSidebarOpen } = useApp();
  const themeClasses = getThemeClasses(theme);

  const navItems: { id: NavView; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'employee-issuance', label: 'Employee Issuance', icon: UserCheck },
    { id: 'hired-issuance', label: 'Hired Employee Issuance', icon: Users },
    { id: 'stock-summary', label: 'Stock Summary', icon: PackageSearch },
    { id: 'eligibility-report', label: 'Eligibility Status Report', icon: ShieldCheck },
    { id: 'user-mr', label: 'User Generated MR', icon: FileText },
    { id: 'mssql-connector', label: 'MS SQL 2019 Connector', icon: Database },
  ];

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-30 lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar Drawer */}
      <aside
        className={`fixed lg:static top-16 bottom-0 left-0 z-40 w-64 ${themeClasses.bgSidebar} transition-all duration-300 ease-in-out flex flex-col border-r ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-16'
        }`}
      >
        {/* Main Menu Header Pill matching theme */}
        <div className="p-3">
          <div
            className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl ${themeClasses.btnPrimary} text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md`}
          >
            <div className="flex items-center gap-2 overflow-hidden">
              <Layers className="w-4 h-4 shrink-0" />
              <span className={`truncate ${!sidebarOpen && 'lg:hidden'}`}>Main Menu</span>
            </div>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-white/80 hover:text-white hidden lg:block"
            >
              <PanelLeftClose className={`w-4 h-4 transition-transform ${!sidebarOpen && 'rotate-180'}`} />
            </button>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-2 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveView(item.id);
                  if (window.innerWidth < 1024) {
                    setSidebarOpen(false);
                  }
                }}
                title={item.label}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs md:text-sm transition-all duration-200 ${
                  isActive
                    ? themeClasses.activeNavBg
                    : 'text-blue-200/90 hover:bg-blue-800/60 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-white' : 'text-blue-200/80'}`} />
                  <span className={`truncate text-left ${!sidebarOpen && 'lg:hidden'}`}>
                    {item.label}
                  </span>
                </div>
                {isActive && sidebarOpen && (
                  <ChevronRight className="w-4 h-4 text-white/90 shrink-0 hidden sm:block" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer info in sidebar */}
        <div className={`p-3 border-t border-gray-200 dark:border-gray-800 ${!sidebarOpen && 'lg:hidden'}`}>
          <div className="p-2.5 rounded-lg bg-blue-50/50 dark:bg-slate-800/50 border border-blue-100 dark:border-slate-700/50 text-[11px] text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-1.5 font-semibold text-gray-700 dark:text-gray-300 mb-0.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>ADC ISO 45001 Standard</span>
            </div>
            <span>PPE Compliance Engine v2.6</span>
          </div>
        </div>
      </aside>
    </>
  );
};
