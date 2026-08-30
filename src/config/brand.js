// Central Brand & Default Configuration
export const BRAND_CONFIG = {
  name: "Estate Pro Realty",
  subName: "REALTY",
  builder: "Bharath",
  phone: "+91 98765 43210",
  website: "www.estateprorealty.com",
  tagline: "We find more than houses, we find your home.",
  license: "RERA Reg. No. UPRERAAGT12345",
};

// Default Demo Data pre-filled as specified in requirements
export const DEFAULT_PROPERTY_DATA = {
  propertyType: "4 BHK Luxury Villa, Ansal Golf City",
  location: "Sushant Golf City, Lucknow",
  price: "₹2.5 Cr onwards",
  highlights: "3000 sq.ft · Corner plot · Ready to move",
};

// Available post creative templates
export const CREATIVE_TEMPLATES = [
  {
    id: "midnight-gold",
    name: "Midnight & Gold",
    description: "Deep luxury navy with refined 24K gold accents",
    bgClass: "from-[#080d19] via-[#0c1427] to-[#060913]",
    accentColor: "#F59E0B",
    accentGlow: "rgba(245, 158, 11, 0.25)",
    badgeBg: "bg-gradient-to-r from-amber-500/20 via-amber-400/20 to-amber-500/10 border-amber-400/40 text-amber-300",
    pillBg: "bg-slate-900/80 border-amber-500/30 text-amber-100",
    highlightIconColor: "#FBBF24"
  },
  {
    id: "sapphire-luxe",
    name: "Sapphire Royal",
    description: "Rich cobalt and metallic platinum finish",
    bgClass: "from-[#03112c] via-[#091e4a] to-[#040f24]",
    accentColor: "#60A5FA",
    accentGlow: "rgba(96, 165, 250, 0.25)",
    badgeBg: "bg-gradient-to-r from-blue-500/20 via-sky-400/20 to-blue-500/10 border-blue-400/40 text-blue-300",
    pillBg: "bg-slate-900/80 border-blue-500/30 text-blue-100",
    highlightIconColor: "#93C5FD"
  },
  {
    id: "emerald-estate",
    name: "Emerald Horizon",
    description: "Prestigious deep pine emerald with champagne gold",
    bgClass: "from-[#041612] via-[#07241e] to-[#03110e]",
    accentColor: "#34D399",
    accentGlow: "rgba(52, 211, 153, 0.25)",
    badgeBg: "bg-gradient-to-r from-emerald-500/20 via-teal-400/20 to-emerald-500/10 border-emerald-400/40 text-emerald-300",
    pillBg: "bg-slate-900/80 border-emerald-500/30 text-emerald-100",
    highlightIconColor: "#6EE7B7"
  }
];
