import React from 'react';
import { useApp } from '../context/AppContext';
import { getThemeClasses } from '../utils/themeUtils';
import { NavView } from '../types';
import { LayoutDashboard, UserCheck, PackageSearch, ShieldCheck, FileText, Database } from 'lucide-react';

export const MobileNav: React.FC = () => {
  const { activeView, setActiveView, theme } = useApp();
  const themeClasses = getThemeClasses(theme);

  const items: { id: NavView; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'employee-issuance', label: 'Issuance', icon: UserCheck },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'stock-summary', label: 'Stock', icon: PackageSearch },
    { id: 'mssql-connector', label: 'MS SQL', icon: Database },
    { id: 'user-mr', label: 'MR', icon: FileText },
  ];

  return (
    <div className={`lg:hidden fixed bottom-0 left-0 right-0 z-30 ${themeClasses.bgHeader} border-t px-2 py-1 flex items-center justify-around shadow-lg`}>
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeView === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={`flex flex-col items-center py-1.5 px-2 rounded-lg transition-all ${
              isActive
                ? 'text-blue-600 dark:text-cyan-400 font-bold bg-blue-50/80 dark:bg-slate-800/80'
                : 'text-gray-500 hover:text-gray-800 dark:hover:text-gray-200'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px] tracking-tight mt-0.5">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};
