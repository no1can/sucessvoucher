import React, { useMemo } from 'react';
import { Search, MessageCircle } from 'lucide-react';

export default function Hero({ searchQuery, setSearchQuery, onSearchSubmit, currency, vouchers, onBuyNow, onViewDetails }) {
  const results = useMemo(() => {
    const q = searchQuery?.trim().toLowerCase();
    if (!q || !vouchers) return [];
    return vouchers
      .filter(v => [v.title, v.code, v.provider, v.level].some(f => f?.toLowerCase().includes(q)))
      .slice(0, 5);
  }, [searchQuery, vouchers]);

  const price = v => currency === 'USD' ? `$${v.salePriceUSD}` : `₹${v.salePriceINR?.toLocaleString('en-IN')}`;

  return (
    <section className="border-b border-slate-200 bg-white px-4 py-12 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Pay less for your certification exam
        </h1>
        <p className="mt-4 text-base text-slate-600 sm:text-lg">
          Vouchers for AWS, Azure, Google Cloud, Salesforce, Databricks and CompTIA. Order on WhatsApp and pay by UPI.
        </p>

        <form
          onSubmit={e => { e.preventDefault(); onSearchSubmit(searchQuery); }}
          className="mt-8 flex gap-2"
        >
          <label className="relative flex-1">
            <span className="sr-only">Search exams</span>
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Exam name or code"
              className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-3 text-base"
            />
          </label>
          <button type="submit" className="rounded-lg bg-blue-600 px-5 font-semibold text-white hover:bg-blue-700">
            Search
          </button>
        </form>

        {results.length > 0 && (
          <ul className="mt-2 divide-y divide-slate-100 rounded-lg border border-slate-200 text-left">
            {results.map(v => (
              <li key={v.id} className="flex items-center gap-3 p-3">
                <button type="button" onClick={() => onViewDetails(v)} className="min-w-0 flex-1 text-left">
                  <span className="block truncate text-sm font-semibold text-slate-900">{v.title}</span>
                  <span className="text-xs text-slate-500">{v.code}, {price(v)}</span>
                </button>
                <button type="button" onClick={() => onBuyNow(v)} className="rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white">
                  Buy
                </button>
              </li>
            ))}
          </ul>
        )}

        <a
          href="https://wa.me/918604798160"
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 font-semibold text-slate-700 underline underline-offset-4"
        >
          <MessageCircle className="h-5 w-5 text-[#25D366]" />
          Ask about an exam on WhatsApp
        </a>
      </div>
    </section>
  );
}
