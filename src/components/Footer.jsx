import React from 'react';
import { ShieldCheck, Mail, Phone, MapPin, Heart } from 'lucide-react';
import { PROVIDERS } from '../data/vouchers';

export default function Footer({ onSelectProvider }) {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-600 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Brand & Bio */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img 
                src="/logo.png" 
                alt="Success Voucher" 
                className="h-8 w-auto object-contain" 
              />
            </div>
            <p className="text-slate-600 text-xs leading-relaxed">
              India & Global's premiere marketplace for authentic exam discount vouchers. Empowering cloud engineers, software developers, and IT students with affordable certification access.
            </p>
            <div className="pt-2 flex items-center gap-3 text-slate-700">
              <a href="mailto:support@successvoucher.com" className="hover:text-blue-600 transition-colors flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-blue-600" />
                <span>support@successvoucher.com</span>
              </a>
            </div>
          </div>

          {/* Col 2: Certification Providers */}
          <div>
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-3">
              Certifications
            </h4>
            <ul className="space-y-2">
              {PROVIDERS.slice(1).map((p) => (
                <li key={p.id}>
                  <button
                    onClick={() => {
                      onSelectProvider(p.id);
                      const catalog = document.getElementById('catalog-section');
                      if (catalog) {
                        catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      } else {
                        window.scrollTo({ top: 300, behavior: 'smooth' });
                      }
                    }}
                    className="hover:text-blue-600 transition-colors text-left text-slate-600"
                  >
                    {p.name} Exam Vouchers
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Why Choose Us */}
          <div>
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-3">
              Buyer Protection
            </h4>
            <ul className="space-y-2 text-slate-600">
              <li>✓ 100% Genuine Pearson VUE & Kryterion</li>
              <li>✓ 15-Minute WhatsApp Instant Delivery</li>
              <li>✓ Full Replacement Guarantee</li>
              <li>✓ Free Retake Guarantee on selected exams</li>
              <li>✓ Dedicated Exam Booking Assistance</li>
            </ul>
          </div>

          {/* Col 4: Support & Direct WhatsApp */}
          <div>
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-3">
              Direct Contact
            </h4>
            <div className="space-y-2.5 text-xs text-slate-600">
              <p>For bulk corporate orders or immediate exam inquiries:</p>
              <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">
                <div className="text-slate-900 font-semibold">WhatsApp Helpline:</div>
                <a href="https://wa.me/918604798160" target="_blank" rel="noopener noreferrer" className="text-emerald-700 font-bold font-mono hover:underline block text-sm">
                  +91 86047 98160
                </a>
                <div className="text-[10px] text-slate-500">Available Monday - Sunday, 24/7 Desk</div>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-12 pt-6 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>
            Disclaimer: SuccessVoucher is an independent voucher procurement & resale service. All trademarks, exam titles, and logos (AWS, Microsoft Azure, Salesforce, Databricks, Google Cloud, CompTIA) are properties of their respective owners.
          </p>
          <div className="flex-shrink-0">
            © {new Date().getFullYear()} SuccessVoucher. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
