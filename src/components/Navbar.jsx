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
          <span className="text-amber-300 flex items-center gap-1.5 font-bold">
            <Sparkles className="w-3 h-3 text-amber-300 animate-spin" />
            <span className="bg-amber-400/15 px-2 py-0.5 rounded-full border border-amber-400/30 text-amber-200">
              ALL EXAM SUPPORT POSSIBLE • 100% PASSING GUARANTEE ELSE FREE VOUCHER
            </span>
          </span>
          <span className="hidden lg:inline text-indigo-300 font-semibold">• 15-Min WhatsApp Delivery</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Official Brand Logo */}
          <div className="flex items-center gap-3">
            <a 
              href="#" 
              onClick={(e) => {
                e.preventDefault();
                onSelectProvider('all');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2 group"
            >
              <div className="bg-white px-3.5 py-1.5 rounded-2xl shadow-xl border border-white/20 group-hover:scale-105 transition-all duration-200 flex items-center justify-center">
                <img 
                  src="/logo.png" 
                  alt="Success Voucher Official Logo" 
                  className="h-10 sm:h-12 w-auto max-w-[200px] sm:max-w-[240px] object-contain" 
                />
              </div>
            </a>
          </div>

          {/* Quick Providers Navigation Bar */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-900/60 p-1 rounded-xl border border-white/[0.06]">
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

            {/* Quick Search Trigger */}
            <button
              onClick={() => {
                const searchEl = document.querySelector('input[type="text"]');
                if (searchEl) {
                  searchEl.focus();
                  searchEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                } else {
                  const catalog = document.getElementById('catalog-section');
                  if (catalog) catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-white/[0.08] text-xs font-medium transition-all flex items-center gap-1.5"
              title="Search Vouchers"
            >
              <Search className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden md:inline text-[11px] font-semibold">Search</span>
            </button>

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
              href="https://wa.me/918604798160?text=Hi%20SuccessVoucher!%20I%20want%20to%20inquire%20about%20discounted%20exam%20vouchers."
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
