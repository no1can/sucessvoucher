import React, { useMemo } from 'react';
import { 
  ShieldCheck, 
  Search, 
  Clock, 
  RefreshCw, 
  ArrowRight, 
  MessageCircle,
  Headphones,
  CheckCircle2,
  Award,
  Sparkles
} from 'lucide-react';
import { PROVIDERS } from '../data/vouchers';

export default function Hero({ 
  searchQuery, 
  setSearchQuery, 
  onSearchSubmit,
  selectedProvider, 
  setSelectedProvider,
  currency,
  vouchers,
  onBuyNow,
  onViewDetails
}) {
  const liveResults = useMemo(() => {
    if (!searchQuery?.trim() || !vouchers) return [];
    const q = searchQuery.toLowerCase().trim();
    return vouchers.filter(v => 
      v.title.toLowerCase().includes(q) ||
      v.code.toLowerCase().includes(q) ||
      v.provider.toLowerCase().includes(q) ||
      v.testingPlatform?.toLowerCase().includes(q) ||
      v.level?.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [searchQuery, vouchers]);

  return (
    <div className="relative pt-10 pb-16 sm:pt-16 sm:pb-24 border-b border-slate-800/80 hero-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Trust Authority Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-700/80 text-slate-300 text-xs font-semibold mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>Pearson VUE & Kryterion Authorized Reseller Vouchers</span>
            <span className="text-emerald-400 font-bold">• 100% Guaranteed</span>
          </div>

          {/* Clean, Command Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
            Official IT Certification Vouchers. <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-sky-400">
              Pass Your Exam for Less.
            </span>
          </h1>

          {/* Value Subtitle */}
          <p className="mt-5 text-sm sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto font-normal">
            Buy verified exam discount vouchers for <strong className="text-white font-semibold">AWS, Microsoft Azure, Salesforce, Databricks, GCP & CompTIA</strong>. Immediate redemption on official Pearson VUE & Kryterion portals.
          </p>

          {/* Modern E-Commerce Search Bar */}
          <div className="mt-8 max-w-2xl mx-auto relative">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (onSearchSubmit) {
                  onSearchSubmit(searchQuery);
                }
              }}
              className="relative rounded-2xl bg-slate-900 border border-slate-700/80 shadow-2xl focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all"
            >
              <div className="relative flex items-center">
                <Search className="absolute left-4.5 w-5 h-5 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search exam code or title (e.g. SAA-C03, AZ-104, Sec+, ADM-201, ACE)..."
                  className="w-full pl-12 pr-32 sm:pr-36 py-4 rounded-2xl bg-transparent text-white placeholder-slate-400 text-sm sm:text-base focus:outline-none"
                />
                <div className="absolute right-2.5 flex items-center gap-1.5">
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-800 text-slate-300 hover:text-white transition-colors"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md flex items-center gap-1.5 transition-all active:scale-95"
                  >
                    <span>Search</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </form>

            {/* Live Search Results Dropdown */}
            {searchQuery?.trim() && liveResults.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-slate-900/98 backdrop-blur-xl border border-slate-700 rounded-2xl shadow-2xl shadow-black/80 z-30 p-2 text-left divide-y divide-slate-800 animate-in fade-in duration-150">
                <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                  <span>Matching Certification Vouchers</span>
                  <span className="text-blue-400 font-semibold">{liveResults.length} found</span>
                </div>
                <div className="space-y-1 pt-1">
                  {liveResults.map((v) => {
                    const price = currency === 'INR' 
                      ? `₹${(v.salePriceINR || v.priceINR)?.toLocaleString('en-IN')}` 
                      : `$${v.salePriceUSD}`;
                    return (
                      <div
                        key={v.id}
                        onClick={() => {
                          if (onViewDetails) onViewDetails(v);
                        }}
                        className="p-2.5 rounded-xl hover:bg-slate-800 cursor-pointer flex items-center justify-between gap-3 transition-colors group"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase font-mono bg-blue-950 text-blue-300 border border-blue-500/30">
                            {v.code}
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-white group-hover:text-blue-300 truncate">
                              {v.title}
                            </div>
                            <div className="text-[10px] text-slate-400">
                              {v.provider.toUpperCase()} • via {v.testingPlatform}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2.5 flex-shrink-0">
                          <span className="text-xs font-bold text-white">
                            {price}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (onBuyNow) onBuyNow(v);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 text-[11px] font-bold transition-all flex items-center gap-1"
                          >
                            <MessageCircle className="w-3 h-3 fill-slate-950" />
                            <span>Buy</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="pt-2 px-2 pb-1">
                  <button
                    type="button"
                    onClick={() => {
                      if (onSearchSubmit) onSearchSubmit(searchQuery);
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-blue-600/15 hover:bg-blue-600/25 border border-blue-500/30 text-blue-300 hover:text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
                  >
                    <span>View all matching vouchers in catalog</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Quick Provider Filters */}
            <div className="mt-4 flex items-center justify-center gap-2 flex-wrap text-xs text-slate-400">
              <span className="text-slate-500 font-medium">Popular:</span>
              {[
                { label: 'AWS Associate ₹3,500', provider: 'aws' },
                { label: 'Azure Any Exam ₹3,500', provider: 'azure' },
                { label: 'Databricks ₹6,500', provider: 'databricks' },
                { label: 'Salesforce ₹12,000', provider: 'salesforce' },
                { label: 'GCP PCA ₹7,000', provider: 'gcp' },
                { label: 'CompTIA Sec+ ₹15,000', provider: 'comptia' }
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setSelectedProvider(item.provider);
                    setSearchQuery('');
                    const catalog = document.getElementById('catalog-section');
                    if (catalog) {
                      catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 text-[11px] font-medium transition-all"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* 4 Trust Features (Fintech & Edtech Style) */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3.5 max-w-4xl mx-auto text-left">
            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">100% Genuine Codes</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Pearson VUE & Kryterion</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">15-Min Delivery</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Instant WhatsApp dispatch</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <RefreshCw className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Free 1x Retake</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Guaranteed peace of mind</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
                  <Headphones className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Direct WhatsApp Support</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">+91 86047 98160</p>
                </div>
              </div>
            </div>
          </div>

          {/* Official Partner Strip */}
          <div className="mt-10 pt-6 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-slate-300 font-semibold">Official Exam Portals Supported:</span>
            </div>

            <div className="flex items-center gap-3 sm:gap-6 flex-wrap justify-center font-bold tracking-wider text-slate-300 text-[11px]">
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-white">PEARSON VUE</span>
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-white">KRYTERION WEBASSESSOR</span>
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-white">AWS CERTIFICATION</span>
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-white">MICROSOFT LEARN</span>
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-white">COMPTIA</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
