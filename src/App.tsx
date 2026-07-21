import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { MobileNav } from './components/MobileNav';
import { EmployeeLookupModal } from './components/EmployeeLookupModal';
import { PrintVoucherModal } from './components/PrintVoucherModal';
import { ToastContainer } from './components/ToastContainer';
import { getThemeClasses } from './utils/themeUtils';

// Views
import { EmployeeIssuanceView } from './components/views/EmployeeIssuanceView';
import { DashboardView } from './components/views/DashboardView';
import { HiredEmployeeIssuanceView } from './components/views/HiredEmployeeIssuanceView';
import { StockSummaryView } from './components/views/StockSummaryView';
import { EligibilityReportView } from './components/views/EligibilityReportView';
import { MaterialRequestView } from './components/views/MaterialRequestView';
import { MSSQLConnectorView } from './components/views/MSSQLConnectorView';

const MainContent: React.FC = () => {
  const { activeView, theme } = useApp();
  const themeClasses = getThemeClasses(theme);

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'employee-issuance':
        return <EmployeeIssuanceView />;
      case 'hired-issuance':
        return <HiredEmployeeIssuanceView />;
      case 'stock-summary':
        return <StockSummaryView />;
      case 'eligibility-report':
        return <EligibilityReportView />;
      case 'user-mr':
        return <MaterialRequestView />;
      case 'mssql-connector':
        return <MSSQLConnectorView />;
      default:
        return <EmployeeIssuanceView />;
    }
  };

  return (
    <div className={`min-h-screen ${themeClasses.bgApp} flex flex-col font-sans transition-colors duration-200 antialiased selection:bg-blue-500 selection:text-white`}>
      {/* Top Application Header */}
      <Header />

      {/* Main App Layout */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Navigation Sidebar */}
        <Sidebar />

        {/* Primary View Container */}
        <main className="flex-1 overflow-y-auto p-3 sm:p-5 lg:p-6 pb-20 lg:pb-12 max-w-7xl mx-auto w-full">
          {renderView()}
        </main>
      </div>

      {/* Mobile Navigation Bar */}
      <MobileNav />

      {/* Dialog Modals & Toasts */}
      <EmployeeLookupModal />
      <PrintVoucherModal />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
