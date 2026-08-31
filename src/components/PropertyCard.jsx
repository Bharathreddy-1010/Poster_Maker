import React from 'react';
import { Phone, Globe, MapPin, Sparkles, CheckCircle2, Award, Shield } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { parsePropertyTitle, parseHighlights, formatRupeePrice } from '../utils/formatters';

export default function PropertyCard({ propertyData, template, image }) {
  const { title, subtitle } = parsePropertyTitle(propertyData.propertyType);
  const highlightsList = parseHighlights(propertyData.highlights);
  const formattedPrice = formatRupeePrice(propertyData.price);

  const activeTemplate = template || {
    id: "executive-dark",
    styleType: "classic",
    accentColor: "#F59E0B",
  };

  const accent = activeTemplate.accentColor || "#F59E0B";
  const cardImage = image?.src || image;
  const layout = activeTemplate.layout || "framed";

  // RENDER VARIANT 1: EDITORIAL FULL-BLEED (Cinematic architecture showcase)
  if (layout === "fullbleed") {
    return (
      <div
        id="property-creative-card"
        className="relative w-full aspect-[4/5] max-w-[440px] mx-auto rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between select-none text-white transition-all duration-300 border border-slate-700/60 bg-[#050810]"
      >
        {/* Full Bleed Background Image with Dynamic Gradient Fades */}
        <div className="absolute inset-0 z-0">
          <img
            src={cardImage}
            alt="Luxury Property"
            className="w-full h-full object-cover object-center"
            crossOrigin="anonymous"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-[#050811]/45 to-[#050811]/75" />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* Top Floating Inset Bar */}
        <div className="relative z-10 pt-4 px-4 pb-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 bg-[#080d19]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/15 shadow-lg min-w-0 shrink-0">
            <div 
              className="w-5 h-5 rounded-lg flex items-center justify-center font-black text-[10px] shrink-0"
              style={{ backgroundColor: accent, color: '#000' }}
            >
              EP
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[11px] font-black tracking-widest text-white uppercase font-display leading-tight whitespace-nowrap">
                {BRAND_CONFIG.name}
              </span>
              <span className="text-[7.5px] font-bold tracking-[0.2em] text-slate-300 uppercase whitespace-nowrap">
                ARCHITECTURAL COLLECTION
              </span>
            </div>
          </div>

          <div 
            className="px-2.5 py-1.5 rounded-xl backdrop-blur-md border text-[9.5px] font-extrabold uppercase tracking-wider flex items-center gap-1 shadow-lg shrink-0 whitespace-nowrap"
            style={{ 
              backgroundColor: `${accent}25`, 
              borderColor: `${accent}60`,
              color: '#ffffff'
            }}
          >
            <Sparkles className="w-2.5 h-2.5 shrink-0" style={{ color: accent }} />
            <span className="whitespace-nowrap">Curated Living</span>
          </div>
        </div>

        {/* Center/Lower Information Area with High Contrast Typography */}
        <div className="relative z-10 px-5 pb-2 space-y-2.5">
          {/* Price Tag Inset */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-md border border-white/20 whitespace-nowrap shrink-0 shadow-md">
            <span className="text-[9px] uppercase tracking-wider text-slate-300 font-semibold whitespace-nowrap shrink-0">
              Starting At
            </span>
            <span className="text-sm sm:text-base font-extrabold tracking-tight whitespace-nowrap shrink-0" style={{ color: accent }}>
              {formattedPrice}
            </span>
          </div>

          {/* Title & Subtitle */}
          <div>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight uppercase font-display text-white leading-tight drop-shadow-md">
              {title}
            </h3>
            {subtitle && (
              <p className="text-xs font-bold tracking-widest uppercase mt-1 drop-shadow-sm flex items-center gap-1.5 whitespace-nowrap" style={{ color: accent }}>
                <span>◆</span> <span className="whitespace-nowrap">{subtitle}</span>
              </p>
            )}
          </div>

          {/* Location Badge */}
          <div className="flex items-center gap-1.5 text-xs text-slate-200 whitespace-nowrap">
            <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: accent }} />
            <span className="font-medium truncate whitespace-nowrap">{propertyData.location || "Prime Location"}</span>
          </div>

          {/* Highlights in Elegant Glass Pills */}
          {highlightsList.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1 items-center">
              {highlightsList.map((highlight, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/20 text-[10px] font-semibold text-slate-100 whitespace-nowrap shrink-0 shadow-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: accent }} />
                  <span className="whitespace-nowrap">{highlight}</span>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Footer Contact Bar */}
        <div className="relative z-10 m-3 p-3 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${accent}25` }}>
              <Phone className="w-3 h-3 shrink-0" style={{ color: accent }} />
            </div>
            <span className="font-bold text-white tracking-wide whitespace-nowrap text-[11px] sm:text-xs">
              {BRAND_CONFIG.phone}
            </span>
          </div>
          <div className="text-[10px] text-slate-300 font-medium whitespace-nowrap truncate max-w-[180px]">
            {BRAND_CONFIG.website}
          </div>
        </div>
      </div>
    );
  }

  // RENDER VARIANT 2: GOLDEN CREST MINIMAL (Double Inset Gold Borders, Symmetrical Sophistication)
  if (layout === "minimal") {
    return (
      <div
        id="property-creative-card"
        className="relative w-full aspect-[4/5] max-w-[440px] mx-auto rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between select-none text-white transition-all duration-300 border border-amber-500/40 bg-[#07070a]"
      >
        {/* Double Inset Gold Decorative Framing */}
        <div className="absolute inset-2.5 pointer-events-none rounded-xl z-20 border border-amber-500/20" />
        <div className="absolute inset-3.5 pointer-events-none rounded-lg z-20 border border-amber-500/40" />

        {/* Top Centered Header */}
        <div className="relative z-10 pt-5 px-6 pb-2 text-center flex flex-col items-center">
          <div className="flex items-center gap-2 justify-center mb-1">
            <div className="w-6 h-[1px] bg-amber-400/60" />
            <span className="text-[8px] uppercase tracking-[0.4em] text-amber-400 font-bold">THE RESIDENCES BY</span>
            <div className="w-6 h-[1px] bg-amber-400/60" />
          </div>
          <h2 className="text-sm font-black tracking-widest text-white uppercase font-display">
            {BRAND_CONFIG.name}
          </h2>
        </div>

        {/* Framed Photography */}
        <div className="relative z-10 px-6 py-1 flex-1 flex flex-col justify-center">
          <div className="relative w-full h-44 sm:h-50 rounded-lg overflow-hidden border border-amber-500/30 shadow-xl group">
            <img
              src={cardImage}
              alt="Luxury Home"
              className="w-full h-full object-cover object-center"
              crossOrigin="anonymous"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
            
            {/* Center Gold Floating Emblem */}
            <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs text-amber-200 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded border border-amber-500/30">
                <MapPin className="w-3 h-3 text-amber-400" />
                <span className="truncate">{propertyData.location}</span>
              </div>
              <div className="bg-amber-400 text-black px-3 py-1 rounded text-xs font-black tracking-tight shadow-md">
                {formattedPrice}
              </div>
            </div>
          </div>

          {/* Symmetrical Typography */}
          <div className="mt-3 text-center space-y-1">
            <h3 className="text-base sm:text-lg font-black tracking-wide uppercase font-display text-white">
              {title}
            </h3>
            {subtitle && (
              <p className="text-[11px] font-bold tracking-[0.2em] text-amber-400 uppercase">
                {subtitle}
              </p>
            )}
          </div>

          {/* Highlights in Center Dividers */}
          {highlightsList.length > 0 && (
            <div className="mt-2.5 flex items-center justify-center gap-2 flex-wrap">
              {highlightsList.map((highlight, index) => (
                <div key={index} className="flex items-center text-[10px] font-medium text-slate-300 whitespace-nowrap shrink-0">
                  {index > 0 && <span className="text-amber-500 mx-1.5">✦</span>}
                  <span className="whitespace-nowrap">{highlight}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Symmetrical Footer */}
        <div className="relative z-10 mx-5 mb-5 pt-2 pb-1 border-t border-amber-500/30 text-center space-y-1">
          <div className="flex items-center justify-center gap-4 text-[11px] font-bold text-slate-200 whitespace-nowrap">
            <span className="whitespace-nowrap">{BRAND_CONFIG.phone}</span>
            <span className="text-amber-500">|</span>
            <span className="whitespace-nowrap">{BRAND_CONFIG.website}</span>
          </div>
          <p className="text-[9px] text-slate-400 italic truncate">
            "{BRAND_CONFIG.tagline}"
          </p>
        </div>
      </div>
    );
  }

  // RENDER VARIANT 3: CLASSIC EXECUTIVE DARK / SAPPHIRE / EMERALD (Framed Visual with Gold/Accent Corners)
  return (
    <div
      id="property-creative-card"
      className="relative w-full aspect-[4/5] max-w-[440px] mx-auto rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between select-none text-white transition-all duration-300 border border-slate-700/60"
      style={{
        background: activeTemplate.id === 'sapphire-luxe'
          ? 'radial-gradient(circle at 50% 0%, #0d2552 0%, #051329 70%, #020a17 100%)'
          : activeTemplate.id === 'emerald-horizon'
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

      {/* CENTER VISUAL: Selected Property Photo */}
      <div className="relative z-10 px-4 py-1 flex-1 flex flex-col justify-center">
        <div className="relative w-full h-44 sm:h-52 rounded-xl overflow-hidden shadow-lg border border-slate-700/80 group">
          <img
            src={cardImage}
            alt="Luxury Property"
            className="w-full h-full object-cover object-center"
            crossOrigin="anonymous"
          />
          {/* Vignette & Fade */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#080d19] via-transparent to-black/20 pointer-events-none" />

          {/* Price Tag Pill */}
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

          {/* Location Badge */}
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
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700/60 text-[10px] font-semibold text-slate-200 shadow-sm whitespace-nowrap shrink-0"
              >
                <CheckCircle2 className="w-2.5 h-2.5 shrink-0" style={{ color: accent }} />
                <span className="whitespace-nowrap">{highlight}</span>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* BOTTOM FOOTER: Central Contact & Brand Tagline */}
      <div className="relative z-10 mx-3 mb-3 pt-2.5 pb-2 px-3.5 rounded-xl bg-slate-900/90 border border-slate-800/90 flex flex-col gap-1.5">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-1.5">
          {/* Phone */}
          <div className="flex items-center gap-1.5 shrink-0">
            <div 
              className="w-4 h-4 rounded-full flex items-center justify-center shrink-0"
              style={{ backgroundColor: `${accent}20` }}
            >
              <Phone className="w-2.5 h-2.5 shrink-0" style={{ color: accent }} />
            </div>
            <span className="text-[11px] font-bold tracking-wide text-white whitespace-nowrap">
              {BRAND_CONFIG.phone}
            </span>
          </div>

          {/* Website */}
          <div className="flex items-center gap-1.5 text-slate-400 shrink-0">
            <Globe className="w-2.5 h-2.5 text-slate-400 shrink-0" />
            <span className="text-[10px] font-medium text-slate-300 whitespace-nowrap">
              {BRAND_CONFIG.website}
            </span>
          </div>
        </div>

        {/* Tagline */}
        <div className="flex items-center justify-between text-[9px] text-slate-400 italic">
          <span className="truncate">"{BRAND_CONFIG.tagline}"</span>
          <span 
            className="text-[8px] uppercase tracking-wider font-semibold shrink-0 ml-2 whitespace-nowrap"
            style={{ color: accent }}
          >
            Verified Listing
          </span>
        </div>
      </div>
    </div>
  );
}
