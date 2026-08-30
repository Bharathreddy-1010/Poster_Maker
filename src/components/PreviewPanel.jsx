import React, { useState } from 'react';
import { Eye, Download, Copy, Share2, Palette, Check, Image as ImageIcon, Shuffle } from 'lucide-react';
import PropertyCard from './PropertyCard';
import { CREATIVE_TEMPLATES, PROPERTY_IMAGES } from '../config/brand';

export default function PreviewPanel({
  propertyData,
  selectedTemplate,
  onSelectTemplate,
  selectedImage,
  onSelectImage,
  onRandomize,
  onDownload,
  onCopy,
  onShare,
  isDownloading,
  copiedText
}) {
  const [showTemplates, setShowTemplates] = useState(false);
  const [showImagePicker, setShowImagePicker] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8 flex flex-col justify-between space-y-6">
      {/* Top Header of Preview Panel */}
      <div className="border-b border-slate-100 pb-4">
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

      {/* Center: Property Post Creative */}
      <div className="py-2 flex items-center justify-center w-full overflow-visible">
        <PropertyCard
          propertyData={propertyData}
          template={selectedTemplate}
          image={selectedImage}
        />
      </div>

      {/* Bottom Actions: Controls Toolbar, Download, Copy Details, and Share */}
      <div className="space-y-4 pt-3 border-t border-slate-100">
        {/* Controls Toolbar Placed Above Download Button */}
        <div className="flex items-center justify-between gap-2 p-1.5 rounded-xl bg-slate-50 border border-slate-200/80">
          {/* Quick Shuffle Button */}
          <button
            type="button"
            title="Randomize style & property photo"
            onClick={onRandomize}
            className="p-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-purple-700 hover:bg-purple-50 transition-colors shadow-xs active:scale-95 flex items-center gap-1.5 text-xs font-semibold"
          >
            <Shuffle className="w-4 h-4" />
            <span className="hidden sm:inline">Shuffle</span>
          </button>

          <div className="flex items-center gap-2">
            {/* Change Photo Button */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShowImagePicker(!showImagePicker);
                  setShowTemplates(false);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-xs active:bg-slate-100"
              >
                <ImageIcon className="w-3.5 h-3.5 text-amber-600" />
                <span>Change Photo</span>
              </button>

              {/* Photo Selector Dropdown */}
              {showImagePicker && (
                <div className="absolute right-0 bottom-full mb-2 w-72 bg-white rounded-xl shadow-2xl border border-slate-100 p-3 z-40 space-y-2 animate-fade-in">
                  <div className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                    Select Open-Source Photo
                  </div>
                  <div className="grid grid-cols-3 gap-2 max-h-64 overflow-y-auto pr-1">
                    {PROPERTY_IMAGES.map((img) => (
                      <button
                        key={img.id}
                        type="button"
                        onClick={() => {
                          onSelectImage(img);
                          setShowImagePicker(false);
                        }}
                        className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                          selectedImage?.id === img.id
                            ? 'border-purple-600 ring-2 ring-purple-100 scale-95'
                            : 'border-transparent hover:opacity-80'
                        }`}
                      >
                        <img src={img.src} alt={img.name} className="w-full h-full object-cover" />
                        {selectedImage?.id === img.id && (
                          <div className="absolute inset-0 bg-purple-600/30 flex items-center justify-center">
                            <Check className="w-4 h-4 text-white drop-shadow" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Change Style/Template Button */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShowTemplates(!showTemplates);
                  setShowImagePicker(false);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-xs active:bg-slate-100"
              >
                <Palette className="w-3.5 h-3.5 text-purple-600" />
                <span>Change Style</span>
              </button>

              {/* Template Selection Dropdown */}
              {showTemplates && (
                <div className="absolute right-0 bottom-full mb-2 w-64 bg-white rounded-xl shadow-2xl border border-slate-100 p-2.5 z-40 space-y-1 animate-fade-in">
                  <div className="px-2 py-1 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                    Select Poster Style
                  </div>
                  {CREATIVE_TEMPLATES.map((tmpl) => (
                    <button
                      key={tmpl.id}
                      type="button"
                      onClick={() => {
                        onSelectTemplate(tmpl);
                        setShowTemplates(false);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-2.5 rounded-lg text-xs text-left transition-colors ${
                        selectedTemplate.id === tmpl.id
                          ? 'bg-purple-50 text-purple-900 font-semibold'
                          : 'hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-white shadow-xs shrink-0"
                          style={{ backgroundColor: tmpl.accentColor }}
                        />
                        <div>
                          <div className="font-semibold text-slate-800">{tmpl.name}</div>
                          <div className="text-[10px] text-slate-400 leading-snug">{tmpl.description}</div>
                        </div>
                      </div>
                      {selectedTemplate.id === tmpl.id && (
                        <Check className="w-4 h-4 text-purple-600 shrink-0 ml-2" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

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
