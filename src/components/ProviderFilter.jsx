import React from 'react';
import { PROVIDERS } from '../data/vouchers';

export default function ProviderFilter({ selectedProvider, onSelectProvider, selectedLevel, onSelectLevel, onClearSearch, sortBy, onSelectSort, totalVisible }) {
  const list = [{ id: 'all', name: 'All' }, ...PROVIDERS.filter(p => p.id !== 'all')];
  const select = 'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm';
  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900">Exam vouchers</h2>
      <p className="text-sm text-slate-500">{totalVisible} available</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {list.map(p => (
          <button key={p.id} type="button" aria-pressed={selectedProvider === p.id}
            onClick={() => { onSelectProvider(p.id); onClearSearch(); }}
            className={`rounded-full border px-4 py-2 text-sm font-semibold ${selectedProvider === p.id ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 text-slate-700'}`}>
            {p.name}
          </button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <select aria-label="Exam level" value={selectedLevel} onChange={e => { onSelectLevel(e.target.value); }} className={select}>
          {['all', 'Foundational', 'Associate', 'Professional'].map(l => <option key={l} value={l}>{l === 'all' ? 'All levels' : l}</option>)}
        </select>
        <select aria-label="Sort by" value={sortBy} onChange={e => onSelectSort(e.target.value)} className={select}>
          <option value="popular">Most popular</option>
          <option value="discount">Highest discount</option>
          <option value="price-low">Price: low to high</option>
          <option value="price-high">Price: high to low</option>
        </select>
      </div>
    </div>
  );
}
