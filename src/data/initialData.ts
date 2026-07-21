import { 
  Company, 
  Project, 
  Employee, 
  HiredEmployee, 
  PPECategory, 
  StockItem, 
  IssuanceRecord, 
  HiredIssuanceRecord, 
  MaterialRequest, 
  EligibilityRecord,
  NotificationItem,
  UserProfile
} from '../types';

export const INITIAL_USER: UserProfile = {
  id: 'usr-1',
  name: 'Santhosh Kumar',
  role: 'IT Officer',
  employeeCode: 'ADC-IT-042',
  department: 'Information Technology',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
};

export const COMPANIES: Company[] = [
  { id: 'cmp-1', code: 'ADC-ENG', name: 'ADC Energy Systems L.L.C.' },
  { id: 'cmp-2', code: 'ADC-POWER', name: 'ADC Power & Substation Division' },
  { id: 'cmp-3', code: 'ADC-MEP', name: 'ADC MEP Contracting Services' },
  { id: 'cmp-4', code: 'ADC-COOL', name: 'District Cooling Infrastructure Ltd' },
];

export const PROJECTS: Project[] = [
  { id: 'prj-1', companyId: 'cmp-1', code: 'PRJ-2026-088', name: 'PRJ-2026-088 District Cooling Plant Phase 3', location: 'Dubai South Industrial Zone' },
  { id: 'prj-2', companyId: 'cmp-1', code: 'PRJ-2026-102', name: 'PRJ-2026-102 Solar Substation B - 132kV', location: 'Mohammed bin Rashid Solar Park' },
  { id: 'prj-3', companyId: 'cmp-2', code: 'PRJ-2026-115', name: 'PRJ-2026-115 Metro Line Extension Power Grid', location: 'Route 2020 Corridor' },
  { id: 'prj-4', companyId: 'cmp-3', code: 'PRJ-2026-140', name: 'PRJ-2026-140 Commercial Tower HVAC Refit', location: 'Business Bay, Dubai' },
  { id: 'prj-5', companyId: 'cmp-4', code: 'PRJ-2026-155', name: 'PRJ-2026-155 Chilled Water Network Expansion', location: 'Jebel Ali Freezone' },
];

export const CATEGORIES: PPECategory[] = [
  { id: 'cat-1', name: 'Head Protection', icon: 'HardHat', description: 'Industrial safety helmets, hard hats, and bump caps' },
  { id: 'cat-2', name: 'High-Visibility Vests', icon: 'Vest', description: 'Class 2 & Class 3 reflective high-vis safety vests' },
  { id: 'cat-3', name: 'Footwear & Boots', icon: 'Footprints', description: 'Steel-toe, anti-puncture, and chemical resistant safety shoes' },
  { id: 'cat-4', name: 'Hand Protection', icon: 'Hand', description: 'Cut-resistant, heat-resistant, nitril, and leather work gloves' },
  { id: 'cat-5', name: 'Eye & Face Protection', icon: 'Glasses', description: 'Safety goggles, tinted anti-scratch glasses, and face shields' },
  { id: 'cat-6', name: 'Hearing Protection', icon: 'Ear', description: 'Noise reduction earplugs and heavy-duty earmuffs' },
  { id: 'cat-7', name: 'Fall Protection', icon: 'ShieldAlert', description: 'Full body harnesses, shock-absorbing lanyards, and lifelines' },
  { id: 'cat-8', name: 'Respiratory Protection', icon: 'Wind', description: 'N95 dust masks, half-mask respirators, and filter cartridges' },
];

export const INITIAL_STOCK: StockItem[] = [
  {
    id: 'stk-101',
    categoryId: 'cat-1',
    code: 'PPE-HD-01',
    name: '3M Vented Safety Helmet - White',
    unit: 'Pcs',
    currentStock: 145,
    minReorderLevel: 30,
    unitPrice: 45.00,
    specifications: 'EN 397 Certified, 4-point ratchet suspension, White for Engineers/Supervisors',
    replacementIntervalDays: 730 // 2 years
  },
  {
    id: 'stk-102',
    categoryId: 'cat-1',
    code: 'PPE-HD-02',
    name: 'MSA Safety Helmet - Yellow',
    unit: 'Pcs',
    currentStock: 18, // Low stock!
    minReorderLevel: 40,
    unitPrice: 38.00,
    specifications: 'EN 397 Certified, Yellow for Construction Workers',
    replacementIntervalDays: 730
  },
  {
    id: 'stk-103',
    categoryId: 'cat-1',
    code: 'PPE-HD-03',
    name: 'MSA Safety Helmet - Blue',
    unit: 'Pcs',
    currentStock: 62,
    minReorderLevel: 25,
    unitPrice: 38.00,
    specifications: 'EN 397 Certified, Blue for Electricians / MEP Technicians',
    replacementIntervalDays: 730
  },
  {
    id: 'stk-201',
    categoryId: 'cat-2',
    code: 'PPE-VST-01',
    name: 'Portwest Executive High-Vis Vest - Yellow (L)',
    unit: 'Pcs',
    currentStock: 210,
    minReorderLevel: 50,
    unitPrice: 28.50,
    specifications: 'ISO 20471 Class 2, Zipper front with ID pocket & multi-tool pockets',
    replacementIntervalDays: 180
  },
  {
    id: 'stk-202',
    categoryId: 'cat-2',
    code: 'PPE-VST-02',
    name: 'Portwest High-Vis Vest - Orange (XL)',
    unit: 'Pcs',
    currentStock: 85,
    minReorderLevel: 40,
    unitPrice: 24.00,
    specifications: 'ISO 20471 Class 2, Orange for Substation / Trackside workers',
    replacementIntervalDays: 180
  },
  {
    id: 'stk-301',
    categoryId: 'cat-3',
    code: 'PPE-FT-41',
    name: 'Red Wing Steel Toe Safety Boots - Size 41',
    unit: 'Pairs',
    currentStock: 42,
    minReorderLevel: 15,
    unitPrice: 220.00,
    specifications: 'S3 SRC Rated, Genuine Leather, Oil & Acid Resistant, Anti-Static',
    replacementIntervalDays: 365
  },
  {
    id: 'stk-302',
    categoryId: 'cat-3',
    code: 'PPE-FT-42',
    name: 'Red Wing Steel Toe Safety Boots - Size 42',
    unit: 'Pairs',
    currentStock: 8, // Low stock!
    minReorderLevel: 20,
    unitPrice: 220.00,
    specifications: 'S3 SRC Rated, Steel Shank & Toe Cap',
    replacementIntervalDays: 365
  },
  {
    id: 'stk-303',
    categoryId: 'cat-3',
    code: 'PPE-FT-43',
    name: 'Red Wing Steel Toe Safety Boots - Size 43',
    unit: 'Pairs',
    currentStock: 35,
    minReorderLevel: 20,
    unitPrice: 220.00,
    specifications: 'S3 SRC Rated, Steel Shank & Toe Cap',
    replacementIntervalDays: 365
  },
  {
    id: 'stk-401',
    categoryId: 'cat-4',
    code: 'PPE-GLV-01',
    name: 'Ansell Cut-Resistant Gloves (Level D)',
    unit: 'Pairs',
    currentStock: 320,
    minReorderLevel: 100,
    unitPrice: 18.00,
    specifications: 'EN 388 4X43D rating, PU palm coating for superior mechanical grip',
    replacementIntervalDays: 30
  },
  {
    id: 'stk-402',
    categoryId: 'cat-4',
    code: 'PPE-GLV-02',
    name: 'Heavy Duty Leather Rigging Gloves',
    unit: 'Pairs',
    currentStock: 5, // Out/Very low!
    minReorderLevel: 50,
    unitPrice: 22.00,
    specifications: 'Cow split leather, reinforced palm and knuckle protection',
    replacementIntervalDays: 45
  },
  {
    id: 'stk-501',
    categoryId: 'cat-5',
    code: 'PPE-EY-01',
    name: 'UVEX Supravision Anti-Scratch Safety Glasses - Clear',
    unit: 'Pcs',
    currentStock: 190,
    minReorderLevel: 40,
    unitPrice: 16.50,
    specifications: 'EN 166 1F Rated, UV400, Anti-fog lens coating',
    replacementIntervalDays: 180
  },
  {
    id: 'stk-502',
    categoryId: 'cat-5',
    code: 'PPE-EY-02',
    name: '3M Anti-Glare Safety Goggles - Tinted',
    unit: 'Pcs',
    currentStock: 78,
    minReorderLevel: 25,
    unitPrice: 24.00,
    specifications: 'Ideal for outdoor welding assistance and high glare solar sites',
    replacementIntervalDays: 180
  },
  {
    id: 'stk-601',
    categoryId: 'cat-6',
    code: 'PPE-EA-01',
    name: '3M Peltor Optime I Helmet Earmuffs',
    unit: 'Pcs',
    currentStock: 44,
    minReorderLevel: 15,
    unitPrice: 65.00,
    specifications: 'SNR 26dB, Hard hat attachment slots',
    replacementIntervalDays: 365
  },
  {
    id: 'stk-701',
    categoryId: 'cat-7',
    code: 'PPE-HAR-01',
    name: 'Kratos Full Body Safety Harness + Twin Lanyard',
    unit: 'Sets',
    currentStock: 28,
    minReorderLevel: 10,
    unitPrice: 340.00,
    specifications: 'EN 361 & EN 355 Certified, Scaffold hooks with energy absorber',
    replacementIntervalDays: 365
  }
];

export const EMPLOYEES: Employee[] = [
  {
    id: 'emp-101',
    code: 'ADC-1042',
    name: 'Santhosh Kumar',
    department: 'IT & Automation',
    designation: 'IT Officer / Systems Lead',
    companyId: 'cmp-1',
    projectId: 'prj-1',
    phone: '+971 50 123 4567',
    email: 'santhosh.k@adcenergy.com'
  },
  {
    id: 'emp-102',
    code: 'ADC-2088',
    name: 'Ahmed Al-Mansoor',
    department: 'HSE & Safety',
    designation: 'Senior HSE Manager',
    companyId: 'cmp-1',
    projectId: 'prj-1',
    phone: '+971 50 234 5678',
    email: 'ahmed.m@adcenergy.com'
  },
  {
    id: 'emp-103',
    code: 'ADC-3105',
    name: 'Rajesh Sharma',
    department: 'Electrical Engineering',
    designation: 'Substation Site Engineer',
    companyId: 'cmp-2',
    projectId: 'prj-2',
    phone: '+971 50 345 6789',
    email: 'rajesh.s@adcenergy.com'
  },
  {
    id: 'emp-104',
    code: 'ADC-4120',
    name: 'David Chen',
    department: 'Mechanical Commissioning',
    designation: 'Chiller Plant Supervisor',
    companyId: 'cmp-1',
    projectId: 'prj-1',
    phone: '+971 50 456 7890',
    email: 'david.c@adcenergy.com'
  },
  {
    id: 'emp-105',
    code: 'ADC-5155',
    name: 'Mohammed Tariq',
    department: 'Civil Operations',
    designation: 'Piping Foreman',
    companyId: 'cmp-4',
    projectId: 'prj-5',
    phone: '+971 50 567 8901',
    email: 'm.tariq@adcenergy.com'
  },
  {
    id: 'emp-106',
    code: 'ADC-6012',
    name: 'Vikram Singh',
    department: 'MEP Services',
    designation: 'HVAC Technician',
    companyId: 'cmp-3',
    projectId: 'prj-4',
    phone: '+971 50 678 9012',
    email: 'vikram.s@adcenergy.com'
  }
];

export const HIRED_EMPLOYEES: HiredEmployee[] = [
  {
    id: 'hemp-1',
    code: 'EXT-901',
    name: 'Farhan Ali',
    contractorName: 'Al Hamra Manpower Services',
    gatePassNo: 'GP-2026-9901',
    trade: 'Structural Welder',
    projectId: 'prj-1'
  },
  {
    id: 'hemp-2',
    code: 'EXT-902',
    name: 'Kamal Hossain',
    contractorName: 'Gulf Electrical Subcontractors',
    gatePassNo: 'GP-2026-9908',
    trade: 'Cable Jointer',
    projectId: 'prj-2'
  },
  {
    id: 'hemp-3',
    code: 'EXT-903',
    name: 'Gurpreet Singh',
    contractorName: 'Apex Piping Specialists',
    gatePassNo: 'GP-2026-9915',
    trade: 'Pipe Fitter',
    projectId: 'prj-5'
  }
];

export const INITIAL_ISSUANCES: IssuanceRecord[] = [
  {
    id: 'iss-2026-001',
    issuanceNo: 'ADC-ISS-2026-001',
    date: '2026-07-18',
    companyName: 'ADC Energy Systems L.L.C.',
    projectName: 'PRJ-2026-088 District Cooling Plant Phase 3',
    employeeId: 'emp-101',
    employeeCode: 'ADC-1042',
    employeeName: 'Santhosh Kumar',
    department: 'IT & Automation',
    issuedBy: 'Santhosh Kumar (IT Officer)',
    status: 'Completed',
    items: [
      {
        itemCode: 'PPE-HD-01',
        itemName: '3M Vented Safety Helmet - White',
        categoryName: 'Head Protection',
        unit: 'Pcs',
        quantity: 1,
        reason: 'New Joiner',
        deduction: false
      },
      {
        itemCode: 'PPE-VST-01',
        itemName: 'Portwest Executive High-Vis Vest - Yellow (L)',
        categoryName: 'High-Visibility Vests',
        unit: 'Pcs',
        quantity: 1,
        reason: 'New Joiner',
        deduction: false
      },
      {
        itemCode: 'PPE-FT-42',
        itemName: 'Red Wing Steel Toe Safety Boots - Size 42',
        categoryName: 'Footwear & Boots',
        unit: 'Pairs',
        quantity: 1,
        reason: 'New Joiner',
        deduction: false
      }
    ]
  },
  {
    id: 'iss-2026-002',
    issuanceNo: 'ADC-ISS-2026-002',
    date: '2026-07-20',
    companyName: 'ADC Power & Substation Division',
    projectName: 'PRJ-2026-102 Solar Substation B - 132kV',
    employeeId: 'emp-103',
    employeeCode: 'ADC-3105',
    employeeName: 'Rajesh Sharma',
    department: 'Electrical Engineering',
    issuedBy: 'Ahmed Al-Mansoor (Senior HSE Manager)',
    status: 'Completed',
    items: [
      {
        itemCode: 'PPE-GLV-01',
        itemName: 'Ansell Cut-Resistant Gloves (Level D)',
        categoryName: 'Hand Protection',
        unit: 'Pairs',
        quantity: 2,
        reason: 'Replacement (Damaged)',
        deduction: false
      },
      {
        itemCode: 'PPE-EY-01',
        itemName: 'UVEX Supravision Anti-Scratch Safety Glasses - Clear',
        categoryName: 'Eye & Face Protection',
        unit: 'Pcs',
        quantity: 1,
        reason: 'Replacement (Damaged)',
        deduction: false
      }
    ]
  }
];

export const INITIAL_HIRED_ISSUANCES: HiredIssuanceRecord[] = [
  {
    id: 'hiss-101',
    issuanceNo: 'ADC-HISS-2026-012',
    date: '2026-07-19',
    contractorName: 'Al Hamra Manpower Services',
    gatePassNo: 'GP-2026-9901',
    workerName: 'Farhan Ali',
    workerCode: 'EXT-901',
    projectName: 'PRJ-2026-088 District Cooling Plant Phase 3',
    itemCode: 'PPE-HAR-01',
    itemName: 'Kratos Full Body Safety Harness + Twin Lanyard',
    unit: 'Sets',
    quantity: 1,
    isReturnable: true,
    returnStatus: 'Issued',
    issuedBy: 'Ahmed Al-Mansoor'
  },
  {
    id: 'hiss-102',
    issuanceNo: 'ADC-HISS-2026-013',
    date: '2026-07-20',
    contractorName: 'Apex Piping Specialists',
    gatePassNo: 'GP-2026-9915',
    workerName: 'Gurpreet Singh',
    workerCode: 'EXT-903',
    projectName: 'PRJ-2026-155 Chilled Water Network Expansion',
    itemCode: 'PPE-EY-02',
    itemName: '3M Anti-Glare Safety Goggles - Tinted',
    unit: 'Pcs',
    quantity: 1,
    isReturnable: false,
    returnStatus: 'Issued',
    issuedBy: 'Ahmed Al-Mansoor'
  }
];

export const INITIAL_MATERIAL_REQUESTS: MaterialRequest[] = [
  {
    id: 'mr-2026-001',
    mrNo: 'ADC-MR-2026-042',
    date: '2026-07-15',
    requestedBy: 'Santhosh Kumar',
    projectName: 'PRJ-2026-088 District Cooling Plant Phase 3',
    priority: 'High',
    status: 'Approved',
    items: [
      { itemCode: 'PPE-HD-02', itemName: 'MSA Safety Helmet - Yellow', quantity: 50, unit: 'Pcs', remarks: 'For upcoming civil site crew deployment' },
      { itemCode: 'PPE-FT-42', itemName: 'Red Wing Steel Toe Safety Boots - Size 42', quantity: 30, unit: 'Pairs', remarks: 'Depleted store balance' }
    ]
  },
  {
    id: 'mr-2026-002',
    mrNo: 'ADC-MR-2026-048',
    date: '2026-07-21',
    requestedBy: 'Ahmed Al-Mansoor',
    projectName: 'PRJ-2026-102 Solar Substation B - 132kV',
    priority: 'Urgent',
    status: 'Submitted',
    items: [
      { itemCode: 'PPE-GLV-02', itemName: 'Heavy Duty Leather Rigging Gloves', quantity: 100, unit: 'Pairs', remarks: 'Critical stock alert - only 5 pairs remaining' }
    ]
  }
];

export const INITIAL_ELIGIBILITY: EligibilityRecord[] = [
  {
    employeeId: 'emp-101',
    employeeCode: 'ADC-1042',
    employeeName: 'Santhosh Kumar',
    designation: 'IT Officer / Systems Lead',
    projectName: 'PRJ-2026-088 District Cooling Plant Phase 3',
    itemId: 'stk-302',
    itemName: 'Safety Boots (Steel Toe)',
    categoryName: 'Footwear & Boots',
    lastIssuedDate: '2025-06-15',
    nextEligibleDate: '2026-06-15',
    status: 'Eligible Now',
    dueDays: -36
  },
  {
    employeeId: 'emp-103',
    employeeCode: 'ADC-3105',
    employeeName: 'Rajesh Sharma',
    designation: 'Substation Site Engineer',
    projectName: 'PRJ-2026-102 Solar Substation B - 132kV',
    itemId: 'stk-201',
    itemName: 'High-Vis Vest (Yellow)',
    categoryName: 'High-Visibility Vests',
    lastIssuedDate: '2026-01-10',
    nextEligibleDate: '2026-07-10',
    status: 'Eligible Now',
    dueDays: -11
  },
  {
    employeeId: 'emp-104',
    employeeCode: 'ADC-4120',
    employeeName: 'David Chen',
    designation: 'Chiller Plant Supervisor',
    projectName: 'PRJ-2026-088 District Cooling Plant Phase 3',
    itemId: 'stk-501',
    itemName: 'UVEX Safety Glasses (Clear)',
    categoryName: 'Eye & Face Protection',
    lastIssuedDate: '2026-02-01',
    nextEligibleDate: '2026-08-01',
    status: 'Due Soon',
    dueDays: 11
  },
  {
    employeeId: 'emp-105',
    employeeCode: 'ADC-5155',
    employeeName: 'Mohammed Tariq',
    designation: 'Piping Foreman',
    projectName: 'PRJ-2026-155 Chilled Water Network Expansion',
    itemId: 'stk-102',
    itemName: 'MSA Safety Helmet - Yellow',
    categoryName: 'Head Protection',
    lastIssuedDate: '2026-05-10',
    nextEligibleDate: '2028-05-10',
    status: 'Not Eligible',
    dueDays: 658
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Low Stock Alert: Yellow Safety Helmets',
    message: 'MSA Yellow Helmets down to 18 units (Threshold: 40). Consider placing Material Request.',
    timestamp: '10 minutes ago',
    type: 'alert',
    read: false
  },
  {
    id: 'notif-2',
    title: 'Material Request Approved',
    message: 'MR-2026-042 for District Cooling Plant Phase 3 has been approved by Central Store.',
    timestamp: '2 hours ago',
    type: 'success',
    read: false
  },
  {
    id: 'notif-3',
    title: 'Safety Boots Replacement Due',
    message: '4 site engineers are currently eligible for annual safety footwear issuance.',
    timestamp: '1 day ago',
    type: 'info',
    read: true
  }
];
