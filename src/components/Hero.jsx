import React from 'react';
import heroVilla from '../assets/images/hero-villa.jpg';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-100/90 via-white to-slate-50 border-b border-slate-200/70 pt-8 pb-12 sm:pb-16">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-amber-100/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Heading & Subheadings */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100/80 border border-purple-200/60 text-purple-800 text-xs font-semibold uppercase tracking-wider">
              <span>Next-Gen Real Estate Marketing</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight font-display">
              Property Post Maker <span className="inline-block animate-pulse">✨</span>
            </h1>

            <div className="space-y-1.5 pt-1">
              <p className="text-lg sm:text-xl font-semibold text-slate-700">
                Create professional property posts in seconds.
              </p>
              <p className="text-sm sm:text-base text-slate-500 max-w-xl leading-relaxed">
                Fill the details and get a ready-to-share post with your brand automatically.
              </p>
            </div>
          </div>

          {/* Right Column: Blended Architectural Hero Visual */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl overflow-hidden shadow-2xl shadow-slate-900/10 border border-slate-200/80 group">
              <img 
                src={heroVilla} 
                alt="Contemporary Luxury Villa Architecture" 
                className="w-full h-48 sm:h-56 lg:h-64 object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="eager"
              />
              {/* Natural subtle gradient overlay blending the image */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs">
                <span className="font-medium bg-slate-900/70 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10">
                  Estate Pro Signature
                </span>
                <span className="text-amber-300 font-semibold tracking-wide flex items-center gap-1">
                  Ready to Publish
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
