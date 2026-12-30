import React from 'react';
import { ShoppingBag } from 'lucide-react';

export default function Navbar({ cartCount, onOpenCart, currency, onToggleCurrency, onOpenValidator }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <a href="/" className="mr-auto"><img src="/logo.png" alt="SuccessVoucher" className="h-11 w-auto" /></a>
        <button type="button" onClick={onOpenValidator} className="hidden text-sm font-semibold text-slate-600 sm:block">Verify code</button>
        <button type="button" onClick={onToggleCurrency} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold">
          {currency === 'INR' ? '₹ INR' : '$ USD'}
        </button>
        <button type="button" onClick={onOpenCart} aria-label={`Cart, ${cartCount} items`} className="flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white">
          <ShoppingBag className="h-5 w-5" />{cartCount}
        </button>
      </div>
    </header>
  );
}
