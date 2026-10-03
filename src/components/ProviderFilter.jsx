import React from 'react';
import { 
  Layers, 
  Cloud, 
  Server, 
  Database, 
  Binary, 
  ShieldAlert, 
  Filter,
  ArrowUpDown,
  Sparkles
} from 'lucide-react';
import { PROVIDERS } from '../data/vouchers';

const getProviderIcon = (id) => {
  switch (id) {
    case 'aws': return Cloud;
    case 'azure': return Server;
    case 'salesforce': return Layers;
    case 'databricks': return Binary;
    case 'gcp': return Database;
    case 'comptia': return ShieldAlert;
    default: return Layers;
  }
};

export default function ProviderFilter({ 
  selectedProvider, 
  onSelectProvider, 
  selectedLevel, 
  onSelectLevel, 
  searchQuery,
  onClearSearch,
  sortBy, 
  onSelectSort, 
  voucherCounts, 
  totalVisible 
}) {
  return (
    <div className="space-y-5">
      {/* Top Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2">
            <span>Explore Certification Vouchers</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-bold">
              {totalVisible} Available
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Select a provider below to filter official Pearson VUE & Webassessor exam discount codes.
          </p>
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2 self-start sm:self-auto bg-slate-900/80 p-1.5 rounded-xl border border-white/[0.08]">
          <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 ml-1.5" />
          <span className="text-xs text-slate-400 font-medium">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => onSelectSort(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-xs text-slate-200 font-semibold rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-indigo-500 cursor-pointer"
          >
            <option value="popular">🔥 Most Popular</option>
            <option value="discount">⚡ Highest Discount %</option>
            <option value="price-low">💰 Price: Low to High</option>
            <option value="price-high">💎 Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Provider Horizontal Scrolling Filter Bar with brand colors */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
        {PROVIDERS.map((p) => {
          const Icon = getProviderIcon(p.id);
          const isSelected = selectedProvider === p.id;
          const count = voucherCounts[p.id] || 0;

          return (
            <button
              key={p.id}
              onClick={() => {
                onSelectProvider(p.id);
                if (onClearSearch) onClearSearch();
              }}
              className={`flex-shrink-0 flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition-all duration-200 ${
                isSelected
                  ? 'bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 border-indigo-400 text-white shadow-lg shadow-indigo-600/30 scale-[1.02]'
                  : 'bg-slate-900/80 border-white/[0.08] text-slate-300 hover:text-white hover:border-slate-600 hover:bg-slate-850'
              }`}
            >
              <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-indigo-400'}`} />
              <span>{p.name}</span>
              <span className={`text-[11px] px-2 py-0.5 rounded-full font-black ${
                isSelected ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Sub-filters Bar: Level Filters */}
      <div className="flex items-center justify-between gap-3 pt-2 pb-2 border-b border-white/[0.08]">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5 uppercase tracking-wider">
            <Filter className="w-3.5 h-3.5 text-indigo-400" />
            Exam Level:
          </span>
          {['all', 'Foundational', 'Associate', 'Professional'].map((lvl) => (
            <button
              key={lvl}
              onClick={() => {
                onSelectLevel(lvl);
                if (onClearSearch) onClearSearch();
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedLevel === lvl
                  ? 'bg-indigo-600 text-white border border-indigo-400 shadow-sm'
                  : 'bg-slate-900/90 text-slate-400 hover:text-slate-200 border border-white/[0.06] hover:border-slate-700'
              }`}
            >
              {lvl === 'all' ? 'All Exam Levels' : lvl}
            </button>
          ))}
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
          <Sparkles className="w-3 h-3" />
          <span>Pearson VUE Validated</span>
        </div>
      </div>

      {/* Active Search Filter Banner */}
      {searchQuery && (
        <div className="flex items-center justify-between gap-3 bg-indigo-950/50 border border-indigo-500/40 p-3 rounded-2xl text-xs backdrop-blur-md">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-slate-300">Filtering vouchers matching:</span>
            <span className="font-bold text-white bg-indigo-600/30 px-2 py-0.5 rounded-md font-mono border border-indigo-500/30">
              "{searchQuery}"
            </span>
            <span className="text-emerald-400 font-semibold">({totalVisible} vouchers found)</span>
          </div>
          <button
            type="button"
            onClick={onClearSearch}
            className="text-xs font-bold text-indigo-300 hover:text-white bg-indigo-600/30 hover:bg-indigo-600/60 px-3 py-1.5 rounded-xl border border-indigo-500/40 transition-colors flex items-center gap-1 shadow-sm"
          >
            <span>Show All Vouchers ✕</span>
          </button>
        </div>
      )}
    </div>
  );
}
