import { ThemeMode } from '../types';

export interface ThemeClasses {
  bgApp: string;
  bgHeader: string;
  bgSidebar: string;
  bgCard: string;
  bgTableHead: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  accentPrimary: string;
  accentSecondary: string;
  accentHover: string;
  badgeBg: string;
  badgeText: string;
  btnPrimary: string;
  btnSuccess: string;
  inputBg: string;
  inputBorder: string;
  inputText: string;
  activeNavBg: string;
  activeNavText: string;
  cardHeaderBg: string;
}

export const getThemeClasses = (mode: ThemeMode): ThemeClasses => {
  switch (mode) {
    case 'white-red-blue':
      return {
        bgApp: 'bg-slate-50 text-slate-900',
        bgHeader: 'bg-white border-b-2 border-red-600 text-blue-950 shadow-sm',
        bgSidebar: 'bg-blue-900 border-r border-blue-950 text-blue-100',
        bgCard: 'bg-white border border-slate-200 text-slate-900 shadow-sm rounded-2xl hover:shadow-md transition-all',
        bgTableHead: 'bg-blue-900 text-white font-bold uppercase tracking-wider border-b-2 border-red-600',
        textPrimary: 'text-slate-900',
        textSecondary: 'text-slate-700',
        textMuted: 'text-slate-500',
        border: 'border-slate-200',
        accentPrimary: 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20 rounded-xl',
        accentSecondary: 'bg-red-600 hover:bg-red-700 text-white shadow-md shadow-red-600/20 rounded-xl',
        accentHover: 'hover:bg-blue-50 text-blue-700',
        badgeBg: 'bg-blue-50 text-blue-700 border border-blue-200',
        badgeText: 'text-blue-700',
        btnPrimary: 'bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md shadow-blue-600/20 transition-all active:scale-[0.98]',
        btnSuccess: 'bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-md shadow-red-600/20 transition-all active:scale-[0.98]',
        inputBg: 'bg-white text-slate-900 placeholder-slate-400',
        inputBorder: 'border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 rounded-xl',
        inputText: 'text-slate-900',
        activeNavBg: 'bg-red-600 text-white font-bold rounded-xl shadow-lg shadow-red-900/30',
        activeNavText: 'text-white font-bold',
        cardHeaderBg: 'bg-slate-50/80 border-b border-slate-200'
      };

    case 'dark-midnight':
      return {
        bgApp: 'bg-slate-950 text-slate-100',
        bgHeader: 'bg-slate-900 border-slate-800 text-slate-100 shadow-md',
        bgSidebar: 'bg-slate-900 border-slate-800 text-slate-300',
        bgCard: 'bg-slate-900 border-slate-800 text-slate-100 rounded-2xl shadow-xl shadow-black/20',
        bgTableHead: 'bg-slate-950 text-indigo-400 border-slate-800 tracking-wider uppercase font-bold',
        textPrimary: 'text-slate-100',
        textSecondary: 'text-slate-300',
        textMuted: 'text-slate-400',
        border: 'border-slate-800',
        accentPrimary: 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-900/40 rounded-xl',
        accentSecondary: 'bg-violet-600 hover:bg-violet-500 text-white rounded-xl',
        accentHover: 'hover:bg-slate-800',
        badgeBg: 'bg-indigo-950/80 text-indigo-300 border border-indigo-800',
        badgeText: 'text-indigo-300',
        btnPrimary: 'bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-900/40 transition-all active:scale-[0.98]',
        btnSuccess: 'bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-md transition-all active:scale-[0.98]',
        inputBg: 'bg-slate-950 text-slate-100 placeholder-slate-500',
        inputBorder: 'border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 rounded-xl',
        inputText: 'text-slate-100',
        activeNavBg: 'bg-indigo-600 text-white font-medium rounded-xl shadow-lg shadow-indigo-900/30',
        activeNavText: 'text-white font-bold',
        cardHeaderBg: 'bg-slate-900/80 border-b border-slate-800'
      };

    case 'safety-amber':
      return {
        bgApp: 'bg-zinc-950 text-zinc-100',
        bgHeader: 'bg-zinc-900 border-zinc-800 text-amber-400 shadow-md',
        bgSidebar: 'bg-zinc-900 border-zinc-800 text-zinc-200',
        bgCard: 'bg-zinc-900 border-zinc-800 text-zinc-100 rounded-2xl shadow-md',
        bgTableHead: 'bg-amber-500 text-zinc-950 font-bold border-amber-600 tracking-wider uppercase',
        textPrimary: 'text-zinc-100',
        textSecondary: 'text-zinc-300',
        textMuted: 'text-zinc-400',
        border: 'border-zinc-800',
        accentPrimary: 'bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold rounded-xl shadow-md',
        accentSecondary: 'bg-orange-600 hover:bg-orange-500 text-white rounded-xl',
        accentHover: 'hover:bg-zinc-800',
        badgeBg: 'bg-amber-500/20 text-amber-300 border border-amber-500/40',
        badgeText: 'text-amber-400',
        btnPrimary: 'bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold rounded-xl shadow-md transition-all active:scale-[0.98]',
        btnSuccess: 'bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold rounded-xl shadow-md transition-all active:scale-[0.98]',
        inputBg: 'bg-zinc-950 text-zinc-100 placeholder-zinc-500',
        inputBorder: 'border-zinc-700 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 rounded-xl',
        inputText: 'text-zinc-100',
        activeNavBg: 'bg-amber-500 text-zinc-950 font-bold rounded-xl shadow-md shadow-amber-900/30',
        activeNavText: 'text-zinc-950 font-bold',
        cardHeaderBg: 'bg-zinc-900/90 border-b border-zinc-800'
      };

    case 'eco-forest':
      return {
        bgApp: 'bg-slate-50 text-emerald-950',
        bgHeader: 'bg-emerald-900 border-emerald-800 text-emerald-50 shadow-md',
        bgSidebar: 'bg-emerald-950 border-emerald-900 text-emerald-100',
        bgCard: 'bg-white border-emerald-100 text-emerald-950 rounded-2xl shadow-sm hover:shadow-md transition-all',
        bgTableHead: 'bg-emerald-900 text-emerald-50 border-emerald-950 tracking-wider uppercase font-bold',
        textPrimary: 'text-emerald-950',
        textSecondary: 'text-emerald-800',
        textMuted: 'text-emerald-600',
        border: 'border-emerald-200',
        accentPrimary: 'bg-emerald-700 hover:bg-emerald-600 text-white rounded-xl shadow-md',
        accentSecondary: 'bg-teal-700 hover:bg-teal-600 text-white rounded-xl',
        accentHover: 'hover:bg-emerald-800/20',
        badgeBg: 'bg-emerald-100 text-emerald-800 border border-emerald-300',
        badgeText: 'text-emerald-800',
        btnPrimary: 'bg-emerald-700 hover:bg-emerald-600 text-white font-bold rounded-xl shadow-md transition-all active:scale-[0.98]',
        btnSuccess: 'bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl shadow-md transition-all active:scale-[0.98]',
        inputBg: 'bg-white text-emerald-950 placeholder-emerald-400',
        inputBorder: 'border-emerald-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 rounded-xl',
        inputText: 'text-emerald-950',
        activeNavBg: 'bg-emerald-700 text-white font-semibold rounded-xl shadow-md',
        activeNavText: 'text-white font-semibold',
        cardHeaderBg: 'bg-emerald-50/80 border-b border-emerald-200'
      };

    case 'light-modern':
      return {
        bgApp: 'bg-slate-50 text-slate-800',
        bgHeader: 'bg-white border-slate-200 text-slate-900 shadow-xs',
        bgSidebar: 'bg-slate-900 border-slate-800 text-slate-300',
        bgCard: 'bg-white border border-slate-200 text-slate-900 rounded-2xl shadow-xs hover:shadow-md transition-all',
        bgTableHead: 'bg-slate-900 text-white border-slate-800 tracking-wider uppercase font-bold',
        textPrimary: 'text-slate-900',
        textSecondary: 'text-slate-700',
        textMuted: 'text-slate-500',
        border: 'border-slate-200',
        accentPrimary: 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-900/20 rounded-xl',
        accentSecondary: 'bg-sky-600 hover:bg-sky-500 text-white rounded-xl',
        accentHover: 'hover:bg-slate-100',
        badgeBg: 'bg-indigo-50 text-indigo-700 border border-indigo-200',
        badgeText: 'text-indigo-700',
        btnPrimary: 'bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-900/20 transition-all active:scale-[0.98]',
        btnSuccess: 'bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-xs transition-all active:scale-[0.98]',
        inputBg: 'bg-white text-slate-900 placeholder-slate-400',
        inputBorder: 'border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 rounded-xl',
        inputText: 'text-slate-900',
        activeNavBg: 'bg-indigo-600 text-white font-semibold rounded-xl shadow-lg shadow-indigo-900/20',
        activeNavText: 'text-white font-semibold',
        cardHeaderBg: 'bg-slate-50/80 border-b border-slate-200'
      };

    case 'adc-classic':
    default:
      return {
        bgApp: 'bg-slate-50 text-slate-900',
        bgHeader: 'bg-white border-b-2 border-red-600 text-blue-950 shadow-sm',
        bgSidebar: 'bg-blue-900 border-r border-blue-950 text-blue-100',
        bgCard: 'bg-white border border-slate-200 text-slate-900 shadow-sm rounded-2xl hover:shadow-md transition-all',
        bgTableHead: 'bg-blue-900 text-white font-bold uppercase tracking-wider border-b-2 border-red-600',
        textPrimary: 'text-slate-900',
        textSecondary: 'text-slate-700',
        textMuted: 'text-slate-500',
        border: 'border-slate-200',
        accentPrimary: 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20 rounded-xl',
        accentSecondary: 'bg-red-600 hover:bg-red-700 text-white shadow-md shadow-red-600/20 rounded-xl',
        accentHover: 'hover:bg-blue-50 text-blue-700',
        badgeBg: 'bg-blue-50 text-blue-700 border border-blue-200',
        badgeText: 'text-blue-700',
        btnPrimary: 'bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md shadow-blue-600/20 transition-all active:scale-[0.98]',
        btnSuccess: 'bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-md shadow-red-600/20 transition-all active:scale-[0.98]',
        inputBg: 'bg-white text-slate-900 placeholder-slate-400',
        inputBorder: 'border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 rounded-xl',
        inputText: 'text-slate-900',
        activeNavBg: 'bg-red-600 text-white font-bold rounded-xl shadow-lg shadow-red-900/30',
        activeNavText: 'text-white font-bold',
        cardHeaderBg: 'bg-slate-50/80 border-b border-slate-200'
      };
  }
};
