import React from 'react';
import { Star, CheckCircle, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/vouchers';

export default function ReviewsSection() {
  return (
    <section className="py-16 border-t border-slate-800/80 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-1 text-amber-400 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400" />
            ))}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Trusted by 15,000+ Certified Cloud Engineers
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Read real feedback from software engineers, DevOps specialists, and security analysts who saved thousands on their exams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {TESTIMONIALS.map((item) => (
            <div 
              key={item.id}
              className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between hover:border-indigo-500/40 transition-all hover:shadow-xl hover:shadow-indigo-500/5"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex text-amber-400">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] text-slate-500">{item.date}</span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed italic mb-4">
                  "{item.text}"
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white flex items-center gap-1">
                    {item.name}
                    {item.verified && (
                      <CheckCircle className="w-3 h-3 text-emerald-400 fill-emerald-400/20" />
                    )}
                  </h4>
                  <p className="text-[11px] text-slate-400">{item.role}</p>
                  <p className="text-[10px] text-indigo-400 font-medium mt-0.5">{item.voucher}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
