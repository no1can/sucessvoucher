import React from 'react';
import { 
  ShieldCheck, 
  ShoppingBag, 
  Search, 
  MessageCircle, 
  CheckCircle, 
  Sparkles,
  Sliders,
  DollarSign,
  TrendingUp,
  Zap
} from 'lucide-react';
import { PROVIDERS } from '../data/vouchers';

export default function Navbar({ 
  cartCount, 
  onOpenCart, 
  currency, 
  onToggleCurrency, 
  onSelectProvider, 
  selectedProvider,
  onOpenAdmin,
  onOpenValidator
}) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-slate-950/85 backdrop-blur-2xl transition-all">
      {/* Top Ticker Notice */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-950 border-b border-indigo-500/20 py-1.5 px-4 text-center">
        <div className="flex items-center justify-center gap-2 sm:gap-4 text-[11px] sm:text-xs font-medium text-slate-200">
          <span className="flex items-center gap-1.5 bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30 text-[10px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            LIVE VERIFIED
          </span>
          <span className="hidden md:inline text-slate-300">
            Official Pearson VUE & Webassessor Certification Vouchers
          </span>
          <span className="text-amber-300 flex items-center gap-1 font-bold">
            <Sparkles className="w-3 h-3 text-amber-300 animate-spin" />
            Code: <span className="bg-amber-400/20 px-1.5 py-0.5 rounded text-amber-200 font-mono">PASS500</span> for Flat ₹500 / $10 Off
          </span>
          <span className="hidden lg:inline text-indigo-300 font-semibold">• 15-Min WhatsApp Delivery</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Logo with high-tech badge */}
          <div className="flex items-center gap-3">
            <a href="#" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-400 p-[1.5px] shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition-all duration-300">
                  <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-indigo-400 group-hover:text-cyan-300 transition-colors" />
                  </div>
                </div>
                <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-slate-950 rounded-full" />
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-heading font-extrabold text-xl tracking-tight text-white">
                    Success<span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-cyan-400 bg-clip-text text-transparent">Voucher</span>
                  </span>
                  <span className="text-[9px] px-1.5 py-0.2 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-bold uppercase tracking-wider">
                    PRO
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 font-medium tracking-wide -mt-0.5">
                  Authorized IT Certification Marketplace
                </span>
              </div>
            </a>
          </div>

          {/* Quick Providers Navigation Bar */}
          <nav className="hidden xl:flex items-center gap-1 bg-slate-900/60 p-1 rounded-xl border border-white/[0.06]">
            {PROVIDERS.slice(1).map((p) => {
              const isActive = selectedProvider === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => onSelectProvider(p.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                    isActive 
                      ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-600/30 font-bold' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                  }`}
                >
                  <span>{p.name}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Currency Switcher */}
            <div className="flex items-center bg-slate-900/80 p-0.5 rounded-xl border border-white/[0.08]">
              <button
                onClick={() => currency !== 'INR' && onToggleCurrency()}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  currency === 'INR' 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                ₹ INR
              </button>
              <button
                onClick={() => currency !== 'USD' && onToggleCurrency()}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  currency === 'USD' 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                $ USD
              </button>
            </div>

            {/* Verify Voucher Modal Trigger */}
            <button
              onClick={onOpenValidator}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900/80 border border-white/[0.08] text-xs font-medium text-slate-300 hover:text-indigo-300 hover:border-indigo-500/40 transition-all shadow-sm"
            >
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>Verify Exam</span>
            </button>

            {/* Admin Management Button */}
            <button
              onClick={onOpenAdmin}
              className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900/60 hover:bg-slate-800 text-slate-300 hover:text-white border border-white/[0.08] text-xs font-medium transition-all"
              title="Open Reseller Admin & Orders Panel"
            >
              <Sliders className="w-3.5 h-3.5 text-amber-400" />
              <span>Admin</span>
            </button>

            {/* WhatsApp Direct Buy Header Button */}
            <a
              href="https://wa.me/919876543210?text=Hi%20SuccessVoucher!%20I%20want%20to%20inquire%20about%20discounted%20exam%20vouchers."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-600/30 hover:border-emerald-500/50 text-xs font-bold transition-all shadow-sm group"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400 group-hover:scale-110 transition-transform" />
              <span>WhatsApp Desk</span>
            </a>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-600/30 hover:scale-105 active:scale-95 transition-all flex items-center justify-center"
              aria-label="View shopping cart"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-slate-950 shadow-md animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
