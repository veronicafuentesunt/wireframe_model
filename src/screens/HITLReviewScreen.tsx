import React, { useState } from 'react';
import { useCommandCenter } from '../context/CommandCenterContext';
import { Zap, User, FileText, Check, SkipForward, AlertCircle, Search, ExternalLink, Edit2, Info } from 'lucide-react';

export function HITLReviewScreen() {
  const { setViewMode } = useCommandCenter();
  const [selectedId, setSelectedId] = useState('1');

  const items = [
    { id: '1', field: 'Base Rent', doc: 'Lease_A.pdf', issue: 'Decimal placement?', confidence: '65%' },
    { id: '2', field: 'Renewal Notice', doc: 'Amend_1.pdf', issue: 'Conflict detected', confidence: '95%' },
    { id: '3', field: 'Tenant Name', doc: 'Lease_A.pdf', issue: 'Missing "Inc."', confidence: '88%' }
  ];

  return (
    <div className="absolute inset-0 flex flex-col bg-white overflow-hidden animate-in fade-in duration-300">
      {/* Header */}
      <div className="h-14 border-b-[1.5px] border-black flex items-center justify-between px-8 bg-neutral-50 shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-1 border-[1.5px] border-black bg-white">
            <User size={18} />
          </div>
          <h1 className="text-sm font-bold uppercase tracking-widest text-black">Human-in-the-Loop Review</h1>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold border-[1.5px] border-black px-2 py-0.5 rounded uppercase tracking-widest bg-white">Queue: {items.length} Items</span>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left: Queue */}
        <div className="w-72 border-r-[1.5px] border-black flex flex-col bg-neutral-50">
          <div className="p-4 border-b-[1.5px] border-black bg-white">
            <span className="text-[10px] font-bold uppercase tracking-tighter text-neutral-400">Review Queue</span>
          </div>
          <div className="flex-1 overflow-y-auto">
            {items.map(item => (
              <div 
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className={`p-5 border-b-[1.5px] border-black cursor-pointer transition-all ${selectedId === item.id ? 'bg-white shadow-[inset_4px_0_0_0_rgba(0,0,0,1)]' : 'hover:bg-neutral-100 opacity-60'}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-[13px] uppercase">{item.field}</span>
                  <span className="text-[9px] border-[1px] border-black px-1 font-mono">{item.confidence}</span>
                </div>
                <div className="text-[11px] text-neutral-500 mb-3 truncate">{item.issue}</div>
                <div className="flex items-center gap-2 text-[10px] font-bold">
                  <FileText size={10} />
                  <span className="truncate">{item.doc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Center: Review Area */}
        <div className="flex-1 border-r-[1.5px] border-black flex flex-col p-10 bg-white overflow-y-auto">
          <div className="max-w-2xl w-full mx-auto space-y-10">
            <div className="border-[1.5px] border-black p-6 bg-neutral-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-4">
              <AlertCircle size={24} className="text-black" />
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest block text-neutral-500">Flagged Issue</span>
                <span className="text-sm font-bold uppercase italic">Potential decimal placement error detected by model.</span>
              </div>
            </div>

            <div className="space-y-8">
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">System Extracted Value</span>
                <div className="border-[1.5px] border-black p-6 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-mono text-xl font-bold">$1,250.00</div>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Corrected Value</span>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400">
                    <Edit2 size={18} />
                  </div>
                  <input 
                    type="text" 
                    placeholder="Enter correct value..."
                    className="w-full border-[1.5px] border-black p-5 pl-12 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-bold text-xl outline-none focus:bg-neutral-50"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center pt-10">
              <button className="px-6 py-3 border-[1.5px] border-black bg-white hover:bg-neutral-50 font-bold uppercase tracking-widest flex items-center gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]">
                <SkipForward size={16} /> Skip
              </button>
              <button className="px-10 py-3 border-[1.5px] border-black bg-black text-white hover:bg-neutral-800 font-bold uppercase tracking-widest flex items-center gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]">
                <Check size={16} /> Verify & Save
              </button>
            </div>
          </div>
        </div>

        {/* Right: Context */}
        <div className="w-96 flex flex-col bg-neutral-50">
          <div className="p-6 border-b-[1.5px] border-black bg-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Search size={14} />
              <span className="text-[10px] font-bold uppercase tracking-widest">Source Context</span>
            </div>
            <button className="text-[10px] font-bold uppercase border-b border-black">Full Viewer</button>
          </div>
          <div className="p-8 space-y-8">
            <div className="border-[1.5px] border-black p-6 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <span className="text-[9px] font-bold uppercase text-neutral-400 block mb-4 border-b border-black/10 pb-2">Snippet Reference</span>
              <p className="text-xs italic leading-relaxed">"The total base rent due is $12,500.00 payable within 30 days of the commencement date..."</p>
            </div>
            
            <div className="border-[1.5px] border-black p-6 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-4">
              <span className="text-[9px] font-bold uppercase text-neutral-400 block border-b border-black/10 pb-2">Extraction Metadata</span>
              {[
                { l: 'Field Type', v: 'Currency' },
                { l: 'Page No.', v: '3' },
                { l: 'Confidence', v: '65.2%' }
              ].map(m => (
                <div key={m.l} className="flex justify-between text-[11px]">
                  <span className="text-neutral-500 font-bold">{m.l}</span>
                  <span className="font-bold">{m.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
