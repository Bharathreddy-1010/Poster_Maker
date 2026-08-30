import React, { useState } from 'react';
import { Eye, Download, Copy, Share2, Palette, Check } from 'lucide-react';
import PropertyCard from './PropertyCard';
import { CREATIVE_TEMPLATES } from '../config/brand';

export default function PreviewPanel({
  propertyData,
  selectedTemplate,
  onSelectTemplate,
  onDownload,
  onCopy,
  onShare,
  isDownloading,
  copiedText
}) {
  const [showTemplates, setShowTemplates] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8 flex flex-col justify-between space-y-6">
      {/* Top Header of Preview Panel */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-5">
        <div>
          <div className="flex items-center gap-2.5 text-slate-900">
            <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-700">
              <Eye className="w-4 h-4 stroke-[2.2]" />
            </div>
            <h2 className="text-xl font-bold font-display tracking-tight text-slate-900">
              Preview
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 ml-10">
            Your post is ready!
          </p>
        </div>

        {/* Change Template Control Button */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowTemplates(!showTemplates)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors shadow-sm active:bg-slate-100"
          >
            <Palette className="w-3.5 h-3.5 text-purple-600" />
            <span>Change Template</span>
          </button>

          {/* Template Selection Dropdown */}
          {showTemplates && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-100 p-2 z-30 space-y-1 animate-fade-in">
              <div className="px-2 py-1 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                Select Style
              </div>
              {CREATIVE_TEMPLATES.map((tmpl) => (
                <button
                  key={tmpl.id}
                  type="button"
                  onClick={() => {
                    onSelectTemplate(tmpl);
                    setShowTemplates(false);
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium text-left transition-colors ${
                    selectedTemplate.id === tmpl.id
                      ? 'bg-purple-50 text-purple-900 font-semibold'
                      : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full border border-white shadow-xs"
                      style={{ backgroundColor: tmpl.accentColor }}
                    />
                    <span>{tmpl.name}</span>
                  </div>
                  {selectedTemplate.id === tmpl.id && (
                    <Check className="w-3.5 h-3.5 text-purple-600" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Center: Property Post Creative (The Core Hero Element) */}
      <div className="py-2 flex items-center justify-center">
        <PropertyCard
          propertyData={propertyData}
          template={selectedTemplate}
        />
      </div>

      {/* Bottom Actions: Download, Copy Details, and Share */}
      <div className="space-y-3 pt-3 border-t border-slate-100">
        {/* Primary Download Button */}
        <button
          type="button"
          onClick={onDownload}
          disabled={isDownloading}
          className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-150 active:scale-[0.99] disabled:opacity-75 disabled:pointer-events-none"
        >
          {isDownloading ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Exporting High-Res PNG...</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4 text-amber-400" />
              <span>Download Post (PNG)</span>
            </>
          )}
        </button>

        {/* Secondary Actions: Copy Details & Share */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onCopy}
            className="flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium text-xs sm:text-sm transition-colors duration-150 shadow-xs active:bg-slate-100"
          >
            {copiedText ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-700 font-semibold">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-slate-400" />
                <span>Copy Details</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onShare}
            className="flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium text-xs sm:text-sm transition-colors duration-150 shadow-xs active:bg-slate-100"
          >
            <Share2 className="w-4 h-4 text-slate-400" />
            <span>Share</span>
          </button>
        </div>
      </div>
    </div>
  );
}
