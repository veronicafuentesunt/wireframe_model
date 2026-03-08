import React from 'react';

export function Logo({ className = '', size = 40 }: { className?: string; size?: number }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div 
        style={{ width: size, height: size }}
        className="relative flex items-center justify-center shrink-0"
      >
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id="logo-mirror-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0F4C5C" />
              <stop offset="45%" stopColor="#1FA774" />
              <stop offset="50%" stopColor="#7FE3D1" />
              <stop offset="55%" stopColor="#1FA774" />
              <stop offset="100%" stopColor="#0F4C5C" />
            </linearGradient>
          </defs>
          
          {/* Mirrored M structure as per design plans */}
          {/* Left half */}
          <path 
            d="M25 75V25L48 50" 
            stroke="#0A1F33" 
            strokeWidth="6" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
          {/* Right half (mirrored) */}
          <path 
            d="M75 75V25L52 50" 
            stroke="#0A1F33" 
            strokeWidth="6" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
          
          {/* Central Highlight/Mirror Axis */}
          <rect x="48" y="20" width="4" height="60" rx="2" fill="url(#logo-mirror-gradient)" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="text-xl font-bold tracking-[0.1em] text-[#0A1F33] font-sans">MIRA</span>
        <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-[#6B7280] -mt-1">Mirror Intelligence</span>
      </div>
    </div>
  );
}
