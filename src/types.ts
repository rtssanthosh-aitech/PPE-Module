export type ThemeMode = 'white-red-blue' | 'adc-classic' | 'light-modern' | 'dark-midnight' | 'safety-amber' | 'eco-forest';

export type NavView = 
  | 'dashboard'
  | 'employee-issuance'
  | 'hired-issuance'
  | 'stock-summary'
  | 'eligibility-report'
  | 'user-mr'
  | 'mssql-connector';

export interface Company {
  id: string;
  name: string;
  code: string;
}

export interface Project {
  id: string;
  companyId: string;
  code: string;
  name: string;
  location: string;
}

export interface Employee {
  id: string;
  code: string;
  name: string;
  department: string;
  designation: string;
  companyId: string;
  projectId: string;
  avatar?: string;
  phone?: string;
  email?: string;
}

export interface HiredEmployee {
  id: string;
  code: string;
  name: string;
  contractorName: string;
  gatePassNo: string;
  trade: string;
  projectId: string;
}

export interface PPECategory {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface StockItem {
  id: string;
  categoryId: string;
  code: string;
  name: string;
  unit: string; // e.g., 'Pairs', 'Pcs', 'Sets', 'Boxes'
  currentStock: number;
  minReorderLevel: number;
  unitPrice: number;
  specifications?: string;
  replacementIntervalDays: number; // For eligibility tracking
}

export interface BufferIssuanceItem {
  id: string;
  employeeId: string;
  employeeCode: string;
  employeeName: string;
  categoryId: string;
  categoryName: string;
  itemId: string;
  itemCode: string;
  itemName: string;
  unit: string;
  stockAvailable: number;
  issuedQuantity: number;
  reason: string;
  deduction: boolean;
}

export interface IssuanceRecord {
  id: string;
  issuanceNo: string;
  date: string;
  companyName: string;
  projectName: string;
  employeeId: string;
  employeeCode: string;
  employeeName: string;
  department: string;
  items: {
    itemCode: string;
    itemName: string;
    categoryName: string;
    unit: string;
    quantity: number;
    reason: string;
    deduction: boolean;
  }[];
  issuedBy: string;
  status: 'Completed' | 'Pending Approval' | 'Cancelled';
}

export interface HiredIssuanceRecord {
  id: string;
  issuanceNo: string;
  date: string;
  contractorName: string;
  gatePassNo: string;
  workerName: string;
  workerCode: string;
  projectName: string;
  itemCode: string;
  itemName: string;
  unit: string;
  quantity: number;
  isReturnable: boolean;
  returnStatus: 'Issued' | 'Returned' | 'Overdue';
  issuedBy: string;
}

export interface MaterialRequest {
  id: string;
  mrNo: string;
  date: string;
  requestedBy: string;
  projectName: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status: 'Draft' | 'Submitted' | 'Approved' | 'Fulfilled' | 'Rejected';
  items: {
    itemCode: string;
    itemName: string;
    quantity: number;
    unit: string;
    remarks: string;
  }[];
}

export interface EligibilityRecord {
  employeeId: string;
  employeeCode: string;
  employeeName: string;
  designation: string;
  projectName: string;
  itemId: string;
  itemName: string;
  categoryName: string;
  lastIssuedDate: string | null;
  nextEligibleDate: string;
  status: 'Eligible Now' | 'Due Soon' | 'Not Eligible';
  dueDays: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'alert' | 'info' | 'success';
  read: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  role: string;
  employeeCode: string;
  department: string;
  avatar: string;
}

export interface MSSQLConnectorConfig {
  server: string;
  port: number;
  database: string;
  user: string;
  password?: string;
  encrypt: boolean;
  trustServerCertificate: boolean;
  connectionTimeout?: number;
  requestTimeout?: number;
}

export interface MSSQLConnectionTestResult {
  success: boolean;
  message: string;
  serverVersion?: string;
  databaseName?: string;
  latencyMs?: number;
  activePoolSize?: number;
  tablesFound?: string[];
  timestamp: string;
  isSimulated?: boolean;
}

export interface MSSQLSyncAuditLog {
  id: string;
  timestamp: string;
  syncType: string;
  recordsProcessed: number;
  status: 'SUCCESS' | 'FAILED' | 'WARNING';
  details: string;
  executedBy: string;
}

