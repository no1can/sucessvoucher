import React, { useState } from 'react';
import { MessageCircle, X, Send, ShieldCheck, Zap } from 'lucide-react';

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);
  const [userMsg, setUserMsg] = useState('');

  const defaultPhone = '918604798160';

  const handleSend = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(
      userMsg || "Hi SuccessVoucher! I'm interested in buying exam certification vouchers. Please share available discounts."
    );
    window.open(`https://wa.me/${defaultPhone}?text=${text}`, '_blank');
    setIsOpen(false);
  };

  const quickPrompts = [
    'AWS Solutions Architect (SAA-C03) Voucher',
    'Azure AZ-104 Admin Voucher Discount',
    'CompTIA Security+ SY0-701 Voucher',
    'Salesforce Admin (ADM-201) Code',
    'Databricks Lakehouse Voucher with Retake'
  ];

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {/* Pop-up Quick Chat Box */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className="bg-emerald-600 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-lg">
                💬
              </div>
              <div>
                <h4 className="text-sm font-bold leading-tight">SuccessVoucher Desk</h4>
                <p className="text-[11px] text-emerald-100 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
                  Online • Replies in ~5 mins
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg bg-emerald-700/50 hover:bg-emerald-700 text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 bg-slate-950/90 text-xs space-y-3">
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 space-y-1">
              <p className="font-semibold text-white">Hey there! 👋</p>
              <p>Which exam certification are you preparing for? We offer up to 70% off genuine Pearson VUE & Webassessor vouchers.</p>
            </div>

            <div className="space-y-1.5">
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Quick Inquiries:</span>
              <div className="flex flex-wrap gap-1.5">
                {quickPrompts.slice(0, 3).map((prompt, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      const text = encodeURIComponent(`Hi! I want to buy ${prompt}. Please share discount price and validity.`);
                      window.open(`https://wa.me/${defaultPhone}?text=${text}`, '_blank');
                    }}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 text-left transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSend} className="pt-2 flex gap-2">
              <input
                type="text"
                value={userMsg}
                onChange={(e) => setUserMsg(e.target.value)}
                placeholder="Ask about price, retake, validity..."
                className="flex-1 px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold text-xs sm:text-sm shadow-xl shadow-emerald-500/30 hover:scale-105 transition-all group"
      >
        <MessageCircle className="w-5 h-5 fill-white" />
        <span className="hidden sm:inline">WhatsApp Instant Support</span>
        <span className="sm:hidden">WhatsApp</span>
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
        </span>
      </button>
    </div>
  );
}
