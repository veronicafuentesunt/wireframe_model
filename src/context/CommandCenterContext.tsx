import { createContext, useContext, useState, ReactNode } from 'react';

export type ViewType = 'portfolio' | 'property' | 'search';
export type ViewMode = 'dashboard' | 'search' | 'document' | 'admin' | 'hitl';

interface Property {
  id: string;
  name: string;
  units: number;
  occupancy: number;
  hvacCompliant: boolean;
}

export interface AnalysisLocation {
  id: string;
  page: number;
  section: string;
  preview: string;
}

export interface AnalysisCategory {
  id: string;
  name: string;
  summary: string;
  locations: AnalysisLocation[];
}

export interface SearchResult {
  id: string;
  title: string;
  snippet: string;
  clause: string;
  page: number;
  confidence: number;
  metadata: Record<string, any>;
  sources?: SearchResult[]; 
  categories?: AnalysisCategory[];
}

interface OpenDocument {
  id: string;
  title: string;
  result: SearchResult;
  mode: 'summary' | 'viewer';
  activeSourceIndex: number;
}

interface CommandCenterContextType {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  selectedProperty: Property | null;
  setSelectedProperty: (prop: Property | null) => void;
  selectedResult: SearchResult | null;
  setSelectedResult: (result: SearchResult | null) => void;
  pinnedPropertyIds: string[];
  togglePinProperty: (id: string) => void;
  recentSearches: string[];
  pinnedSearchQueries: string[];
  togglePinSearch: (query: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  performSearch: (query: string) => void;
  searchResults: SearchResult[];
  setSearchResults: (results: SearchResult[]) => void;
  selectedDocTypes: string[];
  setSelectedDocTypes: (types: string[] | ((prev: string[]) => string[])) => void;
  maintenanceResp: string | null;
  setMaintenanceResp: (resp: string | null) => void;
  docStatus: string | null;
  setDocStatus: (status: string | null) => void;
  openDocuments: OpenDocument[];
  openDocument: (result: SearchResult, mode?: 'summary' | 'viewer') => void;
  closeDocument: (id: string) => void;
  activeDocumentId: string | null;
  setActiveDocumentId: (id: string | null) => void;
  toggleDocumentMode: (id: string) => void;
  setSourceIndex: (docId: string, index: number) => void;
  contextIndicator: string;
}

const DEFAULT_CATEGORIES: AnalysisCategory[] = [
  { 
    id: 'c1', 
    name: 'Roof & Structural Repairs', 
    summary: 'Provisions regarding the building envelope including roof, foundations, and exterior walls.',
    locations: [{ id: 'l1', page: 9, section: 'Section 9.1', preview: 'Landlord shall keep and maintain in good repair...' }]
  },
  { 
    id: 'c2', 
    name: 'HVAC Responsibility', 
    summary: 'Provisions for maintenance and repairs of HVAC units serving the premises.',
    locations: [{ id: 'l4', page: 14, section: 'Section 8.2', preview: 'Tenant shall be responsible for maintenance...' }]
  }
];

const AMENDMENT_CATEGORIES: AnalysisCategory[] = [
  { 
    id: 'ac1', 
    name: 'Term Extension', 
    summary: 'Amendment extending the original lease term by an additional period.',
    locations: [{ id: 'al1', page: 1, section: 'Paragraph 1', preview: 'The Term of the Lease is hereby extended...' }]
  }
];

const MAINTENANCE_CATEGORIES: AnalysisCategory[] = [
  { 
    id: 'mc1', 
    name: 'Work Performed', 
    summary: 'Summary of maintenance tasks completed during the service visit.',
    locations: [{ id: 'ml1', page: 1, section: 'Work Performed', preview: 'Preventative maintenance per contract. Checked filters, belts, and operation.' }]
  }
];

const MOCK_RESULTS: SearchResult[] = [
  {
    id: 'res-ollies',
    title: "Lease Agreement - Ollie's (Akers Shopping Center)",
    snippet: "Ollie's Bargain Outlet lease details at Akers Shopping Center.",
    clause: 'Full Lease Package',
    page: 1,
    confidence: 99,
    metadata: { 
      tenant: "Ollie's", 
      unit: '1495 E. Franklin Blvd', 
      property: 'Akers Shopping Center',
      type: 'Lease'
    },
    categories: DEFAULT_CATEGORIES,
    sources: [
      {
        id: 'ollie-lease-2010',
        title: "Ollie's Original Lease (2010)",
        snippet: 'Base lease agreement for Ollie\'s Bargain Outlet.',
        clause: 'Executed Lease',
        page: 1,
        confidence: 100,
        metadata: { type: 'Lease', date: '2010-06-15' },
        categories: DEFAULT_CATEGORIES
      },
      {
        id: 'ollie-amend-2010',
        title: "Ollie's Amendment (2010)",
        snippet: 'Initial amendment to the 2010 lease.',
        clause: 'First Amendment',
        page: 1,
        confidence: 100,
        metadata: { type: 'Amendment', date: '2010-08-20' },
        categories: AMENDMENT_CATEGORIES
      },
      {
        id: 'ollie-amend-2015',
        title: "Ollie's Amendment 1 (2015)",
        snippet: 'Second amendment extending the lease term.',
        clause: 'Amendment 1',
        page: 1,
        confidence: 100,
        metadata: { type: 'Amendment', date: '2015-03-10' },
        categories: AMENDMENT_CATEGORIES
      }
    ]
  },
  {
    id: 'res-hvac-ollies',
    title: "HVAC Maintenance History - Ollie's",
    snippet: "Maintenance records and invoices for HVAC units at Ollie's suite.",
    clause: 'Service History',
    page: 1,
    confidence: 100,
    metadata: { 
      tenant: "Ollie's", 
      property: 'Akers Shopping Center',
      type: 'Maintenance Record'
    },
    categories: MAINTENANCE_CATEGORIES,
    sources: [
      {
        id: 'nextech-pm-2024',
        title: 'Nextech PM Work Ticket (Oct 2024)',
        snippet: 'FALL PM: Performed preventative maintenance per contract. Checked 7 units.',
        clause: 'Work Order 3389443',
        page: 1,
        confidence: 100,
        metadata: { 
          type: 'Work Ticket', 
          date: '2024-10-01', 
          vendor: 'Nextech',
          workOrder: '3389443',
          poNumber: '290057953',
          technician: 'MATWEI',
          unitsChecked: '7 Units (AC 1-7)'
        },
        categories: MAINTENANCE_CATEGORIES
      },
      {
        id: 'hvac-invoice-1221',
        title: 'Ductwork Replacement Invoice (Dec 2021)',
        snippet: 'Replaced ductwork for 10 ton RTU serving front area.',
        clause: 'Invoice 41407',
        page: 1,
        confidence: 100,
        metadata: { type: 'Invoice', date: '2021-12-16', vendor: 'The Maintenance Team' },
        categories: MAINTENANCE_CATEGORIES
      },
      {
        id: 'hvac-invoice-1021',
        title: 'HVAC Inspection Invoice (Oct 2021)',
        snippet: 'Service performed: Checked thermostat for unit #3. Found disconnect shut-off.',
        clause: 'Invoice 40361',
        page: 1,
        confidence: 100,
        metadata: { type: 'Invoice', date: '2021-10-28', vendor: 'The Maintenance Team' },
        categories: MAINTENANCE_CATEGORIES
      }
    ]
  },
  {
    id: 'res-woodcrest',
    title: 'Woodcrest Short Term LEASE',
    snippet: 'Short term lease agreement for Woodcrest property.',
    clause: 'Executed Agreement',
    page: 1,
    confidence: 95,
    metadata: { 
      property: 'Woodcrest',
      type: 'Lease'
    },
    categories: DEFAULT_CATEGORIES
  }
];

const CommandCenterContext = createContext<CommandCenterContextType | undefined>(undefined);

export function CommandCenterProvider({ children }: { children: ReactNode }) {
  const [viewMode, setViewMode] = useState<ViewMode>('dashboard');
  const [activeView, setActiveView] = useState<ViewType>('portfolio');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [selectedResult, setSelectedResult] = useState<SearchResult | null>(null);
  const [pinnedPropertyIds, setPinnedPropertyIds] = useState<string[]>(['p1', 'p3']);
  const [pinnedSearchQueries, setPinnedSearchQueries] = useState<string[]>(['Missing HVAC Documentation']);
  const [recentSearches, setRecentSearches] = useState<string[]>(['Missing HVAC Documentation', 'Leases Expiring 2024', "Ollie's Akers Lease"]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>(MOCK_RESULTS);
  const [selectedDocTypes, setSelectedDocTypes] = useState<string[]>([]);
  const [maintenanceResp, setMaintenanceResp] = useState<string | null>(null);
  const [docStatus, setDocStatus] = useState<string | null>(null);
  const [openDocuments, setOpenDocuments] = useState<OpenDocument[]>([]);
  const [activeDocumentId, setActiveDocumentId] = useState<string | null>(null);

  const togglePinProperty = (id: string) => {
    setPinnedPropertyIds(prev => prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]);
  };

  const togglePinSearch = (query: string) => {
    setPinnedSearchQueries(prev => prev.includes(query) ? prev.filter(q => q !== query) : [...prev, query]);
  };

  const performSearch = (query: string) => {
    setSearchQuery(query);
    if (!recentSearches.includes(query)) setRecentSearches([query, ...recentSearches]);
    setViewMode('search');
  };

  const openDocument = (result: SearchResult, mode: 'summary' | 'viewer' = 'summary') => {
    // Sort sources if they exist: Lease first, then by date ascending
    const sortedResult = { ...result };
    if (sortedResult.sources) {
      sortedResult.sources = [...sortedResult.sources].sort((a, b) => {
        const typeA = (a.metadata.type || '').toLowerCase();
        const typeB = (b.metadata.type || '').toLowerCase();
        const isLeaseA = typeA.includes('lease');
        const isLeaseB = typeB.includes('lease');

        if (isLeaseA && !isLeaseB) return -1;
        if (!isLeaseA && isLeaseB) return 1;

        const dateA = a.metadata.date || '';
        const dateB = b.metadata.date || '';
        return dateA.localeCompare(dateB);
      });
    }

    setOpenDocuments(prev => {
      const existing = prev.find(d => d.id === result.id);
      if (existing) return prev.map(d => d.id === result.id ? { ...d, mode, result: sortedResult } : d);
      return [...prev, { id: result.id, title: result.title, result: sortedResult, mode, activeSourceIndex: 0 }];
    });
    setActiveDocumentId(result.id);
    setViewMode('document');
    setSelectedResult(null);
  };

  const closeDocument = (id: string) => {
    setOpenDocuments(prev => prev.filter(d => d.id !== id));
    if (activeDocumentId === id) setActiveDocumentId(null);
  };

  const setSourceIndex = (docId: string, index: number) => {
    setOpenDocuments(prev => prev.map(d => d.id === docId ? { ...d, activeSourceIndex: index } : d));
  };

  const toggleDocumentMode = (id: string) => {
    setOpenDocuments(prev => prev.map(doc => doc.id === id ? { ...doc, mode: doc.mode === 'summary' ? 'viewer' : 'summary' } : doc));
  };

  const contextIndicator = selectedProperty ? `Property: ${selectedProperty.name}` : 'Portfolio Intelligence';

  return (
    <CommandCenterContext.Provider value={{
      viewMode, setViewMode, activeView, setActiveView,
      selectedProperty, setSelectedProperty, selectedResult, setSelectedResult,
      pinnedPropertyIds, togglePinProperty, recentSearches, pinnedSearchQueries, togglePinSearch,
      searchQuery, setSearchQuery, performSearch, searchResults, setSearchResults,
      selectedDocTypes, setSelectedDocTypes, maintenanceResp, setMaintenanceResp, docStatus, setDocStatus,
      openDocuments, openDocument, closeDocument, activeDocumentId, setActiveDocumentId,
      toggleDocumentMode, setSourceIndex, contextIndicator
    }}>
      {children}
    </CommandCenterContext.Provider>
  );
}

export function useCommandCenter() {
  const context = useContext(CommandCenterContext);
  if (context === undefined) throw new Error('useCommandCenter must be used within a CommandCenterProvider');
  return context;
}
