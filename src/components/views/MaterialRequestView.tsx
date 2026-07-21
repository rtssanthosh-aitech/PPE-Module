import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getThemeClasses } from '../../utils/themeUtils';
import { FileText, Plus, CheckCircle2, Clock, AlertTriangle, Send } from 'lucide-react';

export const MaterialRequestView: React.FC = () => {
  const { 
    theme, 
    materialRequests, 
    projects, 
    stock, 
    createMaterialRequest, 
    user,
    showToast 
  } = useApp();

  const themeClasses = getThemeClasses(theme);

  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id || '');
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High' | 'Urgent'>('High');
  const [selectedStockId, setSelectedStockId] = useState<string>(stock[0]?.id || '');
  const [qty, setQty] = useState<number>(50);
  const [remarks, setRemarks] = useState<string>('Stock replenishment for upcoming site shift');

  const selectedProj = projects.find((p) => p.id === selectedProjectId);
  const selectedStock = stock.find((s) => s.id === selectedStockId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedStock || qty <= 0) {
      showToast('warning', 'Invalid MR', 'Please select item and quantity.');
      return;
    }

    createMaterialRequest({
      requestedBy: user.name,
      projectName: selectedProj?.name || 'ADC Site Project',
      priority,
      items: [
        {
          itemCode: selectedStock.code,
          itemName: selectedStock.name,
          quantity: Number(qty),
          unit: selectedStock.unit,
          remarks
        }
      ]
    });

    setQty(50);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Create MR Card */}
      <div className={`p-5 rounded-lg border ${themeClasses.bgCard} shadow-2xs`}>
        <div className="flex items-center gap-2.5 border-b pb-3 mb-4">
          <FileText className="w-6 h-6 text-blue-600 dark:text-cyan-400" />
          <div>
            <h1 className="text-lg font-bold uppercase tracking-tight text-gray-900 dark:text-gray-100 font-sans">
              USER GENERATED MATERIAL REQUEST (MR)
            </h1>
            <p className="text-xs text-gray-500">
              Submit formal stock requisition orders to ADC central warehouse for site PPE replenishment.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                Project Site
              </label>
              <select
                value={selectedProjectId}
                onChange={(e) => setSelectedProjectId(e.target.value)}
                className={`w-full px-3 py-2 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border font-medium`}
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                Priority Level
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as any)}
                className={`w-full px-3 py-2 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border font-bold text-amber-600`}
              >
                <option value="Low">Low Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>
                <option value="Urgent">Urgent (Immediate Site Impact)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                Requested By
              </label>
              <input
                type="text"
                readOnly
                value={`${user.name} (${user.role})`}
                className="w-full px-3 py-2 text-xs rounded-md bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 font-semibold"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end pt-2 border-t">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                Requested PPE Item
              </label>
              <select
                value={selectedStockId}
                onChange={(e) => setSelectedStockId(e.target.value)}
                className={`w-full px-3 py-2 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border font-medium`}
              >
                {stock.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.code}) — Store Bal: {s.currentStock} {s.unit}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
                Requisition Quantity
              </label>
              <input
                type="number"
                min="1"
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className={`w-full px-3 py-2 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border font-bold text-center`}
              />
            </div>

            <button
              type="submit"
              className={`py-2.5 px-6 text-xs font-bold uppercase rounded-md ${themeClasses.btnPrimary} flex items-center justify-center gap-1.5 shadow-2xs`}
            >
              <Send className="w-4 h-4" />
              <span>Submit MR</span>
            </button>
          </div>
        </form>
      </div>

      {/* Material Requests History Table */}
      <div className={`rounded-lg border ${themeClasses.bgCard} shadow-2xs overflow-hidden`}>
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="font-bold text-sm text-gray-900 dark:text-gray-100">
            Material Requests Register ({materialRequests.length} MRs)
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className={`${themeClasses.bgTableHead} font-bold uppercase tracking-wider`}>
                <th className="py-3 px-4">MR No. & Date</th>
                <th className="py-3 px-4">Requested By</th>
                <th className="py-3 px-4">Project</th>
                <th className="py-3 px-4">Requisition Details</th>
                <th className="py-3 px-4 text-center">Priority</th>
                <th className="py-3 px-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-slate-800">
              {materialRequests.map((mr) => (
                <tr key={mr.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50">
                  <td className="py-3 px-4 font-mono font-bold text-blue-700 dark:text-cyan-300">
                    {mr.mrNo}
                    <span className="block text-[10px] text-gray-400 font-normal">{mr.date}</span>
                  </td>
                  <td className="py-3 px-4 font-semibold text-gray-800 dark:text-gray-200">{mr.requestedBy}</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{mr.projectName}</td>
                  <td className="py-3 px-4">
                    {mr.items.map((it, idx) => (
                      <div key={idx} className="font-bold text-gray-900 dark:text-gray-100">
                        {it.quantity} {it.unit} x {it.itemName}
                        <span className="block text-[10px] text-gray-400 font-normal">{it.remarks}</span>
                      </div>
                    ))}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`px-2 py-0.5 text-[10px] font-bold rounded ${
                        mr.priority === 'Urgent'
                          ? 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                          : mr.priority === 'High'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                          : 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-cyan-300'
                      }`}
                    >
                      {mr.priority}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full ${
                        mr.status === 'Approved'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : mr.status === 'Submitted'
                          ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-cyan-300'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {mr.status}
                    </span>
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
