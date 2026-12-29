import React from 'react';
import { PROVIDERS } from '../data/vouchers';

export default function VoucherCard({ voucher: v, currency, onAddToCart, onBuyNow, onViewDetails }) {
  const name = PROVIDERS.find(p => p.id === v.provider)?.name || v.provider;
  const inr = currency === 'INR';
  const fmt = n => inr ? `₹${n.toLocaleString('en-IN')}` : `$${n}`;
  const sale = inr ? v.salePriceINR : v.salePriceUSD;
  const original = inr ? v.originalPriceINR : v.originalPriceUSD;

  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-5">
      <p className="text-sm text-slate-500">{name}, {v.level}</p>
      <h3 className="mt-1 text-lg font-bold text-slate-900">{v.title}</h3>
      <p className="text-sm text-slate-500">{v.code}. Validity: {v.validity}</p>
      <div className="mt-auto pt-5">
        <p className="text-2xl font-bold text-slate-900">
          {fmt(sale)}
          {original > sale && <s className="ml-2 text-sm font-normal text-slate-400">{fmt(original)}</s>}
        </p>
        <button type="button" onClick={() => onBuyNow(v)} className="mt-3 w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700">
          Buy on WhatsApp
        </button>
        <div className="mt-3 flex justify-between text-sm font-semibold text-slate-600">
          <button type="button" onClick={() => onViewDetails(v)} className="py-1 underline underline-offset-4">Details</button>
          <button type="button" onClick={() => onAddToCart(v)} className="py-1 underline underline-offset-4">Add to cart</button>
        </div>
      </div>
    </article>
  );
}
