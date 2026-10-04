import React from 'react';
import { 
  ShoppingBag, 
  Search, 
  MessageCircle, 
  CheckCircle2, 
  Sparkles,
  Sliders,
  ShieldCheck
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
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-[#080c14]/90 backdrop-blur-xl transition-all">
      {/* Top Announcement Guarantee Ticker */}
      <div className="bg-gradient-to-r from-amber-950/40 via-slate-900 to-amber-950/40 border-b border-amber-500/20 py-2 px-4 text-center">
        <div className="flex items-center justify-center gap-2 sm:gap-4 text-[11px] sm:text-xs font-semibold text-slate-200 flex-wrap">
          <span className="inline-flex items-center gap-1 bg-amber-400/15 text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-400/30 font-bold tracking-wide shadow-sm">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>ALL EXAM SUPPORT POSSIBLE • 100% PASSING GUARANTEE ELSE FREE VOUCHER</span>
          </span>
          <span className="hidden md:inline text-slate-400">
            • 15-Min Delivery on WhatsApp: <a href="https://wa.me/918604798160" className="text-emerald-400 hover:underline font-bold">+91 86047 98160</a>
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <a 
              href="#" 
              onClick={(e) => {
                e.preventDefault();
                onSelectProvider('all');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2 group transition-transform active:scale-95"
            >
              <div className="bg-white rounded-xl px-3 py-1.5 shadow-sm border border-slate-200/20 flex items-center justify-center">
                <img 
                  src="/logo.png" 
                  alt="Success Voucher Official Logo" 
                  className="h-9 sm:h-10 w-auto max-w-[190px] sm:max-w-[220px] object-contain" 
                />
              </div>
            </a>
          </div>

          {/* Clean Provider Navigation Tabs */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-800">
            {PROVIDERS.slice(1).map((p) => {
              const isActive = selectedProvider === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => onSelectProvider(p.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 flex items-center gap-1.5 ${
                    isActive 
                      ? 'bg-blue-600 text-white font-bold shadow-sm' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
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
            <div className="flex items-center bg-slate-900 p-0.5 rounded-xl border border-slate-800 text-xs font-bold">
              <button
                onClick={() => currency !== 'INR' && onToggleCurrency()}
                className={`px-2.5 py-1 rounded-lg transition-all ${
                  currency === 'INR' 
                    ? 'bg-blue-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                ₹ INR
              </button>
              <button
                onClick={() => currency !== 'USD' && onToggleCurrency()}
                className={`px-2.5 py-1 rounded-lg transition-all ${
                  currency === 'USD' 
                    ? 'bg-blue-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                $ USD
              </button>
            </div>

            {/* Quick Search Button */}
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
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-medium transition-all flex items-center gap-1.5"
              title="Search Vouchers"
            >
              <Search className="w-3.5 h-3.5 text-blue-400" />
              <span className="hidden md:inline text-[11px] font-semibold">Search</span>
            </button>

            {/* Verify Voucher Modal Trigger */}
            <button
              onClick={onOpenValidator}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-medium text-slate-300 hover:text-white hover:border-slate-700 transition-all shadow-sm"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Verify Code</span>
            </button>

            {/* Admin Management Button */}
            <button
              onClick={onOpenAdmin}
              className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900/60 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 text-xs font-medium transition-all"
              title="Open Admin Panel"
            >
              <Sliders className="w-3.5 h-3.5 text-slate-400" />
              <span>Admin</span>
            </button>

            {/* WhatsApp Direct Buy Header Button (Official WhatsApp Green) */}
            <a
              href="https://wa.me/918604798160?text=Hi%20SuccessVoucher!%20I%20want%20to%20inquire%20about%20discounted%20exam%20vouchers."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 font-bold text-xs transition-all shadow-sm active:scale-95"
            >
              <MessageCircle className="w-4 h-4 fill-slate-950 text-slate-950" />
              <span className="hidden sm:inline">WhatsApp Us</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 hover:border-slate-700 transition-all flex items-center justify-center active:scale-95"
              aria-label="View shopping cart"
            >
              <ShoppingBag className="w-4 h-4 text-slate-300" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center border border-slate-950 shadow-md">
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
