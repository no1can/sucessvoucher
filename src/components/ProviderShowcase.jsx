import React from 'react';
import { ArrowRight, ShieldCheck, Sparkles, CheckCircle2, Zap } from 'lucide-react';
import { PROVIDERS } from '../data/vouchers';

export default function ProviderShowcase({ 
  onSelectProvider, 
  currency, 
  voucherCounts 
}) {
  const isINR = currency === 'INR';
  const providerList = PROVIDERS.slice(1); // Exclude 'all'

  const handleExplore = (providerId) => {
    onSelectProvider(providerId);
    const catalogElement = document.getElementById('catalog-section');
    if (catalogElement) {
      catalogElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="py-14 sm:py-20 border-b border-white/[0.08] bg-slate-950/90 relative overflow-hidden">
      {/* Subtle ambient lighting */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-indigo-600/10 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-purple-600/10 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Select Your Certification Track</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Explore Exam Vouchers by <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-amber-300 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">
              Official Certification Provider
            </span>
          </h2>

          <p className="mt-4 text-xs sm:text-base text-slate-300 max-w-2xl mx-auto">
            Click on any certification brand below to explore all available Associate, Professional, and Foundational exam discount vouchers.
          </p>
        </div>

        {/* 6 Provider Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {providerList.map((provider) => {
            const count = voucherCounts[provider.id] || 0;
            const startPrice = isINR 
              ? `₹${provider.startingPriceINR?.toLocaleString('en-IN')}` 
              : `$${provider.startingPriceUSD}`;

            return (
              <div
                key={provider.id}
                onClick={() => handleExplore(provider.id)}
                className="group relative flex flex-col justify-between rounded-3xl bg-gradient-to-b from-slate-900/90 via-slate-900/70 to-slate-950/95 border border-white/[0.08] hover:border-indigo-500/60 p-6 sm:p-7 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/15 hover:-translate-y-2 cursor-pointer backdrop-blur-xl"
              >
                <div>
                  {/* Top Bar: Exam Count & Discount */}
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-slate-800/90 text-slate-300 border border-white/[0.06] flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>{count} Official Exams</span>
                    </span>

                    <span className="text-[11px] font-black px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                      {provider.discountText}
                    </span>
                  </div>

                  {/* Provider Logo Container */}
                  <div className="w-full h-32 rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 flex items-center justify-center group-hover:bg-white/[0.06] transition-colors relative overflow-hidden mb-6">
                    <img 
                      src={provider.logo} 
                      alt={`${provider.name} Official Logo`}
                      className="max-h-20 max-w-[80%] object-contain filter drop-shadow-md group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        // Fallback text if logo load error
                        e.target.style.display = 'none';
                      }}
                    />
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-xl font-extrabold text-white group-hover:text-indigo-300 transition-colors flex items-center justify-between">
                    <span>{provider.name}</span>
                    <span className="text-xs font-mono text-slate-400 font-normal">
                      via {provider.testingPartner}
                    </span>
                  </h3>

                  <p className="text-xs text-slate-300 mt-2 line-clamp-2 leading-relaxed">
                    {provider.tagline}
                  </p>
                </div>

                {/* Bottom Pricing & CTA Button */}
                <div className="mt-8 pt-5 border-t border-white/[0.08] flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] text-slate-400 block font-medium">Starting from</span>
                    <span className="text-xl font-black text-white tracking-tight">
                      {startPrice}
                    </span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleExplore(provider.id);
                    }}
                    className="py-2.5 px-4 sm:px-5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 flex items-center gap-1.5 group-hover:gap-2.5 transition-all"
                  >
                    <span>Explore Vouchers</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
