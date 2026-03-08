import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useCommandCenter } from './CommandCenterContext';

export type MonitorMode = 'common' | 'custom';
export type Frequency = 'On Demand' | 'Daily' | 'Weekly';

interface MonitorStripContextType {
  isMonitorStripOpen: boolean;
  setIsMonitorStripOpen: (open: boolean) => void;
  monitorMode: MonitorMode;
  setMonitorMode: (mode: MonitorMode) => void;
  selectedCommonSearch: string | null;
  setSelectedCommonSearch: (search: string | null) => void;
  customQuery: string;
  setCustomQuery: (query: string) => void;
  filters: {
    property: string;
    dateRange: string;
    startDate: string;
    endDate: string;
    documentType: string;
  };
  setFilters: (filters: any) => void;
  frequency: Frequency;
  setFrequency: (freq: Frequency) => void;
  resetMonitorStrip: () => void;
}

const MonitorStripContext = createContext<MonitorStripContextType | undefined>(undefined);

export function MonitorStripProvider({ children }: { children: ReactNode }) {
  const { viewMode } = useCommandCenter();
  const [isMonitorStripOpen, setIsMonitorStripOpen] = useState(false);
  const [monitorMode, setMonitorMode] = useState<MonitorMode>('common');
  const [selectedCommonSearch, setSelectedCommonSearch] = useState<string | null>(null);
  const [customQuery, setCustomQuery] = useState('');
  const [frequency, setFrequency] = useState<Frequency>('On Demand');
  const [filters, setFilters] = useState({
    property: 'All Properties',
    dateRange: 'Last 12 Months',
    startDate: '2023-01-01',
    endDate: '2023-12-31',
    documentType: 'All Documents',
  });

  const resetMonitorStrip = () => {
    setIsMonitorStripOpen(false);
    setMonitorMode('common');
    setSelectedCommonSearch(null);
    setCustomQuery('');
    setFrequency('On Demand');
    setFilters({
      property: 'All Properties',
      dateRange: 'Last 12 Months',
      startDate: '2023-01-01',
      endDate: '2023-12-31',
      documentType: 'All Documents',
    });
  };

  // Automatically close when switching to search mode
  useEffect(() => {
    if (viewMode === 'search') {
      setIsMonitorStripOpen(false);
    }
  }, [viewMode]);

  return (
    <MonitorStripContext.Provider value={{
      isMonitorStripOpen,
      setIsMonitorStripOpen,
      monitorMode,
      setMonitorMode,
      selectedCommonSearch,
      setSelectedCommonSearch,
      customQuery,
      setCustomQuery,
      filters,
      setFilters,
      frequency,
      setFrequency,
      resetMonitorStrip,
    }}>
      {children}
    </MonitorStripContext.Provider>
  );
}

export function useMonitorStrip() {
  const context = useContext(MonitorStripContext);
  if (context === undefined) {
    throw new Error('useMonitorStrip must be used within a MonitorStripProvider');
  }
  return context;
}
