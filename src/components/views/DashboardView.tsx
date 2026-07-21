import React from 'react';
import { useApp } from '../../context/AppContext';
import { getThemeClasses } from '../../utils/themeUtils';
import { 
  Package, 
  AlertTriangle, 
  Users, 
  FileText, 
  TrendingUp, 
  ArrowRight, 
  ShieldAlert, 
  CheckCircle2, 
  Plus,
  UserCheck
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  BarChart, 
  Bar, 
  CartesianGrid 
} from 'recharts';

export const DashboardView: React.FC = () => {
  const { 
    theme, 
    stock, 
    issuanceHistory, 
    employees, 
    materialRequests, 
    setActiveView,
    restockItem
  } = useApp();

  const themeClasses = getThemeClasses(theme);

  // Compute KPIs
  const totalItemsInStock = stock.reduce((acc, curr) => acc + curr.currentStock, 0);
  const lowStockItems = stock.filter((item) => item.currentStock <= item.minReorderLevel);
  const totalIssuanceRecords = issuanceHistory.length;
  const pendingMRs = materialRequests.filter((mr) => mr.status === 'Submitted').length;

  // Monthly issuance trend mock chart data
  const issuanceTrendData = [
    { month: 'Feb', issuances: 42, boots: 12, helmets: 18 },
    { month: 'Mar', issuances: 65, boots: 24, helmets: 28 },
    { month: 'Apr', issuances: 58, boots: 18, helmets: 22 },
    { month: 'May', issuances: 84, boots: 32, helmets: 35 },
    { month: 'Jun', issuances: 96, boots: 40, helmets: 42 },
    { month: 'Jul', issuances: 112, boots: 48, helmets: 52 },
  ];

  // Stock category distribution
  const categoryStockData = [
    { category: 'Head Protection', stock: 225 },
    { category: 'High-Vis Vests', stock: 295 },
    { category: 'Footwear & Boots', stock: 85 },
    { category: 'Hand Protection', stock: 325 },
    { category: 'Eye & Face', stock: 268 },
    { category: 'Fall Protection', stock: 28 },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Top Welcome Card */}
      <div className={`p-6 rounded-xl border ${themeClasses.bgCard} relative overflow-hidden`}>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-cyan-300 text-xs font-semibold mb-2">
              <ShieldAlert className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
              <span>ADC Energy Systems HSE Operations</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-gray-100 tracking-tight">
              PPE Inventory & Issuance Overview
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
              Real-time stock monitoring, site issuance metrics, and safety eligibility status.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveView('employee-issuance')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-lg ${themeClasses.btnSuccess} flex items-center gap-2 shadow-sm`}
            >
              <UserCheck className="w-4 h-4" />
              <span>Issue PPE to Employee</span>
            </button>
            <button
              onClick={() => setActiveView('user-mr')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-lg ${themeClasses.btnPrimary} flex items-center gap-2 shadow-sm`}
            >
              <Plus className="w-4 h-4" />
              <span>New Material Request</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Stock */}
        <div className={`p-4 rounded-xl border ${themeClasses.bgCard} flex items-center justify-between`}>
          <div>
            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">Total PPE Stock Available</p>
            <p className="text-2xl font-black text-gray-900 dark:text-gray-100 mt-1">{totalItemsInStock.toLocaleString()} Units</p>
            <p className="text-[11px] text-emerald-600 font-medium mt-1">Across 8 Safety Categories</p>
          </div>
          <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-cyan-400">
            <Package className="w-6 h-6" />
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className={`p-4 rounded-xl border ${themeClasses.bgCard} flex items-center justify-between`}>
          <div>
            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">Low Stock Reorder Alerts</p>
            <p className="text-2xl font-black text-amber-600 dark:text-amber-400 mt-1">{lowStockItems.length} Items</p>
            <p className="text-[11px] text-amber-600 font-medium mt-1">Below minimum threshold</p>
          </div>
          <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>

        {/* Active Staff */}
        <div className={`p-4 rounded-xl border ${themeClasses.bgCard} flex items-center justify-between`}>
          <div>
            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">Registered Personnel</p>
            <p className="text-2xl font-black text-gray-900 dark:text-gray-100 mt-1">{employees.length} Engineers</p>
            <p className="text-[11px] text-blue-600 font-medium mt-1">{totalIssuanceRecords} Total Issuance Batches</p>
          </div>
          <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Pending MRs */}
        <div className={`p-4 rounded-xl border ${themeClasses.bgCard} flex items-center justify-between`}>
          <div>
            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">Pending Material Requests</p>
            <p className="text-2xl font-black text-indigo-600 dark:text-indigo-400 mt-1">{pendingMRs} Requests</p>
            <p className="text-[11px] text-indigo-600 font-medium mt-1">Awaiting store fulfillment</p>
          </div>
          <div className="p-3 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
            <FileText className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Analytics Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Issuance Monthly Trend Chart */}
        <div className={`lg:col-span-2 p-5 rounded-xl border ${themeClasses.bgCard} space-y-4`}>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sm text-gray-900 dark:text-gray-100">Monthly PPE Issuance Volume</h3>
              <p className="text-xs text-gray-500">Tracked safety gear distribution across active ADC projects</p>
            </div>
            <span className="text-xs font-mono text-blue-600 font-bold bg-blue-50 px-2 py-1 rounded">
              2026 Trend
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={issuanceTrendData}>
                <defs>
                  <linearGradient id="colorIssuance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="month" stroke="#888888" fontSize={11} />
                <YAxis stroke="#888888" fontSize={11} />
                <Tooltip />
                <Area type="monotone" dataKey="issuances" stroke="#2563EB" fillOpacity={1} fill="url(#colorIssuance)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stock Breakdown Bar Chart */}
        <div className={`p-5 rounded-xl border ${themeClasses.bgCard} space-y-4`}>
          <div>
            <h3 className="font-bold text-sm text-gray-900 dark:text-gray-100">Stock Availability by Category</h3>
            <p className="text-xs text-gray-500">Current available inventory units</p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryStockData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis type="number" stroke="#888888" fontSize={10} />
                <YAxis dataKey="category" type="category" stroke="#888888" fontSize={10} width={100} />
                <Tooltip />
                <Bar dataKey="stock" fill="#10B981" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Critical Low Stock Action List */}
      <div className={`p-5 rounded-xl border ${themeClasses.bgCard} space-y-4`}>
        <div className="flex items-center justify-between border-b pb-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            <h3 className="font-bold text-sm text-gray-900 dark:text-gray-100">
              Low Stock Reorder Alerts ({lowStockItems.length} Items)
            </h3>
          </div>
          <button
            onClick={() => setActiveView('stock-summary')}
            className="text-xs text-blue-600 hover:underline font-semibold flex items-center gap-1"
          >
            <span>View All Stock</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {lowStockItems.map((item) => (
            <div
              key={item.id}
              className="p-3.5 rounded-lg border border-amber-200 dark:border-amber-900/50 bg-amber-50/40 dark:bg-amber-950/20 flex items-center justify-between gap-3"
            >
              <div>
                <p className="font-bold text-xs text-gray-900 dark:text-gray-100">{item.name}</p>
                <p className="text-[10px] font-mono text-gray-500">{item.code}</p>
                <div className="mt-1 flex items-center gap-2 text-xs">
                  <span className="font-bold text-amber-700 dark:text-amber-400">
                    Stock: {item.currentStock} {item.unit}
                  </span>
                  <span className="text-[10px] text-gray-400">
                    (Min: {item.minReorderLevel})
                  </span>
                </div>
              </div>

              <button
                onClick={() => restockItem(item.id, 50)}
                className="px-3 py-1.5 text-xs font-bold rounded bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-2xs shrink-0"
              >
                + Restock 50
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
