import React from 'react';
import { Edit3, MapPin, IndianRupee, Sparkles, AlertCircle } from 'lucide-react';
import ActionButtons from './ActionButtons';

export default function PropertyForm({
  formData,
  errors,
  onChange,
  onGenerate,
  onReset,
  isGenerating
}) {
  const handleInputChange = (field, value) => {
    onChange({ ...formData, [field]: value });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
      {/* Panel Header */}
      <div className="border-b border-slate-100 pb-5">
        <div className="flex items-center gap-2.5 text-slate-900">
          <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center text-purple-700">
            <Edit3 className="w-4 h-4 stroke-[2.2]" />
          </div>
          <h2 className="text-xl font-bold font-display tracking-tight text-slate-900">
            Enter Property Details
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 ml-10">
          Fill the 4 fields below
        </p>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); onGenerate(); }} className="space-y-5">
        {/* FIELD 1: Property & Type */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
              1. Property & Type
            </label>
            <span className="text-[11px] text-slate-400 font-mono">
              {formData.propertyType?.length || 0}/60
            </span>
          </div>
          <p className="text-xs text-slate-400 italic">
            Example: 4 BHK Luxury Villa, Ansal Golf City
          </p>
          <input
            type="text"
            maxLength={60}
            value={formData.propertyType}
            onChange={(e) => handleInputChange('propertyType', e.target.value)}
            placeholder="4 BHK Luxury Villa, Ansal Golf City"
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-800 placeholder-slate-400 focus:outline-none transition-all duration-150 ${
              errors.propertyType
                ? 'border-red-300 bg-red-50/20 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                : 'border-slate-200 bg-slate-50/50 hover:bg-white focus:bg-white focus:border-purple-500 focus:ring-2 focus:ring-purple-100'
            }`}
          />
          {errors.propertyType && (
            <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.propertyType}
            </p>
          )}
        </div>

        {/* FIELD 2: Location */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
              2. Location
            </label>
            <span className="text-[11px] text-slate-400 font-mono">
              {formData.location?.length || 0}/50
            </span>
          </div>
          <p className="text-xs text-slate-400 italic">
            Example: Sushant Golf City, Lucknow
          </p>
          <div className="relative">
            <input
              type="text"
              maxLength={50}
              value={formData.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
              placeholder="Sushant Golf City, Lucknow"
              className={`w-full pl-9 pr-3.5 py-2.5 rounded-xl border text-sm text-slate-800 placeholder-slate-400 focus:outline-none transition-all duration-150 ${
                errors.location
                  ? 'border-red-300 bg-red-50/20 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                  : 'border-slate-200 bg-slate-50/50 hover:bg-white focus:bg-white focus:border-purple-500 focus:ring-2 focus:ring-purple-100'
              }`}
            />
            <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
          </div>
          {errors.location && (
            <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.location}
            </p>
          )}
        </div>

        {/* FIELD 3: Price */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
              3. Price
            </label>
            <span className="text-[11px] text-slate-400 font-mono">
              {formData.price?.length || 0}/30
            </span>
          </div>
          <p className="text-xs text-slate-400 italic">
            Example: ₹2.5 Cr onwards
          </p>
          <div className="relative">
            <input
              type="text"
              maxLength={30}
              value={formData.price}
              onChange={(e) => handleInputChange('price', e.target.value)}
              placeholder="₹2.5 Cr onwards"
              className={`w-full pl-9 pr-3.5 py-2.5 rounded-xl border text-sm text-slate-800 placeholder-slate-400 focus:outline-none transition-all duration-150 ${
                errors.price
                  ? 'border-red-300 bg-red-50/20 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                  : 'border-slate-200 bg-slate-50/50 hover:bg-white focus:bg-white focus:border-purple-500 focus:ring-2 focus:ring-purple-100'
              }`}
            />
            <div className="absolute left-3 top-2.5 text-slate-500 font-semibold text-base pointer-events-none">
              ₹
            </div>
          </div>
          {errors.price && (
            <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.price}
            </p>
          )}
        </div>

        {/* FIELD 4: Highlights */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
              4. Highlights
            </label>
            <span className="text-[11px] text-slate-400 font-mono">
              {formData.highlights?.length || 0}/120
            </span>
          </div>
          <p className="text-xs text-slate-400 italic">
            Example: 3000 sq.ft · Corner plot · Ready to move
          </p>
          <textarea
            rows={3}
            maxLength={120}
            value={formData.highlights}
            onChange={(e) => handleInputChange('highlights', e.target.value)}
            placeholder="3000 sq.ft · Corner plot · Ready to move"
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-800 placeholder-slate-400 focus:outline-none transition-all duration-150 resize-none ${
              errors.highlights
                ? 'border-red-300 bg-red-50/20 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                : 'border-slate-200 bg-slate-50/50 hover:bg-white focus:bg-white focus:border-purple-500 focus:ring-2 focus:ring-purple-100'
            }`}
          />
          {errors.highlights && (
            <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.highlights}
            </p>
          )}
        </div>

        {/* Action Buttons & Brand Notice */}
        <ActionButtons 
          onGenerate={onGenerate} 
          onReset={onReset} 
          isGenerating={isGenerating} 
        />
      </form>
    </div>
  );
}
