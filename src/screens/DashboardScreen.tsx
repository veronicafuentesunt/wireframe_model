import React from 'react';
import { Plus } from 'lucide-react';
import { useMonitorStrip } from '../context/MonitorStripContext';

export function DashboardScreen() {
  const { setIsMonitorStripOpen, isMonitorStripOpen } = useMonitorStrip();

  return (
    <div className="absolute inset-0 p-[5%] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
      {!isMonitorStripOpen ? (
        <div className="grid grid-cols-3 gap-x-[3.5%] gap-y-[6%] w-[96%]">
          {/* Widgets Row 1 */}
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="border-[1.5px] border-black aspect-[1.31] w-full bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"></div>
          ))}
          
          {/* Add Customer Monitor Button */}
          <div className="flex flex-col items-center justify-center aspect-[1.31] w-full">
            <button 
              onClick={() => setIsMonitorStripOpen(true)}
              className="w-[18%] aspect-square rounded-[50%] border-[1.5px] border-black flex items-center justify-center mb-[4%] hover:bg-neutral-100 active:scale-95 transition-all bg-white cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            >
              <Plus strokeWidth={1.5} className="w-[60%] h-[60%] text-black" />
            </button>
            <span className="text-[clamp(11px,1.4vw,17px)] whitespace-nowrap font-bold uppercase tracking-widest">Add Customer Monitor</span>
          </div>
        </div>
      ) : (
        <div className="flex flex-col h-full animate-in slide-in-from-right-8 fade-in duration-300">
          <h1 className="text-[clamp(15px,1.8vw,22px)] mb-[4%] pl-[2%] font-bold uppercase tracking-tighter">Tracking Configuration</h1>
          
          {/* Filter Row */}
          <div className="flex gap-[3%] mb-[6%]">
            {['Property', 'Lease', 'HVAC', 'Date'].map((label) => (
              <div key={label} className="border-[1.5px] border-black w-[18%] aspect-[2.6] flex items-center justify-center bg-white shrink-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <span className="text-[clamp(13px,1.5vw,18px)] font-bold">{label}</span>
              </div>
            ))}
          </div>
          
          {/* Search Bar */}
          <div className="w-full mb-auto">
            <div className="border-[1.5px] border-black w-[65%] aspect-[8.8] flex items-center px-[3%] bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <span className="text-[clamp(13px,1.5vw,18px)] text-neutral-400 italic">Search query for monitor...</span>
            </div>
          </div>

          {/* Save Monitor Button */}
          <div className="flex justify-end mt-[10%]">
            <button 
              onClick={() => setIsMonitorStripOpen(false)}
              className="border-[1.5px] border-black w-[20%] aspect-[2.6] flex items-center justify-center bg-white hover:bg-neutral-100 active:scale-95 transition-all cursor-pointer shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
            >
              <span className="text-[clamp(13px,1.5vw,18px)] font-bold uppercase">Save Monitor</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
