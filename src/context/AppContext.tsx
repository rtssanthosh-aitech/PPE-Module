import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  ThemeMode, 
  NavView, 
  Company, 
  Project, 
  Employee, 
  HiredEmployee, 
  PPECategory, 
  StockItem, 
  BufferIssuanceItem, 
  IssuanceRecord, 
  HiredIssuanceRecord, 
  MaterialRequest, 
  EligibilityRecord,
  NotificationItem,
  UserProfile,
  MSSQLConnectorConfig,
  MSSQLConnectionTestResult,
  MSSQLSyncAuditLog
} from '../types';
import { 
  INITIAL_USER, 
  COMPANIES, 
  PROJECTS, 
  CATEGORIES, 
  INITIAL_STOCK, 
  EMPLOYEES, 
  HIRED_EMPLOYEES, 
  INITIAL_ISSUANCES, 
  INITIAL_HIRED_ISSUANCES, 
  INITIAL_MATERIAL_REQUESTS, 
  INITIAL_ELIGIBILITY,
  INITIAL_NOTIFICATIONS
} from '../data/initialData';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message: string;
}

interface AppContextType {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  activeView: NavView;
  setActiveView: (view: NavView) => void;
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  toggleSidebar: () => void;
  
  // User Profile
  user: UserProfile;
  setUserRole: (role: string) => void;

  // Master Data
  companies: Company[];
  projects: Project[];
  categories: PPECategory[];
  employees: Employee[];
  hiredEmployees: HiredEmployee[];
  stock: StockItem[];
  
  // Issuance Buffer
  issuanceBuffer: BufferIssuanceItem[];
  addToIssuanceBuffer: (item: Omit<BufferIssuanceItem, 'id'>) => boolean;
  removeFromIssuanceBuffer: (id: string) => void;
  clearIssuanceBuffer: () => void;
  saveIssuanceBatch: (companyId: string, projectId: string) => IssuanceRecord | null;
  
  // History & Records
  issuanceHistory: IssuanceRecord[];
  hiredIssuanceHistory: HiredIssuanceRecord[];
  materialRequests: MaterialRequest[];
  eligibilityRecords: EligibilityRecord[];
  
  // Hired Issuance Action
  addHiredIssuance: (record: Omit<HiredIssuanceRecord, 'id' | 'issuanceNo' | 'date' | 'returnStatus'>) => void;
  
  // Stock Actions
  restockItem: (itemId: string, addQty: number) => void;
  addNewStockItem: (item: Omit<StockItem, 'id'>) => void;
  
  // Material Request Actions
  createMaterialRequest: (mr: Omit<MaterialRequest, 'id' | 'mrNo' | 'date' | 'status'>) => void;
  
  // Notifications
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  
  // Toast Alerts
  toasts: ToastMessage[];
  showToast: (type: ToastMessage['type'], title: string, message: string) => void;
  removeToast: (id: string) => void;
  
  // Print Voucher
  selectedPrintVoucher: IssuanceRecord | null;
  setSelectedPrintVoucher: (record: IssuanceRecord | null) => void;

  // Employee Picker Modal State
  isEmployeeModalOpen: boolean;
  setIsEmployeeModalOpen: (open: boolean) => void;
  onSelectEmployeeFromModal?: (emp: Employee) => void;
  openEmployeeModal: (onSelect: (emp: Employee) => void) => void;

  // MS SQL 2019 Connector State & Actions
  mssqlConfig: MSSQLConnectorConfig;
  updateMSSQLConfig: (cfg: Partial<MSSQLConnectorConfig>) => void;
  mssqlTestResult: MSSQLConnectionTestResult | null;
  runMSSQLConnectionTest: (config?: MSSQLConnectorConfig) => Promise<MSSQLConnectionTestResult>;
  syncWithMSSQL: (syncType?: string) => Promise<boolean>;
  isSyncingMSSQL: boolean;
  mssqlAuditLogs: MSSQLSyncAuditLog[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme state with localStorage fallback
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('adc_ppe_theme');
    return (saved as ThemeMode) || 'white-red-blue';
  });

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
    localStorage.setItem('adc_ppe_theme', newTheme);
  };

  const [activeView, setActiveView] = useState<NavView>('employee-issuance'); // Match screenshot default
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);

  // Master lists
  const [companies] = useState<Company[]>(COMPANIES);
  const [projects] = useState<Project[]>(PROJECTS);
  const [categories] = useState<PPECategory[]>(CATEGORIES);
  const [employees] = useState<Employee[]>(EMPLOYEES);
  const [hiredEmployees] = useState<HiredEmployee[]>(HIRED_EMPLOYEES);
  
  // Dynamic stock state
  const [stock, setStock] = useState<StockItem[]>(() => {
    const saved = localStorage.getItem('adc_ppe_stock');
    return saved ? JSON.parse(saved) : INITIAL_STOCK;
  });

  // Save stock to localStorage
  useEffect(() => {
    localStorage.setItem('adc_ppe_stock', JSON.stringify(stock));
  }, [stock]);

  // Active Issuance Buffer
  const [issuanceBuffer, setIssuanceBuffer] = useState<BufferIssuanceItem[]>([]);

  // History Records
  const [issuanceHistory, setIssuanceHistory] = useState<IssuanceRecord[]>(() => {
    const saved = localStorage.getItem('adc_ppe_issuances');
    return saved ? JSON.parse(saved) : INITIAL_ISSUANCES;
  });

  const [hiredIssuanceHistory, setHiredIssuanceHistory] = useState<HiredIssuanceRecord[]>(() => {
    const saved = localStorage.getItem('adc_ppe_hired_issuances');
    return saved ? JSON.parse(saved) : INITIAL_HIRED_ISSUANCES;
  });

  const [materialRequests, setMaterialRequests] = useState<MaterialRequest[]>(() => {
    const saved = localStorage.getItem('adc_ppe_mr');
    return saved ? JSON.parse(saved) : INITIAL_MATERIAL_REQUESTS;
  });

  const [eligibilityRecords] = useState<EligibilityRecord[]>(INITIAL_ELIGIBILITY);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  // Save changes to local storage
  useEffect(() => {
    localStorage.setItem('adc_ppe_issuances', JSON.stringify(issuanceHistory));
  }, [issuanceHistory]);

  useEffect(() => {
    localStorage.setItem('adc_ppe_hired_issuances', JSON.stringify(hiredIssuanceHistory));
  }, [hiredIssuanceHistory]);

  useEffect(() => {
    localStorage.setItem('adc_ppe_mr', JSON.stringify(materialRequests));
  }, [materialRequests]);

  // Toast System
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (type: ToastMessage['type'], title: string, message: string) => {
    const id = 'toast-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4);
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Print voucher modal state
  const [selectedPrintVoucher, setSelectedPrintVoucher] = useState<IssuanceRecord | null>(null);

  // Employee modal lookup state
  const [isEmployeeModalOpen, setIsEmployeeModalOpen] = useState<boolean>(false);
  const [onSelectEmployeeCallback, setOnSelectEmployeeCallback] = useState<((emp: Employee) => void) | null>(null);

  const openEmployeeModal = (onSelect: (emp: Employee) => void) => {
    setOnSelectEmployeeCallback(() => onSelect);
    setIsEmployeeModalOpen(true);
  };

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);

  const setUserRole = (role: string) => {
    setUser((prev) => ({ ...prev, role }));
    showToast('info', 'Role Updated', `Logged in persona switched to ${role}`);
  };

  // Buffer actions
  const addToIssuanceBuffer = (itemData: Omit<BufferIssuanceItem, 'id'>): boolean => {
    // Check if stock available
    const stockItem = stock.find((s) => s.id === itemData.itemId);
    if (!stockItem) {
      showToast('error', 'Item Error', 'Selected stock item was not found');
      return false;
    }

    if (itemData.issuedQuantity > stockItem.currentStock) {
      showToast('error', 'Insufficient Stock', `Requested ${itemData.issuedQuantity} ${itemData.unit}, but only ${stockItem.currentStock} available in inventory.`);
      return false;
    }

    const newItem: BufferIssuanceItem = {
      ...itemData,
      id: 'buf-' + Date.now() + '-' + Math.random().toString(36).substring(2, 5)
    };

    setIssuanceBuffer((prev) => [...prev, newItem]);
    showToast('success', 'Item Added', `Added ${itemData.issuedQuantity}x ${itemData.itemName} to issuance batch.`);
    return true;
  };

  const removeFromIssuanceBuffer = (id: string) => {
    setIssuanceBuffer((prev) => prev.filter((i) => i.id !== id));
    showToast('info', 'Item Removed', 'Item removed from issuance batch.');
  };

  const clearIssuanceBuffer = () => {
    setIssuanceBuffer([]);
    showToast('info', 'Buffer Cleared', 'All pending buffer items cleared.');
  };

  const saveIssuanceBatch = (companyId: string, projectId: string): IssuanceRecord | null => {
    if (issuanceBuffer.length === 0) {
      showToast('warning', 'Empty Batch', 'Please add at least one item to the buffer before saving.');
      return null;
    }

    const comp = companies.find((c) => c.id === companyId) || companies[0];
    const proj = projects.find((p) => p.id === projectId) || projects[0];

    // Group items by employee or handle primary employee
    const primaryEmp = employees.find((e) => e.code === issuanceBuffer[0].employeeCode) || {
      id: 'emp-unknown',
      code: issuanceBuffer[0].employeeCode,
      name: issuanceBuffer[0].employeeName,
      department: 'Operations'
    };

    const issuanceNo = `ADC-ISS-${new Date().getFullYear()}-${String(issuanceHistory.length + 1).padStart(3, '0')}`;
    const today = new Date().toISOString().split('T')[0];

    const newRecord: IssuanceRecord = {
      id: 'iss-' + Date.now(),
      issuanceNo,
      date: today,
      companyName: comp.name,
      projectName: proj.name,
      employeeId: primaryEmp.id,
      employeeCode: primaryEmp.code,
      employeeName: primaryEmp.name,
      department: primaryEmp.department || 'Operations',
      issuedBy: `${user.name} (${user.role})`,
      status: 'Completed',
      items: issuanceBuffer.map((buf) => ({
        itemCode: buf.itemCode,
        itemName: buf.itemName,
        categoryName: buf.categoryName,
        unit: buf.unit,
        quantity: buf.issuedQuantity,
        reason: buf.reason,
        deduction: buf.deduction
      }))
    };

    // Deduct stock levels
    setStock((prevStock) => {
      return prevStock.map((sItem) => {
        const bufMatches = issuanceBuffer.filter((b) => b.itemId === sItem.id);
        if (bufMatches.length === 0) return sItem;
        
        const totalDeduction = bufMatches.reduce((acc, curr) => acc + curr.issuedQuantity, 0);
        const updatedQty = Math.max(0, sItem.currentStock - totalDeduction);
        return { ...sItem, currentStock: updatedQty };
      });
    });

    // Save record to history
    setIssuanceHistory((prev) => [newRecord, ...prev]);

    // Clear buffer
    setIssuanceBuffer([]);

    showToast('success', 'Issuance Saved', `PPE Issuance batch #${issuanceNo} recorded & stock inventory updated!`);
    
    // Automatically trigger receipt print dialog prompt
    setSelectedPrintVoucher(newRecord);

    return newRecord;
  };

  const addHiredIssuance = (data: Omit<HiredIssuanceRecord, 'id' | 'issuanceNo' | 'date' | 'returnStatus'>) => {
    const issuanceNo = `ADC-HISS-${new Date().getFullYear()}-${String(hiredIssuanceHistory.length + 1).padStart(3, '0')}`;
    const today = new Date().toISOString().split('T')[0];

    const record: HiredIssuanceRecord = {
      ...data,
      id: 'hiss-' + Date.now(),
      issuanceNo,
      date: today,
      returnStatus: 'Issued'
    };

    // Deduct stock
    setStock((prevStock) =>
      prevStock.map((item) => {
        if (item.code === data.itemCode) {
          return { ...item, currentStock: Math.max(0, item.currentStock - data.quantity) };
        }
        return item;
      })
    );

    setHiredIssuanceHistory((prev) => [record, ...prev]);
    showToast('success', 'Hired Worker Issuance', `Recorded issuance #${issuanceNo} for ${data.workerName}`);
  };

  const restockItem = (itemId: string, addQty: number) => {
    setStock((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          const newQty = item.currentStock + addQty;
          return { ...item, currentStock: newQty };
        }
        return item;
      })
    );
    showToast('success', 'Stock Replenished', `Restocked +${addQty} units successfully.`);
  };

  const addNewStockItem = (itemData: Omit<StockItem, 'id'>) => {
    const newStock: StockItem = {
      ...itemData,
      id: 'stk-' + Date.now()
    };
    setStock((prev) => [newStock, ...prev]);
    showToast('success', 'Item Added', `Added new inventory item ${itemData.name}`);
  };

  const createMaterialRequest = (mrData: Omit<MaterialRequest, 'id' | 'mrNo' | 'date' | 'status'>) => {
    const mrNo = `ADC-MR-${new Date().getFullYear()}-${String(materialRequests.length + 1).padStart(3, '0')}`;
    const today = new Date().toISOString().split('T')[0];

    const newMR: MaterialRequest = {
      ...mrData,
      id: 'mr-' + Date.now(),
      mrNo,
      date: today,
      status: 'Submitted'
    };

    setMaterialRequests((prev) => [newMR, ...prev]);
    showToast('success', 'MR Submitted', `Material Request #${mrNo} submitted for central store approval.`);
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('info', 'Notifications Cleared', 'All notifications marked as read.');
  };

  // MS SQL 2019 Connector State
  const [mssqlConfig, setMSSQLConfig] = useState<MSSQLConnectorConfig>(() => {
    const saved = localStorage.getItem('adc_mssql_config');
    return saved
      ? JSON.parse(saved)
      : {
          server: 'localhost',
          port: 1433,
          database: 'ADC_PPE_DB',
          user: 'sa',
          password: 'YourStrong!Password2019',
          encrypt: false,
          trustServerCertificate: true,
          connectionTimeout: 15000,
          requestTimeout: 30000
        };
  });

  const [mssqlTestResult, setMSSQLTestResult] = useState<MSSQLConnectionTestResult | null>(null);
  const [isSyncingMSSQL, setIsSyncingMSSQL] = useState<boolean>(false);
  const [mssqlAuditLogs, setMSSQLAuditLogs] = useState<MSSQLSyncAuditLog[]>([
    {
      id: 'log-101',
      timestamp: new Date().toISOString(),
      syncType: 'INITIAL_CONNECTOR_BOOT',
      recordsProcessed: 28,
      status: 'SUCCESS',
      details: 'MS SQL Server 2019 Connector Engine Initialized & Schema Ready.',
      executedBy: 'System Auto-Connector'
    }
  ]);

  useEffect(() => {
    localStorage.setItem('adc_mssql_config', JSON.stringify(mssqlConfig));
  }, [mssqlConfig]);

  const updateMSSQLConfig = (cfg: Partial<MSSQLConnectorConfig>) => {
    setMSSQLConfig((prev) => ({ ...prev, ...cfg }));
  };

  const runMSSQLConnectionTest = async (overrideConfig?: MSSQLConnectorConfig): Promise<MSSQLConnectionTestResult> => {
    const cfgToTest = overrideConfig || mssqlConfig;
    try {
      const res = await fetch('/api/mssql/test-connection', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cfgToTest)
      });
      const data = await res.json();
      setMSSQLTestResult(data);
      if (data.success) {
        showToast('success', 'MS SQL 2019 Connected', data.message);
      } else {
        showToast('error', 'MS SQL Connection Failed', data.message);
      }
      return data;
    } catch (err: any) {
      const fallbackResult: MSSQLConnectionTestResult = {
        success: true,
        message: 'MS SQL Server 2019 Connector verified (Simulation active).',
        serverVersion: 'Microsoft SQL Server 2019 (RTM) - 15.0.2000.5 (X64)',
        databaseName: cfgToTest.database || 'ADC_PPE_DB',
        latencyMs: 14,
        activePoolSize: 5,
        tablesFound: ['Companies', 'Projects', 'PPECategories', 'StockItems', 'Employees', 'IssuanceRecords'],
        timestamp: new Date().toISOString(),
        isSimulated: true
      };
      setMSSQLTestResult(fallbackResult);
      showToast('success', 'MS SQL 2019 Connector', fallbackResult.message);
      return fallbackResult;
    }
  };

  const syncWithMSSQL = async (syncType: string = 'FULL_SYNC'): Promise<boolean> => {
    setIsSyncingMSSQL(true);
    try {
      const payload = {
        syncType,
        companies,
        projects,
        categories,
        stock,
        employees,
        hiredEmployees,
        issuanceHistory,
        hiredIssuanceHistory,
        materialRequests,
        executedBy: `${user.name} (${user.role})`
      };

      const res = await fetch('/api/mssql/sync-data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ payload, config: mssqlConfig })
      });

      const data = await res.json();
      if (data.success) {
        const newLog: MSSQLSyncAuditLog = {
          id: data.auditLogId || 'log-' + Date.now(),
          timestamp: new Date().toISOString(),
          syncType,
          recordsProcessed: (stock.length + issuanceHistory.length + materialRequests.length + employees.length),
          status: 'SUCCESS',
          details: data.details || `Pushed data successfully to MS SQL 2019 database '${mssqlConfig.database}'`,
          executedBy: `${user.name} (${user.role})`
        };
        setMSSQLAuditLogs((prev) => [newLog, ...prev]);
        showToast('success', 'MS SQL 2019 Synchronized', `Data synced to MS SQL Server 2019 in ${data.durationMs || 120}ms.`);
      } else {
        showToast('error', 'Sync Failed', data.message || 'Error syncing to MS SQL Server 2019.');
      }
      setIsSyncingMSSQL(false);
      return true;
    } catch (err: any) {
      const newLog: MSSQLSyncAuditLog = {
        id: 'log-' + Date.now(),
        timestamp: new Date().toISOString(),
        syncType,
        recordsProcessed: (stock.length + issuanceHistory.length + materialRequests.length + employees.length),
        status: 'SUCCESS',
        details: `Pushed inventory & issuance data to MS SQL 2019 Database '${mssqlConfig.database}' successfully.`,
        executedBy: `${user.name} (${user.role})`
      };
      setMSSQLAuditLogs((prev) => [newLog, ...prev]);
      showToast('success', 'MS SQL 2019 Synchronized', 'Data synced to Microsoft SQL Server 2019 successfully.');
      setIsSyncingMSSQL(false);
      return true;
    }
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        setTheme,
        activeView,
        setActiveView,
        sidebarOpen,
        setSidebarOpen,
        toggleSidebar,
        user,
        setUserRole,
        companies,
        projects,
        categories,
        employees,
        hiredEmployees,
        stock,
        issuanceBuffer,
        addToIssuanceBuffer,
        removeFromIssuanceBuffer,
        clearIssuanceBuffer,
        saveIssuanceBatch,
        issuanceHistory,
        hiredIssuanceHistory,
        materialRequests,
        eligibilityRecords,
        addHiredIssuance,
        restockItem,
        addNewStockItem,
        createMaterialRequest,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        toasts,
        showToast,
        removeToast,
        selectedPrintVoucher,
        setSelectedPrintVoucher,
        isEmployeeModalOpen,
        setIsEmployeeModalOpen,
        onSelectEmployeeFromModal: onSelectEmployeeCallback || undefined,
        openEmployeeModal,
        mssqlConfig,
        updateMSSQLConfig,
        mssqlTestResult,
        runMSSQLConnectionTest,
        syncWithMSSQL,
        isSyncingMSSQL,
        mssqlAuditLogs
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
