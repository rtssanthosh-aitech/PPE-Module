import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getThemeClasses } from '../../utils/themeUtils';
import { StockItem } from '../../types';
import { PackageSearch, Search, Plus, RefreshCw, AlertTriangle, CheckCircle, X, ShieldCheck } from 'lucide-react';

export const StockSummaryView: React.FC = () => {
  const { theme, stock, categories, restockItem, addNewStockItem, showToast } = useApp();
  const themeClasses = getThemeClasses(theme);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Restock modal state
  const [restockItemData, setRestockItemData] = useState<StockItem | null>(null);
  const [restockQty, setRestockQty] = useState<number>(50);

  // Add Item modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newItemCode, setNewItemCode] = useState('');
  const [newItemName, setNewItemName] = useState('');
  const [newItemCat, setNewItemCat] = useState(categories[0]?.id || '');
  const [newItemUnit, setNewItemUnit] = useState('Pcs');
  const [newItemQty, setNewItemQty] = useState(50);
  const [newItemMin, setNewItemMin] = useState(20);
  const [newItemPrice, setNewItemPrice] = useState(35);
  const [newItemSpecs, setNewItemSpecs] = useState('');

  const filteredStock = stock.filter((item) => {
    const matchesSearch = 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.unit.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'all' || item.categoryId === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleRestockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!restockItemData || restockQty <= 0) return;
    restockItem(restockItemData.id, Number(restockQty));
    setRestockItemData(null);
  };

  const handleAddNewItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemCode || !newItemName) {
      showToast('warning', 'Incomplete Form', 'Please fill in code and name.');
      return;
    }

    addNewStockItem({
      categoryId: newItemCat,
      code: newItemCode,
      name: newItemName,
      unit: newItemUnit,
      currentStock: Number(newItemQty),
      minReorderLevel: Number(newItemMin),
      unitPrice: Number(newItemPrice),
      specifications: newItemSpecs,
      replacementIntervalDays: 365
    });

    setIsAddModalOpen(false);
    setNewItemCode('');
    setNewItemName('');
    setNewItemSpecs('');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Controls Card */}
      <div className={`p-5 rounded-lg border ${themeClasses.bgCard} shadow-2xs`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4 mb-4">
          <div className="flex items-center gap-2.5">
            <PackageSearch className="w-6 h-6 text-blue-600 dark:text-cyan-400" />
            <div>
              <h1 className="text-lg font-bold uppercase tracking-tight text-gray-900 dark:text-gray-100 font-sans">
                PPE STOCK INVENTORY & REORDER SUMMARY
              </h1>
              <p className="text-xs text-gray-500">
                Central warehouse stock balances, unit valuations, and threshold alerts.
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className={`px-4 py-2 text-xs font-bold rounded-md ${themeClasses.btnSuccess} flex items-center gap-1.5 shadow-2xs`}
          >
            <Plus className="w-4 h-4" />
            <span>Add New PPE Product</span>
          </button>
        </div>

        {/* Filter Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative sm:col-span-2">
            <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search by Item Name or Code (e.g. PPE-HD-01)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-9 pr-4 py-2 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border focus:outline-hidden`}
            />
          </div>

          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className={`w-full px-3 py-2 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border font-medium`}
            >
              <option value="all">All Safety Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Stock Table */}
      <div className={`rounded-lg border ${themeClasses.bgCard} shadow-2xs overflow-hidden`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className={`${themeClasses.bgTableHead} font-bold uppercase tracking-wider`}>
                <th className="py-3 px-4">Item Code</th>
                <th className="py-3 px-4">Product Name & Specifications</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4 text-center">Unit</th>
                <th className="py-3 px-4 text-center">Available Stock</th>
                <th className="py-3 px-4 text-center">Reorder Threshold</th>
                <th className="py-3 px-4 text-right">Est. Unit Price</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-slate-800">
              {filteredStock.map((item) => {
                const cat = categories.find((c) => c.id === item.categoryId);
                const isLow = item.currentStock <= item.minReorderLevel;

                return (
                  <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50">
                    <td className="py-3 px-4 font-mono font-bold text-blue-700 dark:text-cyan-300">
                      {item.code}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-gray-900 dark:text-gray-100">{item.name}</div>
                      {item.specifications && (
                        <div className="text-[10px] text-gray-500 line-clamp-1">{item.specifications}</div>
                      )}
                    </td>
                    <td className="py-3 px-4 font-medium text-gray-600 dark:text-gray-300">
                      {cat?.name || 'PPE Category'}
                    </td>
                    <td className="py-3 px-4 text-center font-semibold">{item.unit}</td>
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full font-bold text-xs ${
                          isLow
                            ? 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300 animate-pulse'
                            : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        }`}
                      >
                        {item.currentStock} {item.unit}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center font-mono text-gray-500">
                      {item.minReorderLevel}
                    </td>
                    <td className="py-3 px-4 text-right font-mono font-semibold">
                      AED {item.unitPrice.toFixed(2)}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => setRestockItemData(item)}
                        className="px-2.5 py-1 text-xs font-semibold rounded bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-cyan-300 border border-blue-200 dark:border-blue-800 hover:bg-blue-100"
                      >
                        + Restock
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Restock Modal */}
      {restockItemData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className={`w-full max-w-md rounded-xl p-5 border ${themeClasses.bgCard} shadow-2xl space-y-4`}>
            <div className="flex items-center justify-between border-b pb-2">
              <h3 className="font-bold text-sm text-gray-900 dark:text-gray-100">
                Restock Item: {restockItemData.name}
              </h3>
              <button onClick={() => setRestockItemData(null)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-gray-500">
              Current Balance: <strong className="font-mono text-blue-600">{restockItemData.currentStock} {restockItemData.unit}</strong>
            </p>

            <form onSubmit={handleRestockSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Quantity to Add
                </label>
                <input
                  type="number"
                  min="1"
                  value={restockQty}
                  onChange={(e) => setRestockQty(Number(e.target.value))}
                  className={`w-full px-3 py-2 text-sm rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border font-bold text-center`}
                  autoFocus
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setRestockItemData(null)}
                  className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-md"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`px-4 py-2 text-xs font-bold rounded-md ${themeClasses.btnSuccess}`}
                >
                  Confirm Restock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className={`w-full max-w-lg rounded-xl p-5 border ${themeClasses.bgCard} shadow-2xl space-y-4`}>
            <div className="flex items-center justify-between border-b pb-2">
              <h3 className="font-bold text-sm text-gray-900 dark:text-gray-100">
                Add New Safety Product to Catalog
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddNewItem} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Item Code</label>
                  <input
                    type="text"
                    value={newItemCode}
                    onChange={(e) => setNewItemCode(e.target.value)}
                    placeholder="e.g. PPE-EY-05"
                    className={`w-full px-3 py-1.5 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border font-mono`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Category</label>
                  <select
                    value={newItemCat}
                    onChange={(e) => setNewItemCat(e.target.value)}
                    className={`w-full px-3 py-1.5 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border`}
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Product Title</label>
                <input
                  type="text"
                  value={newItemName}
                  onChange={(e) => setNewItemName(e.target.value)}
                  placeholder="Full name & brand"
                  className={`w-full px-3 py-1.5 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border`}
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Unit</label>
                  <input
                    type="text"
                    value={newItemUnit}
                    onChange={(e) => setNewItemUnit(e.target.value)}
                    className={`w-full px-3 py-1.5 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Initial Qty</label>
                  <input
                    type="number"
                    value={newItemQty}
                    onChange={(e) => setNewItemQty(Number(e.target.value))}
                    className={`w-full px-3 py-1.5 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Min Threshold</label>
                  <input
                    type="number"
                    value={newItemMin}
                    onChange={(e) => setNewItemMin(Number(e.target.value))}
                    className={`w-full px-3 py-1.5 text-xs rounded-md ${themeClasses.inputBg} ${themeClasses.inputBorder} border`}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-md"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`px-4 py-2 text-xs font-bold rounded-md ${themeClasses.btnSuccess}`}
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
