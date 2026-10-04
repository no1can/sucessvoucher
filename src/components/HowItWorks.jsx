import React from 'react';
import { Search, MessageCircle, ShieldCheck } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      step: '01',
      title: 'Select Your Exam Voucher',
      desc: 'Browse our catalog of AWS, Azure, Salesforce, Databricks, GCP & CompTIA certifications. Pick standard or retake-guaranteed codes.',
      icon: Search,
      badge: 'Step 1'
    },
    {
      step: '02',
      title: 'Connect & Pay on WhatsApp',
      desc: 'Message our official desk on WhatsApp (+91 86047 98160) to confirm your exam code and pay securely via UPI (PhonePe, GPay, Paytm).',
      icon: MessageCircle,
      badge: 'Step 2'
    },
    {
      step: '03',
      title: 'Instant Voucher Delivery',
      desc: 'Receive your 100% genuine Pearson VUE / Webassessor voucher code directly on WhatsApp within 10-15 minutes with complete redemption guidance.',
      icon: ShieldCheck,
      badge: 'Step 3'
    }
  ];

  return (
    <section className="py-16 sm:py-20 border-b border-slate-800/80 bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
            Order Process
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-3">
            How SuccessVoucher Works
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Simple, direct, and zero hassle. Get your official Pearson VUE voucher in 3 easy steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="relative p-6 sm:p-7 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-mono font-bold text-slate-400 bg-slate-800 px-2.5 py-1 rounded-md border border-slate-700">
                      {item.badge}
                    </span>
                    <span className="text-3xl font-black text-slate-800">
                      {item.step}
                    </span>
                  </div>

                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
