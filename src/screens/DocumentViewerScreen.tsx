import React from 'react';
import { useCommandCenter } from '../context/CommandCenterContext';
import { ChevronLeft, Info, FileSearch } from 'lucide-react';

export function DocumentViewerScreen({ doc }: { doc: any }) {
  const { setViewMode, toggleDocumentMode } = useCommandCenter();

  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden animate-in slide-in-from-right-8 fade-in duration-300 bg-white">
      {/* Internal Nav Header */}
      <div className="h-14 border-b-[1.5px] border-black flex items-center justify-between px-8 bg-neutral-50 shrink-0">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setViewMode('search')}
            className="flex items-center gap-2 px-3 py-1.5 border-[1.5px] border-black font-bold rounded hover:bg-white transition-all text-[11px] uppercase tracking-widest shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[1px] active:translate-y-[1px]"
          >
            <ChevronLeft size={14} />
            Back to Search
          </button>

          <div className="flex items-center border-[1.5px] border-black rounded p-0.5 bg-white shadow-inner">
            <button 
              onClick={() => { if(doc.mode !== 'summary') toggleDocumentMode(doc.id); }}
              className={`flex items-center gap-2 px-4 py-1.5 text-[11px] font-bold uppercase rounded transition-all ${doc.mode === 'summary' ? 'bg-black text-white' : 'text-black hover:bg-neutral-100'}`}
            >
              <Info size={12} />
              Summary
            </button>
            <button 
              onClick={() => { if(doc.mode !== 'viewer') toggleDocumentMode(doc.id); }}
              className={`flex items-center gap-2 px-4 py-1.5 text-[11px] font-bold uppercase rounded transition-all ${doc.mode === 'viewer' ? 'bg-black text-white' : 'text-black hover:bg-neutral-100'}`}
            >
              <FileSearch size={12} />
              PDF Viewer
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-black border-[1.5px] border-black px-2 py-0.5 rounded uppercase tracking-widest bg-white">Conf: {doc.result.confidence}%</span>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-[4%] flex gap-[4%] overflow-y-auto">
        {doc.mode === 'summary' ? (
          <>
            {/* Left Side: Summary Panel */}
            <div className="flex-[3] border-[1.5px] border-black bg-white p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <h2 className="text-xl font-bold uppercase mb-6 tracking-tight border-b-[1.5px] border-black pb-2">Analysis Summary</h2>
              <div className="space-y-6">
                {doc.result.categories?.map((cat: any) => (
                  <div key={cat.id} className="space-y-2">
                    <h3 className="text-[14px] font-bold uppercase tracking-wider">{cat.name}</h3>
                    <p className="text-[13px] leading-relaxed text-neutral-600 border-l-[3px] border-black pl-4 py-1">{cat.summary}</p>
                  </div>
                ))}
                {!doc.result.categories && (
                  <div className="p-10 text-center border-[1.5px] border-black border-dashed">
                    <span className="text-neutral-400 italic">No detailed analysis available.</span>
                  </div>
                )}
              </div>
            </div>

            {/* Right Side: Metadata Panel */}
            <div className="flex-[2] flex flex-col gap-6 h-full">
              <div className="border-[1.5px] border-black w-full p-6 flex flex-col bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <h3 className="text-[12px] font-bold uppercase tracking-widest mb-4 border-b border-black/10 pb-2 text-neutral-500">Document Metadata</h3>
                <div className="grid grid-cols-2 gap-4">
                  {Object.entries(doc.result.metadata).map(([key, value]: [string, any]) => (
                    <div key={key} className="border-[1.5px] border-black p-3 bg-neutral-50 flex flex-col">
                      <span className="text-[9px] font-bold uppercase opacity-60 mb-1">{key}</span>
                      <span className="text-[12px] font-bold truncate">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-[1.5px] border-black p-6 bg-white flex flex-col flex-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <h3 className="text-[12px] font-bold uppercase tracking-widest mb-4 border-b border-black/10 pb-2 text-neutral-500">Related Sources</h3>
                <div className="space-y-3">
                  {doc.result.sources?.map((source: any, idx: number) => (
                    <div key={idx} className="p-3 border-[1px] border-black bg-neutral-50 flex justify-between items-center text-[12px] hover:bg-neutral-100 cursor-pointer transition-colors">
                      <span className="font-bold truncate max-w-[150px]">{source.title}</span>
                      <span className="text-[10px] font-mono text-neutral-500 uppercase">{source.metadata.date || 'No Date'}</span>
                    </div>
                  ))}
                  {!doc.result.sources && (
                    <div className="text-center py-8 text-neutral-400 italic">None.</div>
                  )}
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="w-full h-full border-[1.5px] border-black bg-neutral-100 flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="text-center">
              <FileSearch size={48} className="mx-auto mb-4 text-neutral-400" />
              <span className="text-lg font-bold uppercase tracking-widest text-neutral-500">PDF Document View</span>
              <p className="text-neutral-400 mt-2 italic">Rendering simulated document viewer...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
