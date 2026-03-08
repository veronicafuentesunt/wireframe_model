import React from 'react';
import { useCommandCenter } from '../context/CommandCenterContext';
import { useUploadStrip } from '../context/UploadStripContext';

export function SearchScreen() {
  const { searchResults, openDocument, searchQuery, performSearch } = useCommandCenter();
  const { setIsUploadStripOpen } = useUploadStrip();

  return (
    <div className="absolute inset-0 p-[5%] flex flex-col overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
      {/* Search Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="border-[1.5px] border-black flex-1 h-14 bg-white flex items-center px-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <span className="text-[clamp(14px,1.6vw,20px)] font-bold">{searchQuery || 'Enter search query...'}</span>
        </div>
        <button 
          onClick={() => setIsUploadStripOpen(true)}
          className="h-14 px-8 border-[1.5px] border-black bg-white font-bold uppercase tracking-widest hover:bg-neutral-100 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
        >
          Upload
        </button>
      </div>

      {/* Cards list */}
      <div className="flex flex-col gap-6 w-[98%] pb-10">
        {searchResults.map((result) => (
          <button 
            key={result.id}
            onClick={() => openDocument(result)}
            className="w-full min-h-[140px] border-[1.5px] border-black bg-white flex flex-col items-start p-6 hover:bg-neutral-50 transition-colors cursor-pointer shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[3px] active:translate-y-[3px]"
          >
            <div className="flex justify-between w-full mb-3">
              <span className="text-[clamp(14px,1.6vw,20px)] font-bold uppercase tracking-tight">{result.title}</span>
              <span className="text-[12px] font-bold text-neutral-500 uppercase border border-neutral-300 px-2 rounded">Conf: {result.confidence}%</span>
            </div>
            <span className="text-[clamp(12px,1.3vw,16px)] mb-4 text-left">{result.snippet}</span>
            <div className="w-[100%] h-px bg-black/10 mt-auto mb-3" />
            <div className="flex gap-4">
              <span className="text-[11px] font-bold uppercase tracking-widest bg-neutral-100 px-2 py-0.5 border border-black/20">Property: {result.metadata.property || 'N/A'}</span>
              <span className="text-[11px] font-bold uppercase tracking-widest bg-neutral-100 px-2 py-0.5 border border-black/20">Type: {result.metadata.type || 'N/A'}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
