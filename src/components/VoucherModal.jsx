import React from 'react';
import { 
  X, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  ExternalLink, 
  Zap, 
  ShoppingBag, 
  MessageCircle,
  HelpCircle,
  AlertTriangle
} from 'lucide-react';
import { PROVIDERS } from '../data/vouchers';

export default function VoucherModal({ 
  voucher, 
  onClose, 
  currency, 
  onAddToCart, 
  onBuyNow 
}) {
  if (!voucher) return null;

  const providerMeta = PROVIDERS.find(p => p.id === voucher.provider) || {};
  const isINR = currency === 'INR';
  const salePrice = isINR ? `₹${voucher.salePriceINR.toLocaleString('en-IN')}` : `$${voucher.salePriceUSD}`;
  const originalPrice = isINR ? `₹${voucher.originalPriceINR.toLocaleString('en-IN')}` : `$${voucher.originalPriceUSD}`;
  const savings = isINR 
    ? `₹${(voucher.originalPriceINR - voucher.salePriceINR).toLocaleString('en-IN')}` 
    : `$${voucher.originalPriceUSD - voucher.salePriceUSD}`;

  const whatsappMessage = encodeURIComponent(
    `Hi SuccessVoucher team, I want to buy/have questions about the ${voucher.title} (${voucher.code}) voucher.`
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-slate-200 bg-slate-50">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={`px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider border ${providerMeta.bgBadge || 'bg-slate-100 text-slate-700 border-slate-200'}`}>
                {providerMeta.name}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-white text-slate-700 font-medium border border-slate-200">
                {voucher.level} Exam
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold">
                {voucher.discount}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
              {voucher.title}
            </h2>
            <p className="text-xs font-mono text-blue-600 mt-1">
              Official Exam Code: {voucher.code} • Portal: {voucher.testingPlatform}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-500 hover:text-slate-900 shadow-2xs transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Price Overview Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div>
              <div className="text-xs text-slate-500 font-medium">Exclusive Reseller Price</div>
              <div className="flex items-baseline gap-3 mt-1">
                <span className="text-3xl font-extrabold text-slate-950">{salePrice}</span>
                <span className="text-sm text-slate-400 line-through">{originalPrice}</span>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Save {savings}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  onBuyNow(voucher);
                  onClose();
                }}
                className="py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 font-bold text-xs shadow-xs flex items-center gap-1.5 active:scale-95 transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-slate-950 text-slate-950" />
                <span>Buy on WhatsApp</span>
              </button>

              <button
                onClick={() => {
                  onAddToCart(voucher);
                  onClose();
                }}
                className="py-2.5 px-4 rounded-xl bg-white hover:bg-slate-100 text-slate-800 font-semibold text-xs border border-slate-200 shadow-2xs flex items-center gap-1.5 active:scale-95 transition-all"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-slate-600" />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
              About This Voucher
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              {voucher.description}
            </p>
          </div>

          {/* Features / Inclusions */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
              What Is Included In This Package
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {voucher.features?.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Step-by-Step Redemption Guide */}
          <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 space-y-3">
            <h4 className="text-sm font-bold text-blue-900 flex items-center gap-2">
              <ExternalLink className="w-4 h-4 text-blue-600" />
              How to Redeem on {voucher.testingPlatform}
            </h4>
            <ol className="list-decimal list-inside space-y-2 text-xs text-slate-700">
              <li>Log in to your official candidate portal (<strong className="text-slate-900">{voucher.testingPlatform}</strong>).</li>
              <li>Select exam <strong className="text-blue-700">{voucher.code}</strong> and choose your preferred date, time slot, and mode (Home Proctored or Test Center).</li>
              <li>At the final payment review screen, look for the field labeled <strong>"Promo Code / Voucher Code"</strong>.</li>
              <li>Paste the official voucher code provided by SuccessVoucher and click Apply.</li>
              <li>The balance will adjust to <strong>0.00</strong>. Complete the booking and receive your official confirmation!</li>
            </ol>
          </div>

          {/* Guarantee Box */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div className="text-xs text-slate-600">
              <strong className="text-slate-900 block font-semibold mb-0.5">100% Replacement or Refund Warranty</strong>
              All our codes are verified directly from authorized exam partner channels. In the unexpected event of a voucher error, our technical desk provides immediate replacement or full reimbursement.
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
          <a
            href={`https://wa.me/918604798160?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-emerald-700 font-semibold"
          >
            <MessageCircle className="w-4 h-4 fill-[#25D366] text-[#25D366]" />
            <span>Chat: +91 86047 98160</span>
          </a>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 shadow-2xs transition-colors"
            >
              Close
            </button>
            <a
              href={`https://wa.me/918604798160?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 font-bold text-xs shadow-xs inline-flex items-center gap-1.5 transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-slate-950 text-slate-950" />
              <span>Buy on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
