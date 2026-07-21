import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { getThemeClasses } from '../utils/themeUtils';
import { Employee } from '../types';
import { Search, X, User, Building, Briefcase, Phone, Mail, CheckCircle } from 'lucide-react';

export const EmployeeLookupModal: React.FC = () => {
  const { 
    isEmployeeModalOpen, 
    setIsEmployeeModalOpen, 
    onSelectEmployeeFromModal, 
    employees, 
    theme,
    projects
  } = useApp();

  const themeClasses = getThemeClasses(theme);
  const [searchTerm, setSearchTerm] = useState('');

  if (!isEmployeeModalOpen) return null;

  const filteredEmployees = employees.filter((e) => 
    e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.designation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (emp: Employee) => {
    if (onSelectEmployeeFromModal) {
      onSelectEmployeeFromModal(emp);
    }
    setIsEmployeeModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className={`w-full max-w-2xl rounded-xl shadow-2xl ${themeClasses.bgCard} border overflow-hidden flex flex-col max-h-[85vh]`}>
        {/* Header */}
        <div className={`px-4 py-3 ${themeClasses.cardHeaderBg} flex items-center justify-between border-b`}>
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-blue-600 dark:text-cyan-400" />
            <h3 className="font-bold text-base text-gray-900 dark:text-gray-100">
              ADC Staff Directory & Employee Lookup
            </h3>
          </div>
          <button
            onClick={() => setIsEmployeeModalOpen(false)}
            className="p-1 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-4 border-b">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search by Employee Code (e.g. ADC-1042), Full Name, Department or Title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-9 pr-4 py-2.5 text-xs sm:text-sm ${themeClasses.inputBg} ${themeClasses.inputBorder} border rounded-lg focus:outline-hidden`}
              autoFocus
            />
          </div>
        </div>

        {/* Employee List */}
        <div className="p-4 overflow-y-auto space-y-2 flex-1">
          {filteredEmployees.length === 0 ? (
            <div className="py-12 text-center text-xs text-gray-400">
              No employees matched "{searchTerm}"
            </div>
          ) : (
            filteredEmployees.map((emp) => {
              const project = projects.find((p) => p.id === emp.projectId);
              return (
                <div
                  key={emp.id}
                  onClick={() => handleSelect(emp)}
                  className={`p-3 rounded-lg border cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    themeClasses.accentHover
                  } hover:border-blue-400 dark:hover:border-cyan-500`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-cyan-300 font-bold flex items-center justify-center text-xs shrink-0">
                      {emp.code.split('-')[1] || emp.code}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-gray-900 dark:text-gray-100">
                          {emp.name}
                        </span>
                        <span className="px-2 py-0.5 text-[10px] font-mono bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-cyan-300 rounded border border-blue-200 dark:border-blue-800 font-semibold">
                          {emp.code}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-3 h-3 text-gray-400" />
                          {emp.designation}
                        </span>
                        <span className="flex items-center gap-1">
                          <Building className="w-3 h-3 text-gray-400" />
                          {emp.department}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelect(emp);
                    }}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md ${themeClasses.btnPrimary} flex items-center justify-center gap-1 shrink-0`}
                  >
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>Select</span>
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="p-3 bg-gray-50 dark:bg-slate-900 border-t text-[11px] text-gray-500 flex justify-between items-center">
          <span>Showing {filteredEmployees.length} of {employees.length} active ADC personnel</span>
          <span className="font-mono text-blue-600 dark:text-cyan-400">Click entry to auto-fill</span>
        </div>
      </div>
    </div>
  );
};
