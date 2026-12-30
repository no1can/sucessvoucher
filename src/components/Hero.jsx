import React from 'react';
import { Search } from 'lucide-react';
import { PROVIDERS } from '../data/vouchers';

export default function Hero({ searchQuery, setSearchQuery, onSearchSubmit, setSelectedProvider, currency, vouchers, onViewDetails }) {
  const inr = currency !== 'USD';
  const fmt = n => inr ? `₹${n.toLocaleString('en-IN')}` : `$${n}`;
  const from = id => Math.min(...vouchers.filter(v => v.provider === id).map(v => inr ? v.salePriceINR : v.salePriceUSD));
  const popular = ['SAA-C03', 'AZ-104', 'ACE', 'SY0-701'].map(c => vouchers.find(v => v.code === c)).filter(Boolean);
  const pick = id => {
    setSearchQuery('');
    setSelectedProvider(id);
    setTimeout(() => document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' }), 100);
  };

  return (
    <section className="border-b border-slate-200 bg-amber-50 px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
          Get certified and pay less for your exam
        </h1>
        <p className="mt-4 max-w-xl text-lg text-slate-600">
          Exam vouchers for AWS, Azure, Google Cloud, Salesforce, Databricks and CompTIA. Order on WhatsApp and pay by UPI.
        </p>

        <form onSubmit={e => { e.preventDefault(); onSearchSubmit(searchQuery); }} className="mt-6 flex max-w-xl gap-2">
          <input aria-label="Search exams" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
            placeholder="Exam name or code" className="min-w-0 flex-1 rounded-full border border-slate-300 bg-white px-5 py-3" />
          <button type="submit" aria-label="Search" className="rounded-full bg-slate-900 px-5 text-white">
            <Search className="h-5 w-5" />
          </button>
        </form>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-slate-500">Popular:</span>
          {popular.map(v => (
            <button key={v.id} type="button" onClick={() => onViewDetails(v)}
              className="rounded-full border border-slate-300 bg-white px-3 py-1 font-semibold text-slate-700">{v.code}</button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {PROVIDERS.filter(p => p.id !== 'all').map(p => (
            <button key={p.id} type="button" onClick={() => pick(p.id)}
              className="rounded-2xl border border-slate-200 bg-white p-4 text-center transition-transform hover:-translate-y-1">
              <img src={p.logo} alt="" className="mx-auto h-10 w-full object-contain" />
              <span className="mt-3 block text-sm font-bold text-slate-900">{p.name}</span>
              <span className="text-xs text-slate-500">from {fmt(from(p.id))}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
