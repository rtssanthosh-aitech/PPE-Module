import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getThemeClasses } from '../../utils/themeUtils';
import { ShieldCheck, CheckCircle2, Clock, AlertCircle, RefreshCw, Send } from 'lucide-react';

export const EligibilityReportView: React.FC = () => {
  const { 
    theme, 
    eligibilityRecords, 
    addToIssuanceBuffer, 
    setActiveView, 
    stock, 
    showToast 
  } = useApp();

  const themeClasses = getThemeClasses(theme);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredRecords = eligibilityRecords.filter((rec) => {
    if (filterStatus === 'all') return true;
    return rec.status.toLowerCase().replace(' ', '-') === filterStatus;
  });

  const handleQueueEligible = (rec: typeof eligibilityRecords[0]) => {
    // Find matching stock item
    const matchingStock = stock.find((s) => s.id === rec.itemId) || stock[0];

    addToIssuanceBuffer({
      employeeId: rec.employeeId,
      employeeCode: rec.employeeCode,
      employeeName: rec.employeeName,
      categoryId: matchingStock.categoryId,
      categoryName: rec.categoryName,
      itemId: matchingStock.id,
      itemCode: matchingStock.code,
      itemName: matchingStock.name,
      unit: matchingStock.unit,
      stockAvailable: matchingStock.currentStock,
      issuedQuantity: 1,
      reason: 'Annual Renewal (Eligible)',
      deduction: false
    });

    showToast('success', 'Queued for Issuance', `Added renewal ${rec.itemName} for ${rec.employeeName} to buffer.`);
    setActiveView('employee-issuance');
  };

  return (
    <div className="space-y-6 pb-12">
      <div className={`p-5 rounded-lg border ${themeClasses.bgCard} shadow-2xs`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4 mb-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-6 h-6 text-blue-600 dark:text-cyan-400" />
            <div>
              <h1 className="text-lg font-bold uppercase tracking-tight text-gray-900 dark:text-gray-100 font-sans">
                PPE ELIGIBILITY STATUS & REPLACEMENT MATRIX
              </h1>
              <p className="text-xs text-gray-500">
                Automated ISO 45001 replacement schedule based on safety gear shelf life and standard issue intervals.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded ${
                filterStatus === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-slate-800 text-gray-600'
              }`}
            >
              All Records
            </button>
            <button
              onClick={() => setFilterStatus('eligible-now')}
              className={`px-3 py-1.5 text-xs font-semibold rounded ${
                filterStatus === 'eligible-now' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-700'
              }`}
            >
              Eligible Now
            </button>
            <button
              onClick={() => setFilterStatus('due-soon')}
              className={`px-3 py-1.5 text-xs font-semibold rounded ${
                filterStatus === 'due-soon' ? 'bg-amber-600 text-white' : 'bg-amber-50 text-amber-700'
              }`}
            >
              Due Soon
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className={`${themeClasses.bgTableHead} font-bold uppercase tracking-wider`}>
                <th className="py-3 px-4">Employee ID & Name</th>
                <th className="py-3 px-4">Designation & Project</th>
                <th className="py-3 px-4">PPE Item Category</th>
                <th className="py-3 px-4 text-center">Last Issued</th>
                <th className="py-3 px-4 text-center">Next Eligible Date</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-slate-800">
              {filteredRecords.map((rec, idx) => (
                <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-slate-800/50">
                  <td className="py-3 px-4">
                    <div className="font-bold text-gray-900 dark:text-gray-100">{rec.employeeName}</div>
                    <div className="text-[10px] font-mono text-blue-600 dark:text-cyan-400">{rec.employeeCode}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-gray-800 dark:text-gray-200">{rec.designation}</div>
                    <div className="text-[10px] text-gray-500">{rec.projectName}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-bold text-gray-900 dark:text-gray-100">{rec.itemName}</div>
                    <div className="text-[10px] text-gray-400">{rec.categoryName}</div>
                  </td>
                  <td className="py-3 px-4 text-center font-mono text-gray-600 dark:text-gray-300">
                    {rec.lastIssuedDate || 'N/A (New)'}
                  </td>
                  <td className="py-3 px-4 text-center font-mono font-bold text-gray-800 dark:text-gray-200">
                    {rec.nextEligibleDate}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {rec.status === 'Eligible Now' ? (
                      <span className="px-2.5 py-0.5 text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 rounded-full flex items-center justify-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        Eligible Now
                      </span>
                    ) : rec.status === 'Due Soon' ? (
                      <span className="px-2.5 py-0.5 text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 rounded-full flex items-center justify-center gap-1">
                        <Clock className="w-3 h-3" />
                        Due in {rec.dueDays} Days
                      </span>
                    ) : (
                      <span className="px-2.5 py-0.5 text-[10px] font-medium bg-gray-100 text-gray-600 rounded-full">
                        Not Eligible
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {rec.status === 'Eligible Now' ? (
                      <button
                        onClick={() => handleQueueEligible(rec)}
                        className={`px-3 py-1.5 text-xs font-bold rounded ${themeClasses.btnSuccess} flex items-center justify-center gap-1 mx-auto shadow-2xs`}
                      >
                        <Send className="w-3 h-3" />
                        <span>Issue Replacement</span>
                      </button>
                    ) : (
                      <span className="text-[10px] text-gray-400">On Schedule</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
