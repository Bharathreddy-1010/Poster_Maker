import React from 'react';
import { Sparkles, RotateCcw, ShieldCheck } from 'lucide-react';

export default function ActionButtons({ onGenerate, onReset, isGenerating }) {
  return (
    <div className="space-y-4 pt-2">
      {/* Primary Button: Purple -> Pink Gradient with Sparkle Icon */}
      <button
        type="button"
        onClick={onGenerate}
        disabled={isGenerating}
        className="w-full relative group overflow-hidden rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 p-[1px] shadow-lg shadow-purple-500/20 hover:shadow-purple-500/35 transition-all duration-200 active:scale-[0.99] disabled:opacity-75 disabled:pointer-events-none"
      >
        <div className="w-full h-full bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 text-white font-semibold tracking-wide text-base transition-opacity">
          {isGenerating ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Generating Post...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 text-amber-200 group-hover:rotate-12 transition-transform duration-300" />
              <span>Generate Post</span>
            </>
          )}
        </div>
      </button>

      {/* Secondary Outlined Button: Reset with Refresh Icon */}
      <button
        type="button"
        onClick={onReset}
        className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium text-sm transition-colors duration-150 active:bg-slate-100 shadow-sm"
      >
        <RotateCcw className="w-4 h-4 text-slate-400 group-hover:rotate-45 transition-transform" />
        <span>Reset</span>
      </button>

      {/* Automatic Branding Notice Box */}
      <div className="rounded-xl bg-purple-50/70 border border-purple-100 p-3.5 flex items-start gap-3 text-purple-900">
        <div className="p-1 rounded-lg bg-purple-100 text-purple-600 shrink-0 mt-0.5">
          <ShieldCheck className="w-4 h-4" />
        </div>
        <div className="text-xs leading-relaxed">
          <span className="font-semibold text-purple-950">Brand Auto-Applied: </span>
          <span className="text-purple-800">Your brand, logo & contact will be added automatically.</span>
        </div>
      </div>
    </div>
  );
}
