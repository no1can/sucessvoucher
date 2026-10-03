import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  Tag, 
  Check, 
  ShieldCheck,
  Zap,
  MessageCircle
} from 'lucide-react';

export default function CartDrawer({ 
  isOpen, 
  onClose, 
  cart, 
  onUpdateQuantity, 
  onRemoveItem, 
  onClearCart,
  onProceedCheckout, 
  currency,
  coupon,
  onApplyCoupon,
  couponDiscount
}) {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  if (!isOpen) return null;

  const isINR = currency === 'INR';

  // Calculate subtotal
  const subtotal = cart.reduce((acc, item) => {
    const price = isINR ? item.salePriceINR : item.salePriceUSD;
    return acc + price * item.quantity;
  }, 0);

  const discountAmount = coupon ? (coupon.type === 'percentage' ? (subtotal * coupon.value) / 100 : (isINR ? coupon.valueINR : coupon.valueUSD)) : 0;
  const finalTotal = Math.max(0, subtotal - discountAmount);

  const handleApplyCode = (e) => {
    e.preventDefault();
    setPromoError('');
    const code = promoInput.trim().toUpperCase();
    if (!code) return;

    if (code === 'PASS500' || code === 'EXAM500') {
      onApplyCoupon({
        code,
        type: 'fixed',
        valueINR: 500,
        valueUSD: 10,
        description: 'Flat ₹500 / $10 Flash Discount'
      });
      setPromoInput('');
    } else if (code === 'PASS10' || code === 'CERT10') {
      onApplyCoupon({
        code,
        type: 'percentage',
        value: 10,
        description: '10% Additional Certification Discount'
      });
      setPromoInput('');
    } else {
      setPromoError('Invalid coupon code. Try PASS500 or CERT10');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/75 backdrop-blur-sm transition-opacity">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/80">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-indigo-400" />
              <h2 className="text-lg font-bold text-white">Your Cart</h2>
              <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-semibold">
                {cart.reduce((sum, item) => sum + item.quantity, 0)} items
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-slate-800/80 flex items-center justify-center text-slate-500">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Your cart is empty</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs">
                    Browse our collection of AWS, Azure, Salesforce, Databricks, GCP & CompTIA vouchers to start saving.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold"
                >
                  Explore Vouchers
                </button>
              </div>
            ) : (
              cart.map((item) => {
                const itemPrice = isINR 
                  ? `₹${(item.salePriceINR * item.quantity).toLocaleString('en-IN')}` 
                  : `$${item.salePriceUSD * item.quantity}`;

                return (
                  <div 
                    key={item.id}
                    className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col gap-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wide">
                          {item.provider} • {item.code}
                        </span>
                        <h4 className="text-xs font-bold text-white line-clamp-1">
                          {item.title}
                        </h4>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          {item.testingPlatform} • {item.validity}
                        </div>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-slate-500 hover:text-rose-400 p-1 transition-colors"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-800/60">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg p-0.5">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold text-white px-2">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Total Item Price */}
                      <span className="text-sm font-extrabold text-white">
                        {itemPrice}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer & Checkout Area */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-slate-800 bg-slate-950 space-y-4">
              {/* Promo Code Input */}
              <form onSubmit={handleApplyCode} className="space-y-1.5">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Coupon (e.g. PASS500)"
                      className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white border border-slate-700"
                  >
                    Apply
                  </button>
                </div>
                {promoError && (
                  <p className="text-[11px] text-rose-400">{promoError}</p>
                )}
                {coupon && (
                  <div className="flex items-center justify-between text-xs bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2.5 py-1 rounded">
                    <span>Coupon <strong>{coupon.code}</strong> applied!</span>
                    <button
                      type="button"
                      onClick={() => onApplyCoupon(null)}
                      className="text-xs underline text-slate-400 hover:text-white"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </form>

              {/* Price Breakdown */}
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Subtotal</span>
                  <span className="text-slate-200">
                    {isINR ? `₹${subtotal.toLocaleString('en-IN')}` : `$${subtotal}`}
                  </span>
                </div>

                {coupon && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount ({coupon.code})</span>
                    <span>- {isINR ? `₹${discountAmount.toLocaleString('en-IN')}` : `$${discountAmount}`}</span>
                  </div>
                )}

                <div className="flex justify-between text-slate-400">
                  <span>Voucher Delivery & Service Fee</span>
                  <span className="text-emerald-400 font-semibold">FREE (WhatsApp/Email)</span>
                </div>

                <div className="pt-2 border-t border-slate-800 flex justify-between text-base font-extrabold text-white">
                  <span>Total Amount</span>
                  <span className="text-indigo-400">
                    {isINR ? `₹${finalTotal.toLocaleString('en-IN')}` : `$${finalTotal}`}
                  </span>
                </div>
              </div>

              {/* Order on WhatsApp Button */}
              <button
                onClick={() => {
                  const isINR = currency === 'INR';
                  const itemsList = cart.map((item) => {
                    const price = isINR 
                      ? `₹${(item.salePriceINR * item.quantity).toLocaleString('en-IN')}` 
                      : `$${item.salePriceUSD * item.quantity}`;
                    return `• *${item.title}* (${item.code}) x${item.quantity} = ${price}`;
                  }).join('\n');
                  const totalStr = isINR ? `₹${finalTotal.toLocaleString('en-IN')}` : `$${finalTotal}`;
                  const couponStr = coupon ? `\n• Coupon Applied: *${coupon.code}*` : '';
                  const message = encodeURIComponent(
                    `Hello SuccessVoucher! I want to order the vouchers in my cart:\n\n${itemsList}${couponStr}\n\n*Total Payable: ${totalStr}*\n\nPlease share payment details.`
                  );
                  window.open(`https://wa.me/918604798160?text=${message}`, '_blank');
                  onClose();
                }}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-600 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-sm shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-2 group transition-all active:scale-[0.99]"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Order on WhatsApp (+91 86047 98160)</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>100% Genuine Pearson VUE & Kryterion Guarantee</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
