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
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-2">
            <span>Explore Certification Vouchers</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-bold">
              {totalVisible} Available
            </span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Select a provider below to filter official Pearson VUE & Kryterion exam discount codes.
          </p>
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2 self-start sm:self-auto bg-slate-50 p-1.5 rounded-xl border border-slate-200">
          <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 ml-1.5" />
          <span className="text-xs text-slate-600 font-medium">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => onSelectSort(e.target.value)}
            className="bg-white border border-slate-200 text-xs text-slate-800 font-semibold rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-blue-500 cursor-pointer shadow-2xs"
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
                  ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/20 scale-[1.02]'
                  : 'bg-white border-slate-200 text-slate-700 hover:text-slate-950 hover:border-slate-300 hover:bg-slate-50 shadow-2xs'
              }`}
            >
              <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-blue-600'}`} />
              <span>{p.name}</span>
              <span className={`text-[11px] px-2 py-0.5 rounded-full font-black ${
                isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Sub-filters Bar: Level Filters */}
      <div className="flex items-center justify-between gap-3 pt-2 pb-2 border-b border-slate-200">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5 uppercase tracking-wider">
            <Filter className="w-3.5 h-3.5 text-blue-600" />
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
                  ? 'bg-blue-600 text-white border border-blue-600 shadow-xs'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300 shadow-2xs'
              }`}
            >
              {lvl === 'all' ? 'All Exam Levels' : lvl}
            </button>
          ))}
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-xs text-emerald-800 font-semibold bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          <Sparkles className="w-3 h-3 text-emerald-600" />
          <span>Pearson VUE Validated</span>
        </div>
      </div>

      {/* Active Search Filter Banner */}
      {searchQuery && (
        <div className="flex items-center justify-between gap-3 bg-blue-50 border border-blue-200 p-3 rounded-2xl text-xs">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-slate-700">Filtering vouchers matching:</span>
            <span className="font-bold text-blue-900 bg-white px-2 py-0.5 rounded-md font-mono border border-blue-200">
              "{searchQuery}"
            </span>
            <span className="text-emerald-700 font-semibold">({totalVisible} vouchers found)</span>
          </div>
          <button
            type="button"
            onClick={onClearSearch}
            className="text-xs font-bold text-blue-700 hover:text-blue-900 bg-white hover:bg-blue-100/50 px-3 py-1.5 rounded-xl border border-blue-200 transition-colors flex items-center gap-1 shadow-2xs"
          >
            <span>Show All Vouchers ✕</span>
          </button>
        </div>
      )}
    </div>
  );
}
