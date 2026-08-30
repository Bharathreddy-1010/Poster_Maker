import React from 'react';
import { User, Building2 } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-[#0B1120] border-b border-slate-800/80 backdrop-blur-md transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left Side: Real Estate Logo & Brand Name */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 p-0.5 shadow-md shadow-amber-900/30 flex items-center justify-center">
            <div className="w-full h-full bg-[#0B1120] rounded-[10px] flex items-center justify-center">
              <svg 
                className="w-5 h-5 text-amber-400" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M3 21h18M3 10l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <path d="M9 21V9h6v12" />
                <path d="M12 3v4" />
              </svg>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold tracking-wider text-sm sm:text-base text-white font-display">
              {BRAND_CONFIG.name.split(' ')[0]} {BRAND_CONFIG.name.split(' ')[1] || ''}
            </span>
            <span className="text-[10px] font-semibold tracking-[0.25em] text-amber-400/90 uppercase -mt-0.5">
              {BRAND_CONFIG.subName || 'REALTY'}
            </span>
          </div>
        </div>

        {/* Right Side: Built by Bharath Pill */}
        <div className="flex items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-slate-700/80 shadow-sm text-xs font-medium text-slate-200 hover:border-amber-500/40 transition-colors">
            <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center text-[#0B1120]">
              <User className="w-3 h-3 stroke-[2.5]" />
            </div>
            <span>
              Built by <strong className="text-white font-semibold">{BRAND_CONFIG.builder}</strong>
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
