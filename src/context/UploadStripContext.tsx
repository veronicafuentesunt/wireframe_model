import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useCommandCenter } from './CommandCenterContext';

export type UploadStep = 'select' | 'configure' | 'processing';

interface UploadStripContextType {
  isUploadStripOpen: boolean;
  setIsUploadStripOpen: (open: boolean) => void;
  uploadStep: UploadStep;
  setUploadStep: (step: UploadStep) => void;
  files: File[];
  setFiles: (files: File[]) => void;
  propertyContext: string;
  setPropertyContext: (prop: string) => void;
  documentType: string;
  setDocumentType: (type: string) => void;
  resetUploadStrip: () => void;
}

const UploadStripContext = createContext<UploadStripContextType | undefined>(undefined);

export function UploadStripProvider({ children }: { children: ReactNode }) {
  const { viewMode } = useCommandCenter();
  const [isUploadStripOpen, setIsUploadStripOpen] = useState(false);
  const [uploadStep, setUploadStep] = useState<UploadStep>('select');
  const [files, setFiles] = useState<File[]>([]);
  const [propertyContext, setPropertyContext] = useState('Auto-Detect');
  const [documentType, setDocumentType] = useState('Auto-Detect');

  const resetUploadStrip = () => {
    setIsUploadStripOpen(false);
    setUploadStep('select');
    setFiles([]);
    setPropertyContext('Auto-Detect');
    setDocumentType('Auto-Detect');
  };

  // Close when switching to search mode if it's open
  useEffect(() => {
    if (viewMode === 'search') {
      setIsUploadStripOpen(false);
    }
  }, [viewMode]);

  return (
    <UploadStripContext.Provider value={{
      isUploadStripOpen,
      setIsUploadStripOpen,
      uploadStep,
      setUploadStep,
      files,
      setFiles,
      propertyContext,
      setPropertyContext,
      documentType,
      setDocumentType,
      resetUploadStrip,
    }}>
      {children}
    </UploadStripContext.Provider>
  );
}

export function useUploadStrip() {
  const context = useContext(UploadStripContext);
  if (context === undefined) {
    throw new Error('useUploadStrip must be used within an UploadStripProvider');
  }
  return context;
}
