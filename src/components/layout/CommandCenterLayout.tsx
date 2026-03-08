import React, { useState } from 'react';
import { useCommandCenter } from '../../context/CommandCenterContext';
import { useMonitorStrip } from '../../context/MonitorStripContext';
import { 
  Plus, Search, LayoutGrid, Settings, FileText, X, ChevronLeft, 
  Info, FileSearch, User, LogOut, GripVertical, History, Pin,
  Activity, Database, ArrowDown, ThumbsUp, ThumbsDown, ShieldAlert
} from 'lucide-react';

// Screens
import { DashboardScreen } from '../../screens/DashboardScreen';
import { SearchScreen } from '../../screens/SearchScreen';
import { AdminPanelScreen } from '../../screens/AdminPanelScreen';
import { DocumentViewerScreen } from '../../screens/DocumentViewerScreen';
import { HITLReviewScreen } from '../../screens/HITLReviewScreen';
import { Logo } from './Logo';

export function CommandCenterLayout() {
  const { 
    viewMode, 
    setViewMode, 
    setActiveView, 
    openDocuments, 
    activeDocumentId, 
    setActiveDocumentId,
    closeDocument,
    toggleDocumentMode,
    performSearch,
    recentSearches,
    pinnedSearchQueries,
    togglePinSearch
  } = useCommandCenter();

  const [isAdminTabOpen, setIsAdminTabOpen] = useState(false);
  const [isHITLTabOpen, setIsHITLTabOpen] = useState(false);

  const isDashboardActive = viewMode === 'dashboard';
  const isSearchActive = viewMode === 'search';
  const isDocumentActive = viewMode === 'document';
  const isAdminActive = viewMode === 'admin';
  const isHITLActive = viewMode === 'hitl';

  const activeDoc = openDocuments.find(d => d.id === activeDocumentId);

  const handleTabSwitch = (mode: any) => {
    setViewMode(mode);
  };

  const closeAdminTab = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsAdminTabOpen(false);
    if (isAdminActive) setViewMode('dashboard');
  };

  const closeHITLTab = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsHITLTabOpen(false);
    if (isHITLActive) setViewMode('dashboard');
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] flex justify-center items-center py-8 px-6 font-['Roboto_Slab',serif] text-black">
      <div className="w-full max-w-[1400px] flex gap-8 h-[88vh] min-h-[700px]">
        
        {/* Left Navigation Sidebar */}
        {(isDashboardActive || isSearchActive || isHITLActive) && (
          <div className="w-[22%] max-w-[300px] min-w-[240px] border-[1.5px] border-black bg-white flex flex-col h-full shrink-0 pt-8 pb-10 overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="px-8 mb-10">
              <Logo />
            </div>
            
            <div className="flex-1 flex flex-col px-8 gap-6 overflow-y-auto no-scrollbar">
              
              {/* Header: Searches Tools */}
              <div className="flex flex-col items-center gap-3 mb-2">
                <div className="w-[90%] h-2 border-[1.5px] border-black" />
                <span className="text-[clamp(14px,1.4vw,18px)] mt-1 mb-1 whitespace-nowrap font-bold uppercase tracking-widest">Searches Tools</span>
                <div className="w-[90%] h-2 border-[1.5px] border-black" />
              </div>

              {/* Recommended Searches */}
              <div className="border-[1.5px] border-black p-5 flex flex-col gap-3">
                <span className="text-[clamp(12px,1.2vw,15px)] mb-2 font-bold uppercase tracking-tight">Recommended Searches</span>
                {["HVAC Compliance", "Lease Renewals", "Property Health"].map((search) => (
                  <div key={search} className="border-[1px] border-black h-8 w-[90%] mx-auto flex items-center px-4 hover:bg-neutral-50 cursor-pointer transition-colors" onClick={() => performSearch(search)}>
                    <span className="text-[clamp(11px,1.1vw,14px)]">{search}</span>
                  </div>
                ))}
              </div>

              {/* HITL Queue Button */}
              <div 
                onClick={() => { setIsHITLTabOpen(true); setViewMode('hitl'); }}
                className="border-[1.5px] border-black p-5 flex items-center gap-3 bg-neutral-50 hover:bg-white cursor-pointer transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[1px] active:translate-y-[1px]"
              >
                <div className="p-1 border-[1.5px] border-black bg-white">
                  <User size={16} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[clamp(12px,1.2vw,15px)] font-bold uppercase tracking-tight leading-none">HITL Review</span>
                  <span className="text-[9px] font-bold text-neutral-500 uppercase mt-1">3 Items Pending</span>
                </div>
              </div>

              {/* Recent Exceptions */}
              <div className="border-[1.5px] border-black p-5 flex flex-col gap-3">
                <span className="text-[clamp(12px,1.2vw,15px)] mb-2 font-bold uppercase tracking-tight">Recent Exceptions</span>
                {[1, 2].map((i) => (
                  <div key={i} className="border-[1px] border-black h-5 w-[90%] mx-auto bg-white hover:bg-neutral-50 cursor-pointer transition-colors"></div>
                ))}
              </div>

              {/* Search History */}
              <div className="border-[1.5px] border-black p-5 flex flex-col gap-3">
                <span className="text-[clamp(12px,1.2vw,15px)] mb-2 font-bold uppercase tracking-tight">Search History</span>
                {recentSearches.slice(0, 3).map((query, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-[clamp(11px,1.1vw,14px)] truncate cursor-pointer hover:underline" onClick={() => performSearch(query)}>
                    <History size={12} />
                    <span>{query}</span>
                  </div>
                ))}
              </div>

            </div>

            {/* Bottom Fixed Area */}
            <div className="px-8 mt-6 flex flex-col gap-4">
              {/* System Admin */}
              <div 
                onClick={() => { setIsAdminTabOpen(true); setViewMode('admin'); }}
                className="border-[1.5px] border-black py-4 flex items-center justify-center cursor-pointer hover:bg-neutral-50 transition-colors bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
              >
                <span className="text-[clamp(12px,1.2vw,15px)] font-bold uppercase tracking-widest">System Admin</span>
              </div>

              {/* User & Title */}
              <div className="flex items-center gap-4 justify-between px-2 mt-2">
                <div className="flex flex-col">
                  <span className="text-[clamp(13px,1.3vw,16px)] font-bold">John Doe</span>
                  <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest leading-none">Analyst</span>
                </div>
                <div className="border-[1.5px] border-black px-4 py-2 w-[55%] flex items-center justify-center bg-white">
                  <span className="text-[clamp(11px,1.1vw,14px)]">Property Intel</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 h-full">
          {/* Tabs */}
          <div className="flex pl-[1.5%] relative z-10 shrink-0">
            <button
              onClick={() => handleTabSwitch('dashboard')}
              className={`min-w-[120px] px-6 py-3 flex items-center justify-center border-[1.5px] border-black border-b-0 relative transition-colors ${
                isDashboardActive ? 'bg-white font-bold' : 'bg-[#cccccc] hover:bg-[#b3b3b3]'
              }`}
            >
              <LayoutGrid size={14} className="mr-2" />
              Dashboard
              {isDashboardActive && <div className="absolute -bottom-[1.5px] left-0 right-0 h-[3px] bg-white" />}
            </button>
            <button
              onClick={() => handleTabSwitch('search')}
              className={`min-w-[120px] px-6 py-3 flex items-center justify-center border-[1.5px] border-black border-b-0 -ml-[1.5px] relative transition-colors ${
                isSearchActive ? 'bg-white font-bold' : 'bg-[#cccccc] hover:bg-[#b3b3b3]'
              }`}
            >
              <Search size={14} className="mr-2" />
              Search
              {isSearchActive && <div className="absolute -bottom-[1.5px] left-0 right-0 h-[3px] bg-white" />}
            </button>

            {isHITLTabOpen && (
              <div className="relative group flex items-end">
                <button
                  onClick={() => handleTabSwitch('hitl')}
                  className={`min-w-[120px] px-6 py-3 flex items-center justify-center border-[1.5px] border-black border-b-0 -ml-[1.5px] relative transition-colors ${
                    isHITLActive ? 'bg-white font-bold' : 'bg-[#cccccc] hover:bg-[#b3b3b3]'
                  }`}
                >
                  <User size={14} className="mr-2" />
                  Review
                  {isHITLActive && <div className="absolute -bottom-[1.5px] left-0 right-0 h-[3px] bg-white" />}
                </button>
                <button 
                  onClick={closeHITLTab}
                  className="absolute right-1 top-1 text-black p-0.5"
                >
                  <X size={10} />
                </button>
              </div>
            )}

            {isAdminTabOpen && (
              <div className="relative group flex items-end">
                <button
                  onClick={() => handleTabSwitch('admin')}
                  className={`min-w-[120px] px-6 py-3 flex items-center justify-center border-[1.5px] border-black border-b-0 -ml-[1.5px] relative transition-colors ${
                    isAdminActive ? 'bg-white font-bold' : 'bg-[#cccccc] hover:bg-[#b3b3b3]'
                  }`}
                >
                  <Settings size={14} className="mr-2" />
                  Admin
                  {isAdminActive && <div className="absolute -bottom-[1.5px] left-0 right-0 h-[3px] bg-white" />}
                </button>
                <button 
                  onClick={closeAdminTab}
                  className="absolute right-1 top-1 text-black p-0.5"
                >
                  <X size={10} />
                </button>
              </div>
            )}

            {openDocuments.map(doc => (
              <div key={doc.id} className="relative group flex items-end">
                <button
                  onClick={() => { setViewMode('document'); setActiveDocumentId(doc.id); }}
                  className={`min-w-[150px] px-6 py-3 flex items-center justify-center border-[1.5px] border-black border-b-0 -ml-[1.5px] relative transition-colors truncate ${
                    isDocumentActive && activeDocumentId === doc.id ? 'bg-white font-bold' : 'bg-[#cccccc] hover:bg-[#b3b3b3]'
                  }`}
                >
                  <FileText size={14} className="mr-2 shrink-0" />
                  <span className="truncate max-w-[100px]">{doc.title}</span>
                  {isDocumentActive && activeDocumentId === doc.id && <div className="absolute -bottom-[1.5px] left-0 right-0 h-[3px] bg-white" />}
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); closeDocument(doc.id); }}
                  className="absolute right-1 top-1 text-black p-0.5"
                >
                  <X size={10} />
                </button>
              </div>
            ))}
          </div>

          {/* Tab Content Box */}
          <div className="flex-1 border-[1.5px] border-black bg-white w-full relative overflow-hidden z-0 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            {isDashboardActive && <DashboardScreen />}
            {isSearchActive && <SearchScreen />}
            {isAdminActive && <AdminPanelScreen />}
            {isHITLActive && <HITLReviewScreen />}
            {isDocumentActive && activeDoc && <DocumentViewerScreen doc={activeDoc} />}
          </div>
        </div>
      </div>
    </div>
  );
}
