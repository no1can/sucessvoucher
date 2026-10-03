import React, { useMemo } from 'react';
import { 
  ShieldCheck, 
  Zap, 
  RefreshCw, 
  Award, 
  Search, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  Percent, 
  Star, 
  Sparkles, 
  ArrowRight, 
  Flame, 
  Check,
  MessageCircle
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
    <div className="relative overflow-hidden pt-8 pb-16 sm:pt-16 sm:pb-24 border-b border-white/[0.08] bg-slate-950">
      {/* Background Cyber Mesh & Dot Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-gradient-to-b from-indigo-600/20 via-purple-600/10 to-transparent blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 -left-20 w-80 h-80 bg-cyan-500/10 blur-[100px] pointer-events-none rounded-full" />
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-rose-500/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Top Live Ticker Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-6 shadow-xl shadow-indigo-950/50 backdrop-blur-md hover:border-indigo-400/50 transition-all">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </span>
            <span className="text-slate-300">Flash Offer Live:</span>
            <span className="bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent font-bold">
              Save up to 75% on Pearson VUE & Webassessor Vouchers
            </span>
            <Flame className="w-3.5 h-3.5 text-orange-400 fill-orange-400 animate-pulse" />
          </div>

          {/* Main Hero Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
            Guaranteed Exam Certification <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              Vouchers at Reseller Prices
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 text-sm sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto font-normal">
            Buy 100% authentic, verified exam vouchers for <strong className="text-white font-semibold">AWS, Azure, Salesforce, Databricks, GCP & CompTIA</strong>. Immediate redemption on official Pearson VUE & Kryterion portals.
          </p>

          {/* Search Box with Modern High-Tech Border */}
          <div className="mt-8 max-w-2xl mx-auto relative">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (onSearchSubmit) {
                  onSearchSubmit(searchQuery);
                }
              }}
              className="relative p-1 rounded-2xl bg-gradient-to-r from-indigo-500/40 via-purple-500/30 to-cyan-500/40 shadow-2xl shadow-indigo-950/60"
            >
              <div className="relative flex items-center bg-slate-950 rounded-[14px]">
                <Search className="absolute left-4 w-5 h-5 text-indigo-400 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search exam by code or title (e.g. SAA-C03, AZ-104, Sec+, ADM-201, ACE)..."
                  className="w-full pl-12 pr-32 sm:pr-36 py-4 rounded-[14px] bg-transparent text-white placeholder-slate-400 text-sm sm:text-base focus:outline-none"
                />
                <div className="absolute right-2 flex items-center gap-1.5">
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
                    className="px-3.5 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-indigo-600/30 flex items-center gap-1.5 active:scale-95 transition-all"
                  >
                    <span>Search</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </form>

            {/* Live Real-time Matching Dropdown */}
            {searchQuery?.trim() && liveResults.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-slate-900/98 backdrop-blur-2xl border border-indigo-500/40 rounded-2xl shadow-2xl shadow-black/80 z-30 p-2 overflow-hidden text-left divide-y divide-white/[0.06] animate-in fade-in duration-150">
                <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                  <span>Quick Results Preview</span>
                  <span className="text-indigo-400 font-normal">{liveResults.length} matches found</span>
                </div>
                <div className="space-y-1 pt-1">
                  {liveResults.map((v) => {
                    const price = currency === 'INR' ? `₹${(v.salePriceINR || v.priceINR)?.toLocaleString('en-IN')}` : `$${v.salePriceUSD}`;
                    return (
                      <div
                        key={v.id}
                        onClick={() => {
                          if (onViewDetails) onViewDetails(v);
                        }}
                        className="p-2.5 rounded-xl hover:bg-slate-800/80 cursor-pointer flex items-center justify-between gap-3 transition-colors group"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase font-mono bg-indigo-950 text-indigo-300 border border-indigo-500/30">
                            {v.code}
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-white group-hover:text-indigo-300 truncate">
                              {v.title}
                            </div>
                            <div className="text-[10px] text-slate-400">
                              {v.provider.toUpperCase()} • {v.testingPlatform}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className="text-xs font-black text-white">
                            {price}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (onBuyNow) onBuyNow(v);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold transition-all flex items-center gap-1"
                          >
                            <MessageCircle className="w-3 h-3 fill-white" />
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
                    className="w-full py-2 px-3 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/30 text-indigo-300 hover:text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
                  >
                    <span>View all results in catalog (Press Enter ↵)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Quick Provider Tags */}
            <div className="mt-3.5 flex items-center justify-center gap-2 flex-wrap text-xs text-slate-400">
              <span className="text-slate-500 font-medium">Trending Vouchers:</span>
              {[
                { label: 'AWS Associate ₹3,500', provider: 'aws', hot: true },
                { label: 'Azure Any ₹3,500', provider: 'azure', hot: true },
                { label: 'Databricks ₹6,500', provider: 'databricks', hot: false },
                { label: 'Salesforce ₹12,000', provider: 'salesforce', hot: false },
                { label: 'GCP PCA ₹7,000', provider: 'gcp', hot: false },
                { label: 'CompTIA Sec+ ₹15,000', provider: 'comptia', hot: true }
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
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 ${
                    item.hot 
                      ? 'bg-indigo-950/80 text-indigo-300 border border-indigo-500/40 hover:bg-indigo-900/90' 
                      : 'bg-slate-900/90 text-slate-300 border border-white/[0.08] hover:border-slate-600'
                  }`}
                >
                  {item.hot && <span className="text-amber-400">🔥</span>}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 4 Feature Highlights */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3.5 max-w-4xl mx-auto text-left">
            <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-white/[0.08] backdrop-blur-sm hover:border-indigo-500/40 transition-all">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white leading-tight">100% Official Codes</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Pearson VUE / Kryterion</p>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-white/[0.08] backdrop-blur-sm hover:border-indigo-500/40 transition-all">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white leading-tight">15-Min Delivery</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">WhatsApp & Email dispatch</p>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-white/[0.08] backdrop-blur-sm hover:border-indigo-500/40 transition-all">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <RefreshCw className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white leading-tight">Free 1x Retake</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Included on select exams</p>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-white/[0.08] backdrop-blur-sm hover:border-indigo-500/40 transition-all">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white leading-tight">Full Replacement</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">100% Money-back guarantee</p>
                </div>
              </div>
            </div>
          </div>

          {/* Partner Redemption Strip */}
          <div className="mt-12 pt-8 border-t border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-slate-300 font-semibold">Official Exam Delivery Platforms:</span>
            </div>

            <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center font-bold tracking-wider text-slate-300">
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-white/[0.06] text-white">PEARSON VUE</span>
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-white/[0.06] text-white">KRYTERION WEBASSESSOR</span>
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-white/[0.06] text-white">AWS CERTIFICATION</span>
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-white/[0.06] text-white">MICROSOFT LEARN</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
