import React from 'react';
import { 
  ShieldCheck, 
  Clock, 
  Check, 
  ShoppingBag, 
  MessageCircle, 
  Sparkles, 
  Info,
  CheckCircle2
} from 'lucide-react';
import { PROVIDERS } from '../data/vouchers';

export default function VoucherCard({ 
  voucher, 
  currency, 
  onAddToCart, 
  onBuyNow, 
  onViewDetails 
}) {
  const providerMeta = PROVIDERS.find(p => p.id === voucher.provider) || {};

  const isINR = currency === 'INR';
  const salePrice = isINR ? `₹${voucher.salePriceINR.toLocaleString('en-IN')}` : `$${voucher.salePriceUSD}`;
  const originalPrice = isINR ? `₹${voucher.originalPriceINR.toLocaleString('en-IN')}` : `$${voucher.originalPriceUSD}`;
  const savings = isINR 
    ? `₹${(voucher.originalPriceINR - voucher.salePriceINR).toLocaleString('en-IN')}` 
    : `$${voucher.originalPriceUSD - voucher.salePriceUSD}`;

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl bg-white border border-slate-200 hover:border-blue-400 p-5 transition-all duration-200 shadow-xs hover:shadow-lg hover:-translate-y-0.5">
      {/* Top Header & Badges */}
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wider border ${providerMeta.bgBadge || 'bg-slate-100 text-slate-700 border-slate-200'}`}>
              {providerMeta.name || voucher.provider.toUpperCase()}
            </span>
            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-semibold border border-slate-200">
              {voucher.level}
            </span>
          </div>

          {voucher.badge && (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200 flex items-center gap-1 shadow-2xs">
              <Sparkles className="w-3 h-3 text-amber-500" />
              <span>{voucher.badge}</span>
            </span>
          )}
        </div>

        {/* Voucher Title */}
        <h3 
          onClick={() => onViewDetails(voucher)}
          className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors cursor-pointer line-clamp-2 leading-snug"
          title={voucher.title}
        >
          {voucher.title}
        </h3>

        {/* Exam Code & Testing Platform */}
        <div className="mt-2.5 flex items-center gap-2 flex-wrap text-xs">
          <span className="font-mono px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-bold border border-blue-200">
            {voucher.code}
          </span>
          <span className="text-slate-500 font-medium">via {voucher.testingPlatform}</span>
        </div>

        {/* Retake & Validity Inclusions */}
        <div className="mt-3.5 p-3 rounded-xl bg-slate-50 border border-slate-200/90 space-y-1.5 text-xs">
          <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 flex-shrink-0 text-emerald-600" />
            <span>{voucher.retakeOption}</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
            <Clock className="w-3.5 h-3.5 flex-shrink-0 text-slate-400" />
            <span>{voucher.validity} • {voucher.region}</span>
          </div>
        </div>

        {/* Key Features Preview */}
        <div className="mt-3 space-y-1">
          {voucher.features?.slice(0, 2).map((feat, idx) => (
            <div key={idx} className="flex items-start gap-1.5 text-[11px] text-slate-600">
              <Check className="w-3 h-3 text-blue-600 flex-shrink-0 mt-0.5" />
              <span className="line-clamp-1">{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing & CTA Section */}
      <div className="mt-5 pt-4 border-t border-slate-100">
        {/* Price and Stock Indicator */}
        <div className="flex items-baseline justify-between mb-3.5">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-slate-950 tracking-tight">
                {salePrice}
              </span>
              <span className="text-xs text-slate-400 line-through font-medium">
                {originalPrice}
              </span>
            </div>
            <div className="text-[11px] font-bold text-emerald-700 flex items-center gap-1 mt-0.5">
              <span>Save {savings}</span>
              <span className="px-1.5 py-0.2 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                {voucher.discount}
              </span>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] text-slate-600 bg-slate-50 px-2 py-0.5 rounded-full border border-slate-200 font-medium inline-flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              <span>In Stock</span>
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 mb-2">
          {/* WhatsApp Direct Buy Button (Official WhatsApp Green) */}
          <button
            onClick={() => onBuyNow(voucher)}
            className="w-full py-2.5 px-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 font-bold text-xs shadow-xs transition-all flex items-center justify-center gap-1.5 active:scale-95"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-slate-950 text-slate-950" />
            <span>Buy on WhatsApp</span>
          </button>

          {/* Add to Cart Button */}
          <button
            onClick={() => onAddToCart(voucher)}
            className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 hover:text-slate-950 font-semibold text-xs border border-slate-200 transition-all flex items-center justify-center gap-1.5 active:scale-95"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-slate-600" />
            <span>Add to Cart</span>
          </button>
        </div>

        {/* Footer Sub-links */}
        <div className="flex items-center justify-between pt-1 text-[11px]">
          <button
            onClick={() => onViewDetails(voucher)}
            className="text-slate-500 hover:text-blue-600 font-medium flex items-center gap-1 transition-colors"
          >
            <Info className="w-3 h-3" />
            <span>How to Redeem</span>
          </button>

          <span className="text-slate-500 font-medium flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-emerald-600" />
            <span>100% Genuine</span>
          </span>
        </div>
      </div>
    </div>
  );
}
