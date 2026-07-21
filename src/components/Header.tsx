import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { getThemeClasses } from '../utils/themeUtils';
import { ThemeMode } from '../types';
import { 
  Menu, 
  Sun, 
  Moon, 
  Palette, 
  Bell, 
  User, 
  Search, 
  Check, 
  ShieldCheck, 
  ChevronDown,
  X,
  Sparkles,
  Layers,
  LogOut
} from 'lucide-react';

export const Header: React.FC = () => {
  const { 
    theme, 
    setTheme, 
    toggleSidebar, 
    user, 
    setUserRole, 
    notifications, 
    markNotificationRead, 
    markAllNotificationsRead,
    openEmployeeModal
  } = useApp();

  const themeClasses = getThemeClasses(theme);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Close menus on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
      if (themeRef.current && !themeRef.current.contains(event.target as Node)) {
        setThemeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const themesList: { id: ThemeMode; name: string; iconBg: string; borderCol: string }[] = [
    { id: 'white-red-blue', name: 'White, Red & Blue Theme', iconBg: 'bg-red-600', borderCol: 'border-blue-600' },
    { id: 'adc-classic', name: 'ADC Classic Enterprise', iconBg: 'bg-blue-600', borderCol: 'border-blue-500' },
    { id: 'light-modern', name: 'Modern Clean Slate', iconBg: 'bg-sky-500', borderCol: 'border-sky-400' },
    { id: 'dark-midnight', name: 'Industrial Dark Slate', iconBg: 'bg-slate-900', borderCol: 'border-cyan-500' },
    { id: 'safety-amber', name: 'Safety Amber Gold', iconBg: 'bg-amber-500', borderCol: 'border-amber-500' },
    { id: 'eco-forest', name: 'Eco Energy Forest', iconBg: 'bg-emerald-700', borderCol: 'border-emerald-500' },
  ];

  return (
    <header className={`sticky top-0 z-30 h-16 w-full ${themeClasses.bgHeader} transition-colors duration-200 border-b flex items-center justify-between px-3 md:px-6`}>
      {/* Left section: Menu toggle & ADC Logo */}
      <div className="flex items-center gap-3 md:gap-5">
        <button
          onClick={toggleSidebar}
          className={`p-2 rounded-md ${themeClasses.accentHover} text-gray-600 hover:text-gray-900 transition-colors focus:outline-hidden`}
          title="Toggle Navigation Sidebar"
          aria-label="Toggle Sidebar"
        >
          <Menu className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        {/* ADC Energy Systems Logo matching White, Red and Blue theme */}
        <div className="flex items-center gap-2.5">
          <div className="relative w-10 h-10 flex items-center justify-center">
            {/* Custom SVG logo with red/blue swoops */}
            <svg viewBox="0 0 100 100" className="w-9 h-9">
              <path
                d="M 20 80 C 10 50, 40 10, 80 20 C 60 25, 30 40, 25 75 Z"
                fill="#DC2626"
              />
              <path
                d="M 25 82 C 45 88, 85 70, 80 25 C 75 50, 55 75, 25 82 Z"
                fill="#1E3A8A"
              />
              <circle cx="50" cy="50" r="10" fill="#2563EB" opacity="0.9" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold tracking-tight text-lg leading-tight flex items-center gap-1.5 font-sans">
              <span className="text-red-600">A</span>
              <span className="text-blue-900 dark:text-blue-400">DC</span>
              <span className="text-xs uppercase tracking-widest font-semibold text-gray-500 dark:text-gray-400 hidden sm:inline ml-1">
                ENERGY SYSTEMS
              </span>
            </span>
            <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider hidden sm:block">
              PPE Issuance & Stock Portal
            </span>
          </div>
        </div>
      </div>

      {/* Right Controls: Quick Search, Theme Selector, Notifications, Profile */}
      <div className="flex items-center gap-2 md:gap-4">
        {/* Quick Employee Lookup shortcut */}
        <button
          onClick={() => openEmployeeModal(() => {})}
          className={`hidden lg:flex items-center gap-2 px-3 py-1.5 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.border} border text-gray-500 hover:text-gray-800 dark:hover:text-white transition-all`}
        >
          <Search className="w-3.5 h-3.5 text-gray-400" />
          <span>Quick Employee Lookup...</span>
          <kbd className="px-1.5 py-0.5 text-[10px] bg-gray-100 dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700 font-mono">
            Ctrl+K
          </kbd>
        </button>

        {/* Theme Switcher Menu */}
        <div className="relative" ref={themeRef}>
          <button
            onClick={() => setThemeMenuOpen(!themeMenuOpen)}
            className={`p-2 rounded-md ${themeClasses.accentHover} flex items-center gap-1.5 text-sm transition-colors`}
            title="Switch Theme"
            aria-label="Switch Theme"
          >
            <Sun className="w-5 h-5 text-amber-500 hidden dark:block" />
            <Sun className="w-5 h-5 text-gray-600 dark:hidden" />
            <span className="text-xs font-medium hidden md:inline capitalize">Theme</span>
            <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
          </button>

          {themeMenuOpen && (
            <div className={`absolute right-0 mt-2 w-64 rounded-lg shadow-xl ${themeClasses.bgCard} border p-2 z-50 animate-in fade-in zoom-in-95 duration-150`}>
              <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-gray-400 border-b mb-1 flex items-center justify-between">
                <span>Select Portal Theme</span>
                <Palette className="w-3.5 h-3.5" />
              </div>

              <div className="space-y-1">
                {themesList.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      setTheme(t.id);
                      setThemeMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded-md transition-colors ${
                      theme === t.id
                        ? `${themeClasses.badgeBg} font-semibold`
                        : `${themeClasses.accentHover} text-gray-700 dark:text-gray-300`
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={`w-3.5 h-3.5 rounded-full ${t.iconBg} ring-2 ${t.borderCol}`} />
                      <span>{t.name}</span>
                    </div>
                    {theme === t.id && <Check className="w-4 h-4 text-emerald-600 dark:text-cyan-400" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className={`p-2 rounded-md ${themeClasses.accentHover} relative transition-colors`}
            title="Notifications"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className={`absolute right-0 mt-2 w-80 md:w-96 rounded-lg shadow-2xl ${themeClasses.bgCard} border p-3 z-50 animate-in fade-in zoom-in-95 duration-150`}>
              <div className="flex items-center justify-between pb-2 border-b mb-2">
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-blue-500" />
                  <span className="font-semibold text-sm">System Alerts</span>
                  {unreadCount > 0 && (
                    <span className="px-2 py-0.5 text-[10px] bg-red-100 text-red-700 rounded-full font-semibold">
                      {unreadCount} New
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllNotificationsRead}
                    className="text-xs text-blue-600 hover:underline font-medium"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-72 overflow-y-auto space-y-2 pr-1">
                {notifications.length === 0 ? (
                  <div className="py-6 text-center text-xs text-gray-400">No notifications</div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => markNotificationRead(n.id)}
                      className={`p-2.5 rounded-md border text-xs cursor-pointer transition-colors ${
                        n.read
                          ? 'bg-transparent border-gray-100 dark:border-gray-800 text-gray-500'
                          : 'bg-blue-50/50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800 text-gray-800 dark:text-gray-200'
                      }`}
                    >
                      <div className="flex items-center justify-between font-semibold mb-1">
                        <span className="text-blue-600 dark:text-cyan-400">{n.title}</span>
                        <span className="text-[10px] text-gray-400">{n.timestamp}</span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-300 leading-snug">{n.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="relative pl-2 border-l border-gray-200 dark:border-gray-800" ref={profileRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 p-1 rounded-md hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors text-left"
          >
            <div className="relative">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-blue-500/50"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white" />
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="text-xs font-bold leading-tight text-gray-800 dark:text-gray-100">
                {user.name}
              </span>
              <span className="text-[11px] text-gray-500 dark:text-gray-400 leading-none">
                {user.role}
              </span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-gray-400 hidden sm:block" />
          </button>

          {profileOpen && (
            <div className={`absolute right-0 mt-2 w-64 rounded-lg shadow-2xl ${themeClasses.bgCard} border p-3 z-50`}>
              <div className="pb-3 border-b mb-2">
                <p className="font-bold text-sm text-gray-900 dark:text-gray-100">{user.name}</p>
                <p className="text-xs text-gray-500">{user.department}</p>
                <p className="text-[11px] font-mono text-blue-600 dark:text-cyan-400 mt-1">
                  ID: {user.employeeCode}
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 px-2">
                  Switch Persona / Role
                </p>
                {['IT Officer', 'Senior HSE Manager', 'Store Keeper / Storeman', 'Project Supervisor'].map((role) => (
                  <button
                    key={role}
                    onClick={() => {
                      setUserRole(role);
                      setProfileOpen(false);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 text-xs rounded transition-colors ${
                      user.role === role ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/40 dark:text-cyan-300 font-semibold' : 'hover:bg-gray-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
