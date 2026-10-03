import React from 'react';
import { Search, CreditCard, MessageSquareCode, ShieldCheck } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      step: '01',
      title: 'Select Your Exam Voucher',
      desc: 'Browse our catalog of AWS, Azure, Salesforce, Databricks, GCP & CompTIA certifications. Choose between standard or retake-guaranteed codes.',
      icon: Search,
      color: 'from-blue-500 to-indigo-600',
      badge: 'Step 1'
    },
    {
      step: '02',
      title: 'Pay Securely via UPI or Card',
      desc: 'Checkout instantly with your preferred payment method — UPI (GPay, PhonePe, Paytm), Debit/Credit Card, or International gateway.',
      icon: CreditCard,
      color: 'from-purple-500 to-pink-600',
      badge: 'Step 2'
    },
    {
      step: '03',
      title: 'Get Official Code on WhatsApp',
      desc: 'Within 10-20 minutes, your 100% genuine Pearson VUE / Webassessor voucher code is delivered to your WhatsApp and Email with redemption instructions.',
      icon: MessageSquareCode,
      color: 'from-emerald-500 to-teal-600',
      badge: 'Step 3'
    }
  ];

  return (
    <section className="py-16 border-t border-slate-800/80 bg-slate-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            Simple 3-Step Process
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-3">
            How SuccessVoucher Works
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            No complicated procedures. Get your official exam voucher delivered quickly and safely.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="relative rounded-2xl bg-slate-900/80 border border-slate-800 p-6 flex flex-col justify-between hover:border-slate-700 transition-all hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-lg`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-2xl font-black text-slate-800 font-heading">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center gap-1.5 text-xs text-indigo-400 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Guaranteed Official Code</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
