import React from 'react';
import { 
  ShieldCheck, 
  Clock, 
  Check, 
  ShoppingBag, 
  ArrowRight, 
  Zap, 
  MessageCircle,
  Sparkles,
  Info,
  Flame,
  Award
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

  const whatsappMessage = encodeURIComponent(
    `Hi SuccessVoucher! I want to order the official ${voucher.title} (${voucher.code}) voucher at ${salePrice}. Is it in stock?`
  );

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950/95 border border-white/[0.08] hover:border-indigo-500/60 p-5 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/15 hover:-translate-y-1.5 backdrop-blur-xl">
      {/* Top Header & Badges */}
      <div>
        <div className="flex items-start justify-between gap-2 mb-3.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`px-2.5 py-1 rounded-md text-[11px] font-black uppercase tracking-wider border ${providerMeta.bgBadge || 'bg-slate-800 text-slate-300'}`}>
              {providerMeta.name || voucher.provider.toUpperCase()}
            </span>
            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-800/90 text-slate-300 font-semibold border border-white/[0.05]">
              {voucher.level}
            </span>
          </div>

          {voucher.badge && (
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30 flex items-center gap-1 shadow-sm">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>{voucher.badge}</span>
            </span>
          )}
        </div>

        {/* Voucher Title */}
        <h3 
          onClick={() => onViewDetails(voucher)}
          className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors cursor-pointer line-clamp-2 leading-snug"
          title={voucher.title}
        >
          {voucher.title}
        </h3>

        {/* Exam Code & Testing Portal */}
        <div className="mt-2 flex items-center gap-2 flex-wrap text-xs">
          <span className="font-mono px-2 py-0.5 rounded-md bg-indigo-950/70 text-indigo-300 font-bold border border-indigo-500/30">
            {voucher.code}
          </span>
          <span className="text-slate-400 font-medium">via {voucher.testingPlatform}</span>
        </div>

        {/* Retake & Validity Highlighting */}
        <div className="mt-3.5 p-2.5 rounded-xl bg-slate-950/60 border border-white/[0.05] space-y-1.5 text-xs">
          <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{voucher.retakeOption}</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-400 text-[11px]">
            <Clock className="w-3.5 h-3.5 flex-shrink-0 text-slate-500" />
            <span>{voucher.validity} • {voucher.region}</span>
          </div>
        </div>

        {/* Key Inclusions Preview */}
        <div className="mt-3.5 space-y-1">
          {voucher.features?.slice(0, 2).map((feat, idx) => (
            <div key={idx} className="flex items-start gap-1.5 text-[11px] text-slate-400">
              <Check className="w-3 h-3 text-indigo-400 flex-shrink-0 mt-0.5" />
              <span className="line-clamp-1">{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing & CTA Section */}
      <div className="mt-5 pt-4 border-t border-white/[0.08]">
        {/* Price and Stock Indicator */}
        <div className="flex items-baseline justify-between mb-3.5">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-white tracking-tight">
                {salePrice}
              </span>
              <span className="text-xs text-slate-500 line-through font-medium">
                {originalPrice}
              </span>
            </div>
            <div className="text-[11px] font-bold text-emerald-400 flex items-center gap-1">
              <span>Save {savings}</span>
              <span className="px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                {voucher.discount}
              </span>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20 font-bold inline-flex items-center gap-1">
              <Flame className="w-3 h-3 text-amber-400" />
              <span>{voucher.stock} left in stock</span>
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 mb-2">
          <button
            onClick={() => onBuyNow(voucher)}
            className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-1.5 active:scale-[0.98]"
          >
            <Zap className="w-3.5 h-3.5 fill-current text-amber-300" />
            <span>Buy Now</span>
          </button>

          <button
            onClick={() => onAddToCart(voucher)}
            className="w-full py-2.5 px-3 rounded-xl bg-slate-800/90 hover:bg-slate-750 text-slate-200 hover:text-white font-semibold text-xs border border-white/[0.08] hover:border-slate-600 transition-all flex items-center justify-center gap-1.5 active:scale-[0.98]"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-indigo-400" />
            <span>Add to Cart</span>
          </button>
        </div>

        {/* Footer Sub-links */}
        <div className="flex items-center justify-between pt-1 text-[11px]">
          <button
            onClick={() => onViewDetails(voucher)}
            className="text-slate-400 hover:text-indigo-300 font-medium flex items-center gap-1 transition-colors"
          >
            <Info className="w-3 h-3" />
            <span>How to Redeem</span>
          </button>

          <a
            href={`https://wa.me/918604798160?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1 transition-colors"
          >
            <MessageCircle className="w-3 h-3 fill-emerald-400" />
            <span>WhatsApp Buy</span>
          </a>
        </div>
      </div>
    </div>
  );
}
