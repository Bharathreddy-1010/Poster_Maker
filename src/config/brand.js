import cardVilla from '../assets/images/card-villa.jpg';
import villaPool from '../assets/images/gallery/villa-pool.jpg';
import mansionDusk from '../assets/images/gallery/mansion-dusk.jpg';
import modernWhite from '../assets/images/gallery/modern-white.jpg';
import luxuryApartment from '../assets/images/gallery/luxury-apartment.jpg';
import glassVilla from '../assets/images/gallery/glass-villa.jpg';
import estateEvening from '../assets/images/gallery/estate-evening.jpg';
import minimalistHome from '../assets/images/gallery/minimalist-home.jpg';
import resortVilla from '../assets/images/gallery/resort-villa.jpg';

// Curated Open-Source High-End Real Estate Images (Unsplash / Open License)
export const PROPERTY_IMAGES = [
  { id: 'card-villa', name: 'Twilight Contemporary Villa', src: cardVilla },
  { id: 'villa-pool', name: 'Infinity Pool Luxury Villa', src: villaPool },
  { id: 'mansion-dusk', name: 'Grand Modern Mansion', src: mansionDusk },
  { id: 'modern-white', name: 'Minimalist White Architecture', src: modernWhite },
  { id: 'luxury-apartment', name: 'Skylight Penthouse Residence', src: luxuryApartment },
  { id: 'glass-villa', name: 'Panoramic Glass Pavilion', src: glassVilla },
  { id: 'estate-evening', name: 'Illuminated Sunset Estate', src: estateEvening },
  { id: 'minimalist-home', name: 'Monochrome Designer Home', src: minimalistHome },
  { id: 'resort-villa', name: 'Tropical Architectural Villa', src: resortVilla },
];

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

// Available post creative templates & distinct layout styles
export const CREATIVE_TEMPLATES = [
  {
    id: "executive-dark",
    name: "Executive Dark",
    styleType: "classic",
    description: "Classic luxury navy with 24K gold geometric corners & framed visual",
    bgClass: "from-[#080d19] via-[#0c1427] to-[#060913]",
    accentColor: "#F59E0B",
    accentGlow: "rgba(245, 158, 11, 0.25)",
    layout: "framed"
  },
  {
    id: "editorial-bleed",
    name: "Editorial Full-Bleed",
    styleType: "editorial",
    description: "High-fashion Architectural Digest full-bleed photo with cinematic typography",
    bgClass: "from-[#040711] via-[#090e1c] to-[#02040a]",
    accentColor: "#FBBF24",
    accentGlow: "rgba(251, 191, 36, 0.25)",
    layout: "fullbleed"
  },
  {
    id: "minimal-gold-frame",
    name: "Golden Crest Minimal",
    styleType: "minimal",
    description: "Double gold inset borders, centered luxury serif, and sleek line dividers",
    bgClass: "from-[#0a0a0f] via-[#121118] to-[#060609]",
    accentColor: "#EAB308",
    accentGlow: "rgba(234, 179, 8, 0.25)",
    layout: "minimal"
  },
  {
    id: "sapphire-luxe",
    name: "Sapphire Royal",
    styleType: "sapphire",
    description: "Rich cobalt night glow with crisp metallic highlights & dual tags",
    bgClass: "from-[#03112c] via-[#091e4a] to-[#040f24]",
    accentColor: "#60A5FA",
    accentGlow: "rgba(96, 165, 250, 0.25)",
    layout: "sapphire"
  },
  {
    id: "emerald-horizon",
    name: "Emerald Prestige",
    styleType: "emerald",
    description: "Prestigious deep pine emerald with champagne gold accents",
    bgClass: "from-[#041612] via-[#07241e] to-[#03110e]",
    accentColor: "#34D399",
    accentGlow: "rgba(52, 211, 153, 0.25)",
    layout: "emerald"
  }
];
