import React from 'react';
import { Zap, Palette, ShieldCheck, Share2 } from 'lucide-react';

const FEATURES = [
  {
    icon: Zap,
    title: 'Fast & Easy',
    subtitle: 'Create in seconds',
    iconBg: 'bg-amber-100 text-amber-700',
  },
  {
    icon: Palette,
    title: 'Professional Design',
    subtitle: 'Premium templates',
    iconBg: 'bg-purple-100 text-purple-700',
  },
  {
    icon: ShieldCheck,
    title: 'Brand Auto-Added',
    subtitle: 'Logo & contact included',
    iconBg: 'bg-emerald-100 text-emerald-700',
  },
  {
    icon: Share2,
    title: 'Ready to Share',
    subtitle: 'Download & post',
    iconBg: 'bg-blue-100 text-blue-700',
  },
];

export default function FeatureStrip() {
  return (
    <section className="py-12 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div key={idx} className="flex flex-col items-center text-center space-y-2 group">
                <div className={`w-12 h-12 rounded-full ${feature.iconBg} flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform duration-200`}>
                  <Icon className="w-5 h-5 stroke-[2.2]" />
                </div>
                <h4 className="text-sm font-bold text-slate-900 tracking-tight">
                  {feature.title}
                </h4>
                <p className="text-xs text-slate-500">
                  {feature.subtitle}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
