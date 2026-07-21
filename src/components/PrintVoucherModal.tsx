import React from 'react';
import { useApp } from '../context/AppContext';
import { getThemeClasses } from '../utils/themeUtils';
import { IssuanceRecord } from '../types';
import { Printer, X, Download, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const PrintVoucherModal: React.FC = () => {
  const { selectedPrintVoucher, setSelectedPrintVoucher, theme } = useApp();
  const themeClasses = getThemeClasses(theme);

  if (!selectedPrintVoucher) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/70 backdrop-blur-xs overflow-y-auto">
      <div className={`w-full max-w-3xl rounded-xl shadow-2xl ${themeClasses.bgCard} border overflow-hidden my-auto`}>
        {/* Top Control Bar (Hidden during printing) */}
        <div className={`px-4 py-3 ${themeClasses.cardHeaderBg} border-b flex items-center justify-between print:hidden`}>
          <div className="flex items-center gap-2">
            <Printer className="w-5 h-5 text-blue-600 dark:text-cyan-400" />
            <span className="font-bold text-sm text-gray-900 dark:text-gray-100">
              Official PPE Issuance Voucher / Receipt
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className={`px-3 py-1.5 text-xs font-bold rounded-md ${themeClasses.btnPrimary} flex items-center gap-1.5`}
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save as PDF</span>
            </button>
            <button
              onClick={() => setSelectedPrintVoucher(null)}
              className="p-1.5 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Receipt Content */}
        <div className="p-6 sm:p-8 bg-white text-slate-900 font-sans print:p-0 print:m-0" id="printable-voucher">
          {/* Voucher Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start border-b-2 border-slate-900 pb-4 mb-6 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center bg-slate-900 text-white rounded-lg p-2 shrink-0">
                <ShieldCheck className="w-8 h-8 text-emerald-400" />
              </div>
              <div>
                <h1 className="text-xl font-black text-slate-900 tracking-tight uppercase">
                  ADC ENERGY SYSTEMS L.L.C.
                </h1>
                <p className="text-xs text-slate-600 font-medium">
                  Health, Safety & Environment (HSE) Department - PPE Store Management
                </p>
                <p className="text-[10px] text-slate-400">
                  ISO 45001:2018 Certified Occupational Health & Safety Management
                </p>
              </div>
            </div>

            <div className="text-right sm:text-right w-full sm:w-auto">
              <span className="inline-block px-3 py-1 bg-blue-900 text-white text-xs font-mono font-bold rounded mb-1">
                {selectedPrintVoucher.issuanceNo}
              </span>
              <p className="text-xs font-semibold text-slate-700">
                Date: <span className="font-mono">{selectedPrintVoucher.date}</span>
              </p>
              <p className="text-[11px] text-emerald-700 font-bold flex items-center justify-end gap-1 mt-0.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Status: {selectedPrintVoucher.status}
              </p>
            </div>
          </div>

          {/* Employee & Project Information Block */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200 mb-6 text-xs">
            <div className="space-y-1">
              <p className="text-slate-500 font-semibold uppercase text-[10px] tracking-wider">Employee Details</p>
              <p className="font-bold text-sm text-slate-900">{selectedPrintVoucher.employeeName}</p>
              <p><span className="text-slate-500">Employee ID:</span> <span className="font-mono font-bold text-blue-900">{selectedPrintVoucher.employeeCode}</span></p>
              <p><span className="text-slate-500">Department:</span> {selectedPrintVoucher.department}</p>
            </div>
            <div className="space-y-1">
              <p className="text-slate-500 font-semibold uppercase text-[10px] tracking-wider">Issuance Context</p>
              <p className="font-bold text-slate-900">{selectedPrintVoucher.companyName}</p>
              <p><span className="text-slate-500">Project:</span> {selectedPrintVoucher.projectName}</p>
              <p><span className="text-slate-500">Issued By:</span> {selectedPrintVoucher.issuedBy}</p>
            </div>
          </div>

          {/* Issued Items Table */}
          <div className="mb-6">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-800 mb-2 border-b pb-1">
              Issued Personal Protective Equipment Items
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white font-bold">
                    <th className="p-2 border border-slate-700">#</th>
                    <th className="p-2 border border-slate-700">Item Description</th>
                    <th className="p-2 border border-slate-700">Category</th>
                    <th className="p-2 border border-slate-700 text-center">Unit</th>
                    <th className="p-2 border border-slate-700 text-center">Qty</th>
                    <th className="p-2 border border-slate-700">Reason for Issuance</th>
                    <th className="p-2 border border-slate-700 text-center">Deduction</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedPrintVoucher.items.map((item, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                      <td className="p-2 border border-slate-200 font-mono text-center">{idx + 1}</td>
                      <td className="p-2 border border-slate-200 font-bold">
                        {item.itemName}
                        <span className="block text-[10px] font-mono text-slate-500">{item.itemCode}</span>
                      </td>
                      <td className="p-2 border border-slate-200">{item.categoryName}</td>
                      <td className="p-2 border border-slate-200 text-center">{item.unit}</td>
                      <td className="p-2 border border-slate-200 text-center font-bold">{item.quantity}</td>
                      <td className="p-2 border border-slate-200">{item.reason}</td>
                      <td className="p-2 border border-slate-200 text-center">
                        {item.deduction ? (
                          <span className="font-bold text-amber-700">Yes (Payroll)</span>
                        ) : (
                          <span className="text-slate-500">No (Company)</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Acknowledgement Statement */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded text-[11px] text-slate-600 mb-8 leading-relaxed">
            <p className="font-bold text-slate-800 mb-1">Employee Declaration & Safety Acknowledgment:</p>
            I acknowledge receipt of the above listed Personal Protective Equipment (PPE) in clean, functional condition. I agree to wear and inspect this equipment as mandated by ADC Energy Systems HSE regulations.
          </div>

          {/* Signatures & QR Block */}
          <div className="grid grid-cols-3 gap-6 text-xs pt-4 border-t border-slate-300">
            <div className="text-center space-y-8">
              <p className="font-bold text-slate-700">Issued By (HSE / Storeman)</p>
              <div className="border-b border-dashed border-slate-400 w-3/4 mx-auto" />
              <p className="text-[10px] text-slate-400">Signature & Date</p>
            </div>

            <div className="text-center space-y-8">
              <p className="font-bold text-slate-700">Employee Signature</p>
              <div className="border-b border-dashed border-slate-400 w-3/4 mx-auto" />
              <p className="text-[10px] text-slate-400">Signature & Date</p>
            </div>

            <div className="flex flex-col items-center justify-center border-l pl-4">
              <div className="w-16 h-16 bg-slate-100 border border-slate-300 flex items-center justify-center text-[9px] font-mono text-center p-1 font-bold">
                [ QR CODE AUDIT VERIFIED ]
              </div>
              <p className="text-[9px] font-mono text-slate-400 mt-1">
                Ref: {selectedPrintVoucher.issuanceNo}
              </p>
            </div>
          </div>
        </div>

        <div className="p-3 bg-gray-50 dark:bg-slate-900 border-t text-right print:hidden">
          <button
            onClick={() => setSelectedPrintVoucher(null)}
            className="px-4 py-1.5 text-xs font-semibold rounded-md bg-gray-200 dark:bg-slate-800 text-gray-700 dark:text-gray-200 hover:bg-gray-300"
          >
            Close Voucher
          </button>
        </div>
      </div>
    </div>
  );
};
