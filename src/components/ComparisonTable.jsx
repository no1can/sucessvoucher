import React from 'react';
import { Check, X, ShieldCheck, Zap, HeartHandshake } from 'lucide-react';

export default function ComparisonTable() {
  const comparisons = [
    {
      feature: 'Voucher Pricing',
      official: 'Full Retail Price ($150 - $404 / ₹14,200 - ₹36,500)',
      successVoucher: 'Reseller Discounted (₹2,500 - ₹15,000 / Up to 75% Off)',
      highlight: true
    },
    {
      feature: 'Platform Validity',
      official: 'Official Pearson VUE / Kryterion Webassessor',
      successVoucher: '100% Official Pearson VUE / Kryterion Webassessor',
      highlight: false
    },
    {
      feature: 'Free 1x Retake Guarantee',
      official: 'No ($100 - $200 extra charge for retakes)',
      successVoucher: 'Included Free on eligible exam vouchers',
      highlight: true
    },
    {
      feature: 'Delivery & Turnaround',
      official: 'Standard Checkout process',
      successVoucher: 'Instant 15-Minute WhatsApp & Email Code Transfer',
      highlight: true
    },
    {
      feature: 'Candidate Support Desk',
      official: 'Email Ticket (24 to 72 hours response time)',
      successVoucher: 'Direct 24/7 Human WhatsApp Helpline (~5 mins reply)',
      highlight: true
    },
    {
      feature: 'Payment Methods',
      official: 'Credit Card only with Forex markup',
      successVoucher: 'UPI (GPay, PhonePe, Paytm), Net Banking, Cards & Crypto',
      highlight: true
    }
  ];

  return (
    <section className="py-16 border-t border-white/[0.08] bg-slate-950/70 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            Why Buy From Us
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-3">
            Official Store vs SuccessVoucher
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            See how our authorized bulk procurement saves thousands of rupees without compromising on certification authenticity.
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.1] bg-slate-900/60 overflow-hidden backdrop-blur-xl shadow-2xl">
          <div className="grid grid-cols-12 p-4 sm:p-5 border-b border-white/[0.08] bg-slate-950/90 text-xs font-bold uppercase tracking-wider text-slate-400">
            <div className="col-span-5 sm:col-span-4">Feature / Guarantee</div>
            <div className="col-span-3 sm:col-span-4 text-center text-slate-400">Official Store</div>
            <div className="col-span-4 text-center text-indigo-400 flex items-center justify-center gap-1">
              <Zap className="w-3.5 h-3.5 fill-current text-amber-300" />
              <span>SuccessVoucher</span>
            </div>
          </div>

          <div className="divide-y divide-white/[0.05]">
            {comparisons.map((item, idx) => (
              <div 
                key={idx}
                className="grid grid-cols-12 p-4 sm:p-5 items-center text-xs sm:text-sm transition-colors hover:bg-white/[0.02]"
              >
                <div className="col-span-5 sm:col-span-4 font-semibold text-white">
                  {item.feature}
                </div>

                <div className="col-span-3 sm:col-span-4 text-center text-slate-400 text-xs sm:text-sm pr-2">
                  {item.official}
                </div>

                <div className="col-span-4 text-center font-bold text-emerald-400 flex items-center justify-center gap-1.5 text-xs sm:text-sm bg-emerald-500/[0.04] py-1.5 rounded-lg border border-emerald-500/20">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>{item.successVoucher}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
