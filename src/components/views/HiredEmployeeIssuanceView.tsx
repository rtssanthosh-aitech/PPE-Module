import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getThemeClasses } from '../../utils/themeUtils';
import { Users, Plus, CheckCircle2, RotateCcw, ShieldCheck, Building2, Ticket } from 'lucide-react';

export const HiredEmployeeIssuanceView: React.FC = () => {
  const { 
    theme, 
    projects, 
    stock, 
    hiredEmployees, 
    hiredIssuanceHistory, 
    addHiredIssuance,
    showToast 
  } = useApp();

  const themeClasses = getThemeClasses(theme);

  const [contractorName, setContractorName] = useState<string>('Al Hamra Manpower Services');
  const [gatePassNo, setGatePassNo] = useState<string>('GP-2026-9920');
  const [workerName, setWorkerName] = useState<string>('Farhan Ali');
  const [workerCode, setWorkerCode] = useState<string>('EXT-901');
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id || '');
  const [selectedStockId, setSelectedStockId] = useState<string>(stock[0]?.id || '');
  const [quantity, setQuantity] = useState<number>(1);
  const [isReturnable, setIsReturnable] = useState<boolean>(true);

  const selectedStock = stock.find((s) => s.id === selectedStockId);
  const selectedProj = projects.find((p) => p.id === selectedProjectId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!contractorName || !workerName || !selectedStock) {
      showToast('warning', 'Incomplete Form', 'Please complete all required hired issuance fields.');
      return;
    }

    addHiredIssuance({
      contractorName,
      gatePassNo,
      workerName,
      workerCode,
      projectName: selectedProj?.name || 'Site Project',
      itemCode: selectedStock.code,
      itemName: selectedStock.name,
      unit: selectedStock.unit,
      quantity: Number(quantity),
      isReturnable,
      issuedBy: 'HSE Field Storeman'
    });

    setQuantity(1);
  };

  return (
    <div className="space-y-6 pb-12">
      <div className={`p-5 rounded-lg border ${themeClasses.bgCard} shadow-2xs`}>
        <div className="flex items-center gap-2.5 border-b pb-3 mb-4">
          <Users className="w-6 h-6 text-blue-600 dark:text-cyan-400" />
          <div>
            <h1 className="text-lg font-bold uppercase tracking-tight text-gray-900 dark:text-gray-100 font-sans">
              HIRED / SUBCONTRACTOR EMPLOYEE PPE ISSUANCE
            </h1>
            <p className="text-xs text-gray-500">
              Issuance tracking for external contractors, gate-pass holders, and temporary project trades.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                Contractor Company Name
              </label>
              <input
                type="text"
                value={contractorName}
                onChange={(e) => setContractorName(e.target.value)}
                placeholder="e.g. Al Hamra Manpower Services"
                className={`w-full px-3 py-2 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border font-medium`}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                Gate Pass / Security ID No.
              </label>
              <input
                type="text"
                value={gatePassNo}
                onChange={(e) => setGatePassNo(e.target.value)}
                placeholder="e.g. GP-2026-9920"
                className={`w-full px-3 py-2 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border font-mono font-bold`}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                Worker Name & Code
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={workerName}
                  onChange={(e) => setWorkerName(e.target.value)}
                  placeholder="Worker Name"
                  className={`w-2/3 px-3 py-2 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border font-medium`}
                />
                <input
                  type="text"
                  value={workerCode}
                  onChange={(e) => setWorkerCode(e.target.value)}
                  placeholder="Code"
                  className={`w-1/3 px-2 py-2 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border font-mono text-center`}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                Project Assignment
              </label>
              <select
                value={selectedProjectId}
                onChange={(e) => setSelectedProjectId(e.target.value)}
                className={`w-full px-3 py-2 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border font-medium`}
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4 items-end pt-2 border-t">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                PPE Item
              </label>
              <select
                value={selectedStockId}
                onChange={(e) => setSelectedStockId(e.target.value)}
                className={`w-full px-3 py-2 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border font-medium`}
              >
                {stock.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.code}) — Stock: {s.currentStock} {s.unit}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                Quantity ({selectedStock?.unit})
              </label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className={`w-full px-3 py-2 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border font-bold text-center`}
              />
            </div>

            <div className="flex items-center gap-2 py-2">
              <input
                type="checkbox"
                id="returnable"
                checked={isReturnable}
                onChange={(e) => setIsReturnable(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded"
              />
              <label htmlFor="returnable" className="text-xs font-semibold text-gray-700 dark:text-gray-300 cursor-pointer">
                Returnable Item (Deposit Required)
              </label>
            </div>

            <button
              type="submit"
              className={`w-full py-2.5 text-xs font-bold uppercase rounded-md ${themeClasses.btnSuccess} flex items-center justify-center gap-1.5`}
            >
              <Plus className="w-4 h-4" />
              <span>Issue to Worker</span>
            </button>
          </div>
        </form>
      </div>

      {/* Hired Worker Issuance Log Table */}
      <div className={`rounded-lg border ${themeClasses.bgCard} shadow-2xs overflow-hidden`}>
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="font-bold text-sm text-gray-900 dark:text-gray-100">
            Hired Worker Issuance Register ({hiredIssuanceHistory.length} Records)
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className={`${themeClasses.bgTableHead} font-bold uppercase tracking-wider`}>
                <th className="py-3 px-4">Ref No. & Date</th>
                <th className="py-3 px-4">Contractor</th>
                <th className="py-3 px-4">Worker & Gate Pass</th>
                <th className="py-3 px-4">Item & Qty</th>
                <th className="py-3 px-4 text-center">Return Status</th>
                <th className="py-3 px-4 text-right">Issued By</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-slate-800">
              {hiredIssuanceHistory.map((rec) => (
                <tr key={rec.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50">
                  <td className="py-3 px-4 font-mono">
                    <span className="font-bold text-blue-700 dark:text-cyan-300">{rec.issuanceNo}</span>
                    <span className="block text-[10px] text-gray-400">{rec.date}</span>
                  </td>
                  <td className="py-3 px-4 font-semibold text-gray-800 dark:text-gray-200">{rec.contractorName}</td>
                  <td className="py-3 px-4">
                    <div className="font-bold">{rec.workerName}</div>
                    <div className="text-[10px] font-mono text-gray-500">Pass: {rec.gatePassNo} ({rec.workerCode})</div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-bold text-gray-900 dark:text-gray-100">{rec.quantity}x {rec.itemName}</div>
                    <div className="text-[10px] font-mono text-gray-400">{rec.itemCode}</div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    {rec.isReturnable ? (
                      <span className="px-2 py-0.5 text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 rounded">
                        Returnable ({rec.returnStatus})
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 text-[10px] font-bold bg-gray-100 text-gray-600 rounded">
                        Non-Returnable
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right text-gray-500">{rec.issuedBy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
