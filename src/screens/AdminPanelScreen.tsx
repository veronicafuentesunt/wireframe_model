import React from 'react';
import { Activity, Database, ArrowDown, ThumbsUp, ThumbsDown, ShieldAlert, Power } from 'lucide-react';

export function AdminPanelScreen() {
  return (
    <div className="absolute inset-0 p-[5%] overflow-y-auto animate-in fade-in duration-300">
      <div className="max-w-6xl mx-auto space-y-8 pb-10">
        
        {/* Header */}
        <div className="border-[1.5px] border-black p-8 bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex justify-between items-center">
          <div className="flex gap-6 items-center">
            <div className="w-16 h-16 border-[1.5px] border-black flex items-center justify-center bg-neutral-50">
              <Activity size={32} />
            </div>
            <div>
              <h1 className="text-2xl font-bold uppercase tracking-tighter">System Health</h1>
              <p className="text-neutral-500 uppercase text-[11px] font-bold tracking-widest mt-1">Infrastructure Monitoring</p>
            </div>
          </div>
          <button className="px-6 py-3 border-[1.5px] border-black bg-white hover:bg-neutral-50 font-bold uppercase tracking-widest flex items-center gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]">
            <Power size={18} />
            Status: Operational
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-6">
          {[
            { label: 'Model Efficiency', value: '$0.042', icon: Activity },
            { label: 'Satisfaction', value: '98.6%', icon: ThumbsUp },
            { label: 'Vector Engine', value: '1.2M', icon: Database },
            { label: 'Global Latency', value: '45ms', icon: Activity }
          ].map((stat, i) => (
            <div key={i} className="border-[1.5px] border-black p-6 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center">
              <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-4">{stat.label}</span>
              <span className="text-2xl font-bold mb-2">{stat.value}</span>
              <stat.icon size={16} className="text-neutral-300" />
            </div>
          ))}
        </div>

        {/* Main Content Sections */}
        <div className="grid grid-cols-3 gap-8">
          <div className="col-span-2 border-[1.5px] border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
            <div className="p-4 border-b-[1.5px] border-black bg-neutral-50 font-bold uppercase tracking-widest text-[12px]">System Audit Log</div>
            <div className="p-0">
              <table className="w-full text-[11px] border-collapse">
                <thead>
                  <tr className="bg-neutral-100 border-b-[1.5px] border-black">
                    <th className="p-3 text-left border-r border-black/10">Timestamp</th>
                    <th className="p-3 text-left border-r border-black/10">Action</th>
                    <th className="p-3 text-left border-r border-black/10">User</th>
                    <th className="p-3 text-left">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <tr key={i} className="border-b border-black/5 hover:bg-neutral-50">
                      <td className="p-3 font-mono border-r border-black/10">2023-10-27 10:30:00</td>
                      <td className="p-3 font-bold border-r border-black/10 uppercase">Data Ingestion</td>
                      <td className="p-3 border-r border-black/10">admin</td>
                      <td className="p-3 font-bold text-green-600 uppercase">Success</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <div className="border-[1.5px] border-black p-6 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex items-center gap-3 mb-4 border-b border-black/10 pb-2">
                <ShieldAlert size={18} />
                <span className="text-[11px] font-bold uppercase tracking-widest">Security Protocol</span>
              </div>
              <p className="text-[12px] text-neutral-600 mb-6">WAF protection is active and scanning all incoming API requests.</p>
              <div className="h-2 w-full bg-neutral-100 border border-black/10 rounded-full overflow-hidden">
                <div className="h-full bg-black w-full"></div>
              </div>
            </div>

            <div className="border-[1.5px] border-black p-6 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-1">
              <span className="text-[11px] font-bold uppercase tracking-widest mb-4 block border-b border-black/10 pb-2">Quick Stats</span>
              <div className="space-y-4">
                {[
                  { label: 'Total Users', value: '1,284' },
                  { label: 'Docs Processed', value: '42.5k' },
                  { label: 'Failed Queries', value: '0.04%' }
                ].map((s, i) => (
                  <div key={i} className="flex justify-between items-end border-b border-black/5 pb-2">
                    <span className="text-[10px] font-bold uppercase text-neutral-500">{s.label}</span>
                    <span className="text-lg font-bold">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
