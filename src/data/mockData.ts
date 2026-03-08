export const MOCK_PROPERTIES = [
  { id: 'p1', name: 'Akers Center', units: 12, occupancy: 92, hvacCompliant: false },
  { id: 'p2', name: 'Westside Plaza', units: 8, occupancy: 100, hvacCompliant: true },
  { id: 'p3', name: 'Southview Mall', units: 45, occupancy: 78, hvacCompliant: false },
  { id: 'p4', name: 'Eastgate Strip', units: 6, occupancy: 85, hvacCompliant: true },
];

export const MOCK_ALERTS = [
  { id: 'a1', title: 'HVAC Missing', count: 14, severity: 'danger' },
  { id: 'a3', title: 'Expiring Leases', count: 8, severity: 'info' },
];

export const MOCK_SAVED_VIEWS = [
  "HVAC Missing",
  "Expiring Leases (30d)",
  "Multi-Tenant Properties",
  "Recently Uploaded",
];

export const MOCK_TENANTS = [
  { id: 't1', name: 'Starbucks', propertyId: 'p1', unit: 'A1', leaseStatus: 'Active' },
  { id: 't2', name: 'CVS Pharmacy', propertyId: 'p2', unit: '101', leaseStatus: 'Active' },
  { id: 't3', name: 'PetSmart', propertyId: 'p3', unit: 'Anchor 1', leaseStatus: 'Active' },
];

export const MOCK_DOCS = [
  { 
    id: 'd1', 
    title: 'Lease Agreement - Starbucks', 
    type: 'Lease', 
    property: 'Akers Center',
    relevance: 'Matched "lease" in Akers Center',
    metadata: { tenant: 'Starbucks', unit: 'A1', expiry: '2028-12-31' }
  },
  { 
    id: 'd2', 
    title: 'HVAC Maintenance Report Q4', 
    type: 'HVAC Report', 
    property: 'Westside Plaza',
    relevance: 'Property-level compliance documentation',
    metadata: { date: '2023-11-15', status: 'Pass' }
  }
];

export const MOCK_EXCEPTIONS = [
  { id: 'e1', title: 'Missing HVAC Cert - Akers Unit A-14', detected: '2h ago', severity: 'warning' },
  { id: 'e2', title: 'Expiring Insurance - CVS Westside', detected: '5h ago', severity: 'danger' },
  { id: 'e3', title: 'Draft Lease Incomplete - Southview', detected: '1d ago', severity: 'info' },
];

export const MOCK_RECOMMENDED_SEARCHES = [
  "Portfolio HVAC Compliance",
  "Q4 Lease Renewals",
  "Missing Security Deposits",
  "Annual Fire Safety Reports"
];
