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
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md transition-all shadow-xs">
      {/* Top Announcement Guarantee Ticker */}
      <div className="bg-amber-50/90 border-b border-amber-200/70 py-1.5 px-4 text-center">
        <div className="flex items-center justify-center gap-2 sm:gap-4 text-[11px] sm:text-xs font-semibold text-amber-900 flex-wrap">
          <span className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full border border-amber-300 font-bold tracking-wide">
            <Sparkles className="w-3 h-3 text-amber-600" />
            <span>ALL EXAM SUPPORT POSSIBLE • 100% PASSING GUARANTEE ELSE FREE VOUCHER</span>
          </span>
          <span className="hidden md:inline text-slate-600">
            • Instant WhatsApp Delivery: <a href="https://wa.me/918604798160" className="text-emerald-700 hover:underline font-bold">+91 86047 98160</a>
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Brand Logo - Seamless on clean white background */}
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
              <img 
                src="/logo.png" 
                alt="Success Voucher Official Logo" 
                className="h-9 sm:h-11 w-auto max-w-[190px] sm:max-w-[230px] object-contain" 
              />
            </a>
          </div>

          {/* Clean Provider Navigation Tabs */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/90 p-1 rounded-xl border border-slate-200">
            {PROVIDERS.slice(1).map((p) => {
              const isActive = selectedProvider === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => onSelectProvider(p.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 flex items-center gap-1.5 ${
                    isActive 
                      ? 'bg-blue-600 text-white font-bold shadow-xs' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white'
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
            <div className="flex items-center bg-slate-100 p-0.5 rounded-xl border border-slate-200 text-xs font-bold">
              <button
                onClick={() => currency !== 'INR' && onToggleCurrency()}
                className={`px-2.5 py-1 rounded-lg transition-all ${
                  currency === 'INR' 
                    ? 'bg-white text-slate-900 shadow-xs' 
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                ₹ INR
              </button>
              <button
                onClick={() => currency !== 'USD' && onToggleCurrency()}
                className={`px-2.5 py-1 rounded-lg transition-all ${
                  currency === 'USD' 
                    ? 'bg-white text-slate-900 shadow-xs' 
                    : 'text-slate-500 hover:text-slate-900'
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
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 text-xs font-medium transition-all flex items-center gap-1.5"
              title="Search Vouchers"
            >
              <Search className="w-3.5 h-3.5 text-blue-600" />
              <span className="hidden md:inline text-[11px] font-semibold">Search</span>
            </button>

            {/* Verify Voucher Modal Trigger */}
            <button
              onClick={onOpenValidator}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 text-xs font-medium transition-all shadow-xs"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Verify Code</span>
            </button>

            {/* Admin Management Button */}
            <button
              onClick={onOpenAdmin}
              className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 border border-slate-200 text-xs font-medium transition-all"
              title="Open Admin Panel"
            >
              <Sliders className="w-3.5 h-3.5 text-slate-500" />
              <span>Admin</span>
            </button>

            {/* WhatsApp Direct Buy Header Button (Official WhatsApp Green) */}
            <a
              href="https://wa.me/918604798160?text=Hi%20SuccessVoucher!%20I%20want%20to%20inquire%20about%20discounted%20exam%20vouchers."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 font-bold text-xs transition-all shadow-xs active:scale-95"
            >
              <MessageCircle className="w-4 h-4 fill-slate-950 text-slate-950" />
              <span className="hidden sm:inline">WhatsApp Us</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 transition-all flex items-center justify-center active:scale-95"
              aria-label="View shopping cart"
            >
              <ShoppingBag className="w-4 h-4 text-slate-700" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-[10px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-xs">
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
