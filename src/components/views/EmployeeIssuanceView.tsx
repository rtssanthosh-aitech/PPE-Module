import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getThemeClasses } from '../../utils/themeUtils';
import { StockItem, Employee } from '../../types';
import { 
  Plus, 
  Trash2, 
  Save, 
  Search, 
  UserCheck, 
  Building, 
  Briefcase, 
  Printer, 
  CheckCircle2, 
  AlertCircle,
  Package,
  Layers,
  Sparkles,
  History
} from 'lucide-react';

export const EmployeeIssuanceView: React.FC = () => {
  const { 
    theme, 
    companies, 
    projects, 
    categories, 
    stock, 
    employees, 
    issuanceBuffer, 
    addToIssuanceBuffer, 
    removeFromIssuanceBuffer, 
    clearIssuanceBuffer, 
    saveIssuanceBatch,
    issuanceHistory,
    openEmployeeModal,
    setSelectedPrintVoucher,
    showToast
  } = useApp();

  const themeClasses = getThemeClasses(theme);

  // Form State
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>(companies[0]?.id || '');
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id || '');
  
  const [empCode, setEmpCode] = useState<string>('ADC-1042');
  const [empName, setEmpName] = useState<string>('Santhosh Kumar');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('');
  const [selectedItemId, setSelectedItemId] = useState<string>('');
  const [issuedQuantity, setIssuedQuantity] = useState<number>(1);
  const [reason, setReason] = useState<string>('New Joiner');
  const [deduction, setDeduction] = useState<boolean>(false);

  // Filtered stock items based on category
  const filteredStockItems = stock.filter((item) => 
    !selectedCategoryId || item.categoryId === selectedCategoryId
  );

  const selectedStockItem = stock.find((item) => item.id === selectedItemId);
  const selectedCategory = categories.find((cat) => cat.id === selectedCategoryId);

  // Auto-update selected item specs when category changes
  const handleCategoryChange = (catId: string) => {
    setSelectedCategoryId(catId);
    const firstMatchingItem = stock.find((item) => item.categoryId === catId);
    if (firstMatchingItem) {
      setSelectedItemId(firstMatchingItem.id);
    } else {
      setSelectedItemId('');
    }
  };

  const handleSelectEmployee = (emp: Employee) => {
    setEmpCode(emp.code);
    setEmpName(emp.name);
  };

  // Add Item to Buffer
  const handleAddRow = (e: React.FormEvent) => {
    e.preventDefault();

    if (!empCode || !empName) {
      showToast('warning', 'Missing Employee', 'Please enter or select an Employee ID and Name.');
      return;
    }

    if (!selectedStockItem) {
      showToast('warning', 'Select Item', 'Please select a valid PPE item.');
      return;
    }

    if (issuedQuantity <= 0) {
      showToast('warning', 'Invalid Quantity', 'Issued quantity must be at least 1.');
      return;
    }

    const success = addToIssuanceBuffer({
      employeeId: 'emp-' + empCode,
      employeeCode: empCode,
      employeeName: empName,
      categoryId: selectedStockItem.categoryId,
      categoryName: selectedCategory?.name || 'PPE Item',
      itemId: selectedStockItem.id,
      itemCode: selectedStockItem.code,
      itemName: selectedStockItem.name,
      unit: selectedStockItem.unit,
      stockAvailable: selectedStockItem.currentStock,
      issuedQuantity: Number(issuedQuantity),
      reason,
      deduction
    });

    if (success) {
      // Reset row defaults for fast next item entry
      setIssuedQuantity(1);
    }
  };

  const handleSaveBatch = () => {
    saveIssuanceBatch(selectedCompanyId, selectedProjectId);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner / Breadcrumb Title matching screenshot header */}
      <div className={`p-4 sm:p-5 rounded-lg border ${themeClasses.bgCard} shadow-2xs`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-200 dark:border-gray-800 pb-3">
          <div className="flex items-center gap-2.5">
            <UserCheck className="w-6 h-6 text-blue-600 dark:text-cyan-400" />
            <h1 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-gray-900 dark:text-gray-100 font-sans">
              PPE - EMPLOYEE ISSUANCE
            </h1>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="px-2.5 py-1 rounded bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-cyan-300 font-mono font-semibold border border-blue-200 dark:border-blue-800">
              Active Session: {issuanceBuffer.length} Items in Batch
            </span>
          </div>
        </div>

        {/* Company & Project Selectors (Matching top row from screenshot) */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
              Company
            </label>
            <select
              value={selectedCompanyId}
              onChange={(e) => setSelectedCompanyId(e.target.value)}
              className={`w-full px-3 py-2 text-xs sm:text-sm rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border focus:outline-hidden font-medium`}
            >
              <option value="">-- Select Company --</option>
              {companies.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
              Project
            </label>
            <select
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(e.target.value)}
              className={`w-full px-3 py-2 text-xs sm:text-sm rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border focus:outline-hidden font-medium`}
            >
              <option value="">-- Select Project --</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Entry Row Control Card (Matching entry controls from screenshot) */}
      <div className={`p-4 sm:p-5 rounded-lg border ${themeClasses.bgCard} shadow-2xs`}>
        <form onSubmit={handleAddRow} className="space-y-4">
          <div className="flex items-center justify-between border-b pb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              New PPE Issuance Item Entry
            </span>
            <button
              type="button"
              onClick={() => openEmployeeModal(handleSelectEmployee)}
              className="text-xs text-blue-600 dark:text-cyan-400 hover:underline font-semibold flex items-center gap-1"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Browse Employee Directory</span>
            </button>
          </div>

          {/* Input Grid Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-9 gap-3 items-end">
            {/* Employee ID */}
            <div className="lg:col-span-1">
              <label className="block text-[11px] font-semibold text-gray-600 dark:text-gray-300 mb-1">
                Employee ID
              </label>
              <input
                type="text"
                value={empCode}
                onChange={(e) => setEmpCode(e.target.value)}
                placeholder="Emp Code"
                className={`w-full px-2.5 py-2 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border focus:outline-hidden font-mono font-bold text-center`}
              />
            </div>

            {/* Employee Name */}
            <div className="lg:col-span-2">
              <label className="block text-[11px] font-semibold text-gray-600 dark:text-gray-300 mb-1">
                Employee Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={empName}
                  onChange={(e) => setEmpName(e.target.value)}
                  placeholder="Searchby Name..."
                  className={`w-full px-2.5 py-2 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border focus:outline-hidden font-medium`}
                />
              </div>
            </div>

            {/* Category */}
            <div className="lg:col-span-2">
              <label className="block text-[11px] font-semibold text-gray-600 dark:text-gray-300 mb-1">
                Category
              </label>
              <select
                value={selectedCategoryId}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className={`w-full px-2.5 py-2 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border focus:outline-hidden font-medium`}
              >
                <option value="">-- Select Category --</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Item */}
            <div className="lg:col-span-1">
              <label className="block text-[11px] font-semibold text-gray-600 dark:text-gray-300 mb-1">
                Item
              </label>
              <select
                value={selectedItemId}
                onChange={(e) => setSelectedItemId(e.target.value)}
                className={`w-full px-2 py-2 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border focus:outline-hidden font-medium`}
              >
                <option value="">Select Item</option>
                {filteredStockItems.map((stk) => (
                  <option key={stk.id} value={stk.id}>
                    {stk.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Unit */}
            <div className="lg:col-span-1">
              <label className="block text-[11px] font-semibold text-gray-600 dark:text-gray-300 mb-1">
                Unit
              </label>
              <input
                type="text"
                readOnly
                value={selectedStockItem ? selectedStockItem.unit : ''}
                placeholder="Unit"
                className="w-full px-2 py-2 text-xs rounded-md bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-center font-semibold text-gray-600 dark:text-gray-300"
              />
            </div>

            {/* Stock Display Badge */}
            <div className="lg:col-span-1">
              <label className="block text-[11px] font-semibold text-gray-600 dark:text-gray-300 mb-1">
                Stock
              </label>
              <div
                className={`w-full px-2 py-2 text-xs rounded-md border text-center font-bold ${
                  !selectedStockItem
                    ? 'bg-gray-50 border-gray-200 text-gray-400'
                    : selectedStockItem.currentStock > selectedStockItem.minReorderLevel
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-300'
                    : selectedStockItem.currentStock > 0
                    ? 'bg-amber-50 text-amber-700 border-amber-300 dark:bg-amber-950 dark:text-amber-300'
                    : 'bg-red-50 text-red-700 border-red-300 dark:bg-red-950 dark:text-red-300'
                }`}
              >
                {selectedStockItem ? selectedStockItem.currentStock : '-'}
              </div>
            </div>

            {/* Issued Quantity */}
            <div className="lg:col-span-1">
              <label className="block text-[11px] font-semibold text-gray-600 dark:text-gray-300 mb-1">
                Issued Qty
              </label>
              <input
                type="number"
                min="1"
                value={issuedQuantity}
                onChange={(e) => setIssuedQuantity(Number(e.target.value))}
                className={`w-full px-2 py-2 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border focus:outline-hidden font-bold text-center`}
              />
            </div>
          </div>

          {/* Reason & Deduction Row */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <label className="text-xs font-semibold text-gray-600 dark:text-gray-300">Reason:</label>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className={`px-3 py-1.5 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border focus:outline-hidden font-medium`}
                >
                  <option value="New Joiner">New Joiner</option>
                  <option value="Replacement (Damaged)">Replacement (Damaged)</option>
                  <option value="Annual Renewal">Annual Renewal</option>
                  <option value="Lost Item">Lost Item</option>
                  <option value="Project Requirement">Project Requirement</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="deduction"
                  checked={deduction}
                  onChange={(e) => setDeduction(e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500 border-gray-300 cursor-pointer"
                />
                <label htmlFor="deduction" className="text-xs font-semibold text-gray-700 dark:text-gray-300 cursor-pointer select-none">
                  Deduction (Payroll Applicable)
                </label>
              </div>
            </div>

            {/* ADD Button matching screenshot emerald green */}
            <button
              type="submit"
              className={`px-6 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-md ${themeClasses.btnSuccess} flex items-center justify-center gap-1.5 shadow-sm transition-all hover:scale-[1.02] active:scale-95`}
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>ADD</span>
            </button>
          </div>
        </form>
      </div>

      {/* Added Issuance Items Buffer Table (Matching dark blue table header from screenshot) */}
      <div className={`rounded-lg border ${themeClasses.bgCard} shadow-2xs overflow-hidden`}>
        <div className="p-4 border-b flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5 text-blue-600 dark:text-cyan-400" />
            <h3 className="font-bold text-sm text-gray-900 dark:text-gray-100">
              Issuance Buffer Queue ({issuanceBuffer.length} Items)
            </h3>
          </div>
          {issuanceBuffer.length > 0 && (
            <button
              onClick={clearIssuanceBuffer}
              className="text-xs text-red-600 hover:underline font-semibold"
            >
              Clear Queue
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              {/* Dark navy header bar matching screenshot */}
              <tr className={`${themeClasses.bgTableHead} font-bold uppercase tracking-wider text-[11px]`}>
                <th className="py-3 px-4">Employee</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Item</th>
                <th className="py-3 px-4 text-center">Unit</th>
                <th className="py-3 px-4 text-center">Issued Quantity</th>
                <th className="py-3 px-4">Reason</th>
                <th className="py-3 px-4 text-center">Deduction</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-slate-800">
              {issuanceBuffer.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-gray-400">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Package className="w-8 h-8 text-gray-300 dark:text-slate-700" />
                      <p className="font-medium">No items added to issuance batch yet.</p>
                      <p className="text-[11px] text-gray-400">
                        Fill in employee ID, category & item above, then click <strong className="text-emerald-600">ADD</strong>.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                issuanceBuffer.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-bold text-gray-900 dark:text-gray-100">{item.employeeName}</div>
                      <div className="text-[10px] font-mono text-blue-600 dark:text-cyan-400">{item.employeeCode}</div>
                    </td>
                    <td className="py-3 px-4 font-medium text-gray-700 dark:text-gray-300">{item.categoryName}</td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-gray-900 dark:text-gray-100">{item.itemName}</div>
                      <div className="text-[10px] font-mono text-gray-400">{item.itemCode}</div>
                    </td>
                    <td className="py-3 px-4 text-center font-medium">{item.unit}</td>
                    <td className="py-3 px-4 text-center">
                      <span className="inline-block px-2.5 py-0.5 bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-cyan-200 font-bold rounded-full text-xs">
                        {item.issuedQuantity}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{item.reason}</td>
                    <td className="py-3 px-4 text-center">
                      {item.deduction ? (
                        <span className="px-2 py-0.5 text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 rounded">
                          Yes
                        </span>
                      ) : (
                        <span className="text-gray-400">No</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => removeFromIssuanceBuffer(item.id)}
                        className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/40 rounded transition-colors"
                        title="Delete Item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Save Button Action Bar matching screenshot blue save button */}
        <div className="p-4 bg-gray-50/80 dark:bg-slate-900/80 border-t flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-gray-500">
            {issuanceBuffer.length > 0 ? (
              <span className="font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" />
                Batch ready for stock deduct & voucher generation
              </span>
            ) : (
              <span>Add items above to activate save action</span>
            )}
          </div>

          <button
            onClick={handleSaveBatch}
            disabled={issuanceBuffer.length === 0}
            className={`w-full sm:w-auto px-8 py-2.5 text-xs sm:text-sm font-bold rounded-md ${themeClasses.btnPrimary} flex items-center justify-center gap-2 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <Save className="w-4 h-4" />
            <span>Save Issuance Batch</span>
          </button>
        </div>
      </div>

      {/* Historic Issuance Log Cards below */}
      <div className={`p-4 sm:p-5 rounded-lg border ${themeClasses.bgCard} shadow-2xs`}>
        <div className="flex items-center justify-between border-b pb-3 mb-4">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-blue-600 dark:text-cyan-400" />
            <h3 className="font-bold text-sm text-gray-900 dark:text-gray-100">
              Recent PPE Employee Issuance Log History
            </h3>
          </div>
          <span className="text-xs text-gray-400 font-mono">{issuanceHistory.length} Batches Recorded</span>
        </div>

        <div className="space-y-3">
          {issuanceHistory.slice(0, 3).map((rec) => (
            <div
              key={rec.id}
              className="p-3.5 rounded-lg border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono font-bold text-xs text-blue-700 dark:text-cyan-300">
                    {rec.issuanceNo}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-semibold">
                    {rec.status}
                  </span>
                  <span className="text-xs text-gray-400 font-mono">{rec.date}</span>
                </div>
                <div className="text-xs font-semibold text-gray-800 dark:text-gray-200">
                  {rec.employeeName} ({rec.employeeCode}) — {rec.projectName}
                </div>
                <div className="text-xs text-gray-500 mt-1 flex flex-wrap gap-2">
                  {rec.items.map((it, idx) => (
                    <span key={idx} className="bg-white dark:bg-slate-800 px-2 py-0.5 rounded border text-[11px]">
                      {it.quantity}x {it.itemName}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setSelectedPrintVoucher(rec)}
                className="self-start sm:self-center px-3 py-1.5 text-xs font-semibold rounded bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-700 flex items-center gap-1.5 text-gray-700 dark:text-gray-200"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Re-print Voucher</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
