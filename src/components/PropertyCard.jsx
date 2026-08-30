import React from 'react';
import { Phone, Globe, MapPin, Sparkles, CheckCircle2, Maximize, Home, Layers } from 'lucide-react';
import cardVilla from '../assets/images/card-villa.jpg';
import { BRAND_CONFIG } from '../config/brand';
import { parsePropertyTitle, parseHighlights, formatRupeePrice } from '../utils/formatters';

export default function PropertyCard({ propertyData, template }) {
  const { title, subtitle } = parsePropertyTitle(propertyData.propertyType);
  const highlightsList = parseHighlights(propertyData.highlights);
  const formattedPrice = formatRupeePrice(propertyData.price);

  const activeTemplate = template || {
    id: "midnight-gold",
    accentColor: "#F59E0B",
    accentGlow: "rgba(245, 158, 11, 0.25)",
  };

  const accent = activeTemplate.accentColor || "#F59E0B";

  return (
    <div
      id="property-creative-card"
      className="relative w-full aspect-[4/5] max-w-[440px] mx-auto rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between select-none text-white transition-all duration-300 border border-slate-700/60"
      style={{
        background: activeTemplate.id === 'sapphire-luxe'
          ? 'radial-gradient(circle at 50% 0%, #0d2552 0%, #051329 70%, #020a17 100%)'
          : activeTemplate.id === 'emerald-estate'
          ? 'radial-gradient(circle at 50% 0%, #0c3328 0%, #051b14 70%, #020d0a 100%)'
          : 'radial-gradient(circle at 50% 0%, #152238 0%, #080d19 75%, #050810 100%)',
      }}
    >
      {/* Subtle Geometric Luxury Border Details */}
      <div 
        className="absolute inset-2 pointer-events-none rounded-xl z-20 transition-colors duration-300"
        style={{ border: `1px solid ${accent}33` }}
      />
      <div 
        className="absolute top-2 left-2 w-3 h-3 z-20"
        style={{ borderTop: `2px solid ${accent}`, borderLeft: `2px solid ${accent}` }}
      />
      <div 
        className="absolute top-2 right-2 w-3 h-3 z-20"
        style={{ borderTop: `2px solid ${accent}`, borderRight: `2px solid ${accent}` }}
      />
      <div 
        className="absolute bottom-2 left-2 w-3 h-3 z-20"
        style={{ borderBottom: `2px solid ${accent}`, borderLeft: `2px solid ${accent}` }}
      />
      <div 
        className="absolute bottom-2 right-2 w-3 h-3 z-20"
        style={{ borderBottom: `2px solid ${accent}`, borderRight: `2px solid ${accent}` }}
      />

      {/* TOP SECTION: Logo & Brand Header */}
      <div className="relative z-10 pt-4 px-5 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          {/* Real estate vector icon badge */}
          <div 
            className="w-8 h-8 rounded-lg p-[1.5px] shadow-sm transition-all duration-300"
            style={{ 
              background: `linear-gradient(135deg, #ffffff, ${accent})`,
              boxShadow: `0 2px 8px ${accent}40`
            }}
          >
            <div className="w-full h-full bg-[#080d19] rounded-[6.5px] flex items-center justify-center">
              <svg 
                className="w-4 h-4 transition-colors" 
                style={{ color: accent }}
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M3 21h18M3 10l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <path d="M9 21V9h6v12" />
              </svg>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-black tracking-widest text-white uppercase font-display leading-tight">
              {BRAND_CONFIG.name}
            </span>
            <span 
              className="text-[8px] font-bold tracking-[0.3em] uppercase transition-colors"
              style={{ color: `${accent}E6` }}
            >
              EXECUTIVE REALTY
            </span>
          </div>
        </div>

        {/* Exclusive Property Badge */}
        <div 
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase transition-colors"
          style={{ 
            backgroundColor: `${accent}1A`, 
            border: `1px solid ${accent}4D`,
            color: accent 
          }}
        >
          <Sparkles className="w-2.5 h-2.5" style={{ color: accent }} />
          <span>Exclusive</span>
        </div>
      </div>

      {/* CENTER VISUAL: Luxury Modern Villa Image Container */}
      <div className="relative z-10 px-4 py-1 flex-1 flex flex-col justify-center">
        <div className="relative w-full h-44 sm:h-52 rounded-xl overflow-hidden shadow-lg border border-slate-700/80 group">
          <img
            src={cardVilla}
            alt="Luxury Villa"
            className="w-full h-full object-cover object-center"
            crossOrigin="anonymous"
          />
          {/* Subtle Image Vignette & Bottom Fade for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#080d19] via-transparent to-black/20 pointer-events-none" />

          {/* Price Tag Pill directly on image corner */}
          <div 
            className="absolute top-2.5 right-2.5 bg-[#080d19]/90 backdrop-blur-md px-3 py-1.5 rounded-lg shadow-md transition-colors duration-300"
            style={{ border: `1px solid ${accent}80` }}
          >
            <span 
              className="text-[9px] uppercase tracking-widest block font-semibold leading-none mb-0.5"
              style={{ color: accent }}
            >
              Starting From
            </span>
            <span className="text-sm font-extrabold text-white tracking-tight flex items-center gap-0.5 leading-none">
              {formattedPrice}
            </span>
          </div>

          {/* Location Badge on lower image border */}
          <div className="absolute bottom-2.5 left-2.5 bg-black/75 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/15 flex items-center gap-1.5 max-w-[85%]">
            <MapPin className="w-3 h-3 shrink-0" style={{ color: accent }} />
            <span className="text-[11px] font-medium text-slate-200 truncate">
              {propertyData.location || "Prime Location"}
            </span>
          </div>
        </div>

        {/* Property Title & Subtitle Area */}
        <div className="mt-3 px-1 text-left">
          <h3 className="text-base sm:text-lg font-black tracking-tight uppercase font-display text-white leading-tight line-clamp-2">
            {title}
          </h3>
          {subtitle && (
            <p 
              className="text-[11px] font-bold tracking-widest uppercase mt-0.5 truncate"
              style={{ color: accent }}
            >
              ✦ {subtitle}
            </p>
          )}
        </div>

        {/* Structured Highlights Chips */}
        {highlightsList.length > 0 && (
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 px-1">
            {highlightsList.map((highlight, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700/60 text-[10px] font-semibold text-slate-200 shadow-sm"
              >
                <CheckCircle2 className="w-2.5 h-2.5" style={{ color: accent }} />
                <span className="truncate max-w-[120px]">{highlight}</span>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* BOTTOM FOOTER: Central Contact & Brand Tagline */}
      <div className="relative z-10 mx-3 mb-3 pt-2.5 pb-2 px-3.5 rounded-xl bg-slate-900/90 border border-slate-800/90 flex flex-col gap-1.5">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-1.5">
          {/* Phone */}
          <div className="flex items-center gap-1.5">
            <div 
              className="w-4 h-4 rounded-full flex items-center justify-center"
              style={{ backgroundColor: `${accent}20` }}
            >
              <Phone className="w-2.5 h-2.5" style={{ color: accent }} />
            </div>
            <span className="text-[11px] font-bold tracking-wide text-white">
              {BRAND_CONFIG.phone}
            </span>
          </div>

          {/* Website */}
          <div className="flex items-center gap-1.5 text-slate-400">
            <Globe className="w-2.5 h-2.5 text-slate-400" />
            <span className="text-[10px] font-medium text-slate-300">
              {BRAND_CONFIG.website}
            </span>
          </div>
        </div>

        {/* Tagline */}
        <div className="flex items-center justify-between text-[9px] text-slate-400 italic">
          <span className="truncate">"{BRAND_CONFIG.tagline}"</span>
          <span 
            className="text-[8px] uppercase tracking-wider font-semibold shrink-0 ml-2"
            style={{ color: accent }}
          >
            Verified Listing
          </span>
        </div>
      </div>
    </div>
  );
}
