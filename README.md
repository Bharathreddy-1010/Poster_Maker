# Property Post Maker ✨

A production-quality real-estate marketing web application built with **React**, **Vite**, **Tailwind CSS**, and **html-to-image**. Designed specifically for high-end luxury property promotions with automatic branding, instant live preview, dynamic parsing, and one-click high-resolution PNG export.

![Property Post Maker Preview](src/assets/images/card-villa.jpg)

---

## 🌟 Key Features

1. **Four Essential Inputs**:
   - **1. Property & Type** (e.g. `4 BHK Luxury Villa, Ansal Golf City`) with live character counters.
   - **2. Location** (e.g. `Sushant Golf City, Lucknow`) with interactive pin icon.
   - **3. Price** (e.g. `₹2.5 Cr onwards`) with full native Indian Rupee (`₹`) support.
   - **4. Highlights** (e.g. `3000 sq.ft · Corner plot · Ready to move`) with dynamic multi-delimiter parsing (`·`, `•`, `,`, `|`).
2. **Automatic Centralized Branding**:
   - Central brand configuration in `src/config/brand.js`.
   - Automatic inclusion of logo, phone (`+91 98765 43210`), website, and tagline.
   - Distinct **Built by Bharath** header pill and signature footer.
3. **4:5 Social Media Creative**:
   - Formatted specifically for Instagram portrait posts (1080×1350 aspect ratio).
   - Twilight luxury modern architecture visual with gold border accents.
4. **Interactive Palette & Template Switcher**:
   - **Midnight & Gold**: Deep luxury navy with 24K gold accents.
   - **Sapphire Royal**: Rich cobalt with electric blue luminescence.
   - **Emerald Horizon**: Prestigious pine emerald with champagne gold.
5. **High-Res Export & Share Engine**:
   - **Download Post (PNG)**: One-click export of ONLY the generated creative card at 2.5x retina DPI with celebratory confetti.
   - **Copy Details**: Clean formatted text copied to clipboard.
   - **Share**: Native mobile & desktop Web Share API with clipboard fallback.
6. **Responsive Layout**:
   - Balanced two-column workspace on desktop.
   - Mobile-first vertical stack with smooth scrolling to preview.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or newer recommended)
- npm or yarn

### Installation
```bash
# Clone or navigate to the project directory
cd /Users/bharathreddy/Desktop/PosterMaker

# Install dependencies
npm install

# Start local development server
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build
```bash
npm run build
npm run preview
```

---

## 🏗️ Architecture & Project Structure

```
PosterMaker/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── images/
│   │       ├── hero-villa.jpg      # Hero section architectural visual
│   │       └── card-villa.jpg      # High-res twilight card visual
│   ├── components/
│   │   ├── Header.jsx              # Dark navy header with "Built by Bharath"
│   │   ├── Hero.jsx                # Blended hero area
│   │   ├── PropertyForm.jsx        # Left input panel with validation
│   │   ├── ActionButtons.jsx       # Generate, Reset, and Branding notice
│   │   ├── PropertyCard.jsx        # 4:5 Portrait Real Estate Creative
│   │   ├── PreviewPanel.jsx        # Right preview card with export buttons
│   │   ├── FeatureStrip.jsx        # 4-item horizontal feature strip
│   │   ├── Footer.jsx              # Subtle footer
│   │   └── Toast.jsx               # Floating toast notifications
│   ├── config/
│   │   └── brand.js                # Central brand info, templates, demo data
│   ├── utils/
│   │   ├── formatters.js           # Smart title/subtitle/highlights parsers
│   │   └── exportPost.js           # html-to-image download & share utility
│   ├── App.jsx                     # Core state & layout
│   ├── main.jsx                    # React entrypoint
│   └── index.css                   # Custom styles & design system tokens
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 👤 Built By
**Bharath** — Created for Estate Pro Realty.
