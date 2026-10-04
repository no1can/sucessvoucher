import React from 'react';
import { Check, X, ShieldCheck } from 'lucide-react';

export default function ComparisonTable() {
  const comparisons = [
    {
      feature: 'Voucher Pricing',
      official: 'Full Retail Price ($150 - $404 / ₹14,200 - ₹36,500)',
      successVoucher: 'Reseller Discounted (₹2,500 - ₹15,000 / Up to 70% Off)',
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
      official: 'Standard slow receipt processing',
      successVoucher: 'Instant 15-Minute WhatsApp Code Delivery',
      highlight: true
    },
    {
      feature: 'Candidate Support Desk',
      official: 'Email Ticket (24 to 72 hours response time)',
      successVoucher: 'Direct 24/7 Human WhatsApp Support (+91 86047 98160)',
      highlight: true
    },
    {
      feature: 'Payment Methods',
      official: 'Credit Card only with Forex markup fees',
      successVoucher: 'Direct UPI (PhonePe, Google Pay, Paytm, BHIM) on WhatsApp',
      highlight: true
    }
  ];

  return (
    <section className="py-16 sm:py-20 border-b border-slate-800/80 bg-[#080c14]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
            Why Choose SuccessVoucher
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-3">
            Official Store vs. SuccessVoucher
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            See how our authorized bulk procurement saves thousands without compromising certification validity.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden shadow-xl">
          <div className="grid grid-cols-12 p-4 sm:p-5 border-b border-slate-800 bg-slate-950 text-xs font-bold uppercase tracking-wider text-slate-400">
            <div className="col-span-5 sm:col-span-4">Features & Inclusions</div>
            <div className="col-span-3 sm:col-span-4 text-center">Official Portal Store</div>
            <div className="col-span-4 text-right sm:text-center text-blue-400 font-extrabold flex items-center justify-end sm:justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-blue-400" />
              <span>SuccessVoucher</span>
            </div>
          </div>

          <div className="divide-y divide-slate-800/80">
            {comparisons.map((item, idx) => (
              <div 
                key={idx}
                className={`grid grid-cols-12 p-4 sm:p-5 text-xs sm:text-sm items-center transition-colors ${
                  idx % 2 === 0 ? 'bg-slate-900/60' : 'bg-slate-900/30'
                }`}
              >
                <div className="col-span-5 sm:col-span-4 font-bold text-white pr-2">
                  {item.feature}
                </div>

                <div className="col-span-3 sm:col-span-4 text-center text-slate-400 text-xs px-2">
                  {item.official}
                </div>

                <div className="col-span-4 text-right sm:text-center text-xs sm:text-sm font-bold text-emerald-400 pl-2">
                  <div className="inline-flex items-center gap-1.5 justify-end sm:justify-center">
                    <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>{item.successVoucher}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
