import React from 'react';
import { BRAND_CONFIG } from '../config/brand';

export default function Footer() {
  return (
    <footer className="py-8 bg-slate-900 border-t border-slate-800 text-center text-xs text-slate-400">
      <div className="max-w-7xl mx-auto px-4 space-y-2">
        <p className="font-medium text-slate-300">
          Property Post Maker by {BRAND_CONFIG.name}
          <span className="mx-2 text-slate-600">·</span>
          <span>Built with <span className="text-rose-500">♥</span> by {BRAND_CONFIG.builder}</span>
        </p>
        <p className="text-[11px] text-slate-500">
          {BRAND_CONFIG.license} · High-Res Social Media Marketing Engine
        </p>
      </div>
    </footer>
  );
}
