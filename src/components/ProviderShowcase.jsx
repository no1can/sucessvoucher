import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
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
    <section className="py-14 sm:py-20 border-b border-slate-800/80 bg-[#080c14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
            Certification Catalog
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mt-3">
            Browse by Official Provider
          </h2>
          <p className="mt-2.5 text-xs sm:text-sm text-slate-400">
            Choose your vendor to view available Foundational, Associate, and Professional discount vouchers.
          </p>
        </div>

        {/* 6 Provider Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {providerList.map((provider) => {
            const count = voucherCounts[provider.id] || 0;
            const startPrice = isINR 
              ? `₹${provider.startingPriceINR?.toLocaleString('en-IN')}` 
              : `$${provider.startingPriceUSD}`;

            return (
              <div
                key={provider.id}
                onClick={() => handleExplore(provider.id)}
                className="group flex flex-col justify-between rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 p-6 transition-all duration-200 hover:-translate-y-1 shadow-sm hover:shadow-xl cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                      {count} Vouchers
                    </span>
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                      {provider.discountText}
                    </span>
                  </div>

                  {/* Provider Logo Container */}
                  <div className="w-full h-28 rounded-xl bg-slate-950/70 border border-slate-800/80 p-4 flex items-center justify-center group-hover:border-slate-700 transition-colors mb-5">
                    <img 
                      src={provider.logo} 
                      alt={`${provider.name} Official Logo`}
                      className="max-h-16 max-w-[80%] object-contain filter drop-shadow-sm group-hover:scale-105 transition-transform duration-200"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors flex items-center justify-between">
                    <span>{provider.name}</span>
                    <span className="text-xs font-mono text-slate-400 font-normal">
                      via {provider.testingPartner}
                    </span>
                  </h3>

                  <p className="text-xs text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                    {provider.tagline}
                  </p>
                </div>

                {/* Bottom Pricing & CTA Button */}
                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] text-slate-400 block font-medium">Starting from</span>
                    <span className="text-lg font-black text-white tracking-tight">
                      {startPrice}
                    </span>
                  </div>

                  <span className="text-xs font-bold text-blue-400 group-hover:text-blue-300 flex items-center gap-1 group-hover:gap-1.5 transition-all">
                    <span>Explore Vouchers</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
