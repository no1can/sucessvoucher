import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  CheckCircle, 
  Copy, 
  QrCode, 
  CreditCard, 
  Globe, 
  MessageCircle, 
  Zap, 
  Sparkles,
  ArrowRight,
  Download,
  AlertCircle
} from 'lucide-react';

export default function CheckoutModal({ 
  isOpen, 
  onClose, 
  cart, 
  currency, 
  coupon, 
  onClearCart,
  onOrderCompleted
}) {
  const [step, setStep] = useState('details'); // 'details' | 'payment' | 'success'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    candidateId: '',
    notes: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('upi'); // 'upi' | 'card' | 'international' | 'whatsapp'
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);
  const [copiedCode, setCopiedCode] = useState(false);

  if (!isOpen) return null;

  const isINR = currency === 'INR';
  const subtotal = cart.reduce((acc, item) => {
    const price = isINR ? item.salePriceINR : item.salePriceUSD;
    return acc + price * item.quantity;
  }, 0);

  const discountAmount = coupon ? (coupon.type === 'percentage' ? (subtotal * coupon.value) / 100 : (isINR ? coupon.valueINR : coupon.valueUSD)) : 0;
  const finalTotal = Math.max(0, subtotal - discountAmount);
  const formattedTotal = isINR ? `₹${finalTotal.toLocaleString('en-IN')}` : `$${finalTotal}`;

  const handleDetailsSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      alert('Please fill all required fields (Name, Email, WhatsApp number).');
      return;
    }
    setStep('payment');
  };

  const handleCompletePayment = () => {
    setIsProcessing(true);

    setTimeout(() => {
      // Generate simulated voucher order details
      const randomOrderId = `SV-${Math.floor(100000 + Math.random() * 900000)}`;
      const generatedCodes = cart.map(item => ({
        exam: item.code,
        title: item.title,
        voucherCode: `VCH-${item.provider.toUpperCase()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
        testingPlatform: item.testingPlatform,
        validity: item.validity
      }));

      const newOrder = {
        orderId: randomOrderId,
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
        customer: formData,
        items: cart,
        total: formattedTotal,
        paymentMethod: paymentMethod.toUpperCase(),
        voucherCodes: generatedCodes,
        status: 'Delivered'
      };

      setCompletedOrder(newOrder);
      if (onOrderCompleted) {
        onOrderCompleted(newOrder);
      }
      onClearCart();
      setIsProcessing(false);
      setStep('success');
    }, 1500);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div 
        className="relative w-full max-w-xl bg-slate-900 border border-slate-700/90 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-950/80">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">
                {step === 'details' && 'Candidate Contact Information'}
                {step === 'payment' && 'Select Payment Method'}
                {step === 'success' && 'Order Confirmed & Voucher Generated!'}
              </h2>
              <p className="text-xs text-slate-400">
                {step === 'details' && 'Voucher code will be delivered to this WhatsApp & Email'}
                {step === 'payment' && `Total Payable: ${formattedTotal}`}
                {step === 'success' && `Order ID: ${completedOrder?.orderId}`}
              </p>
            </div>
          </div>

          {step !== 'success' && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* STEP 1: Candidate Details */}
        {step === 'details' && (
          <form onSubmit={handleDetailsSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Full Name (As on official ID / Exam profile) *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Satyam Sharma"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Email Address (For Code & Invoice) *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. satyam@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  WhatsApp Number (For Instant Dispatch) *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="e.g. +91 86047 98160"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Candidate ID / Pearson VUE ID (Optional)
              </label>
              <input
                type="text"
                value={formData.candidateId}
                onChange={(e) => setFormData({ ...formData, candidateId: e.target.value })}
                placeholder="Optional e.g. MS ID or AWS Account ID"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Order Items Preview */}
            <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-xs space-y-1.5">
              <div className="font-semibold text-slate-300">Items in Order:</div>
              {cart.map(item => (
                <div key={item.id} className="flex justify-between text-slate-400">
                  <span>{item.title} ({item.code}) × {item.quantity}</span>
                  <span className="text-white font-medium">
                    {isINR ? `₹${(item.salePriceINR * item.quantity).toLocaleString('en-IN')}` : `$${item.salePriceUSD * item.quantity}`}
                  </span>
                </div>
              ))}
              <div className="pt-2 border-t border-slate-800 flex justify-between font-bold text-white">
                <span>Total Amount:</span>
                <span className="text-indigo-400">{formattedTotal}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all"
            >
              <span>Continue to Payment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* STEP 2: Payment Options */}
        {step === 'payment' && (
          <div className="p-6 space-y-5">
            {/* Payment method selector */}
            <div className="space-y-2.5">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide">
                Choose Payment Method
              </label>

              {/* UPI Option */}
              <div 
                onClick={() => setPaymentMethod('upi')}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                  paymentMethod === 'upi'
                    ? 'bg-indigo-950/40 border-indigo-500 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                    <QrCode className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white flex items-center gap-1.5">
                      <span>UPI / QR Code (Google Pay, PhonePe, Paytm, BHIM)</span>
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-semibold">INSTANT</span>
                    </div>
                    <div className="text-[11px] text-slate-400">Zero transaction charges, automatic code generation</div>
                  </div>
                </div>
                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                  paymentMethod === 'upi' ? 'border-indigo-400 bg-indigo-500' : 'border-slate-600'
                }`}>
                  {paymentMethod === 'upi' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                </div>
              </div>

              {/* Card / Netbanking */}
              <div 
                onClick={() => setPaymentMethod('card')}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                  paymentMethod === 'card'
                    ? 'bg-indigo-950/40 border-indigo-500 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Credit Card / Debit Card / Net Banking</div>
                    <div className="text-[11px] text-slate-400">Visa, Mastercard, RuPay, Amex</div>
                  </div>
                </div>
                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                  paymentMethod === 'card' ? 'border-indigo-400 bg-indigo-500' : 'border-slate-600'
                }`}>
                  {paymentMethod === 'card' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                </div>
              </div>

              {/* International Payments */}
              <div 
                onClick={() => setPaymentMethod('international')}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                  paymentMethod === 'international'
                    ? 'bg-indigo-950/40 border-indigo-500 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">International (PayPal / Stripe / USDT)</div>
                    <div className="text-[11px] text-slate-400">For candidates booking outside India</div>
                  </div>
                </div>
                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                  paymentMethod === 'international' ? 'border-indigo-400 bg-indigo-500' : 'border-slate-600'
                }`}>
                  {paymentMethod === 'international' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                </div>
              </div>

              {/* WhatsApp Manual Pay */}
              <div 
                onClick={() => setPaymentMethod('whatsapp')}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                  paymentMethod === 'whatsapp'
                    ? 'bg-indigo-950/40 border-indigo-500 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Direct WhatsApp Assistance & Transfer</div>
                    <div className="text-[11px] text-slate-400">Chat directly with the reseller before payment</div>
                  </div>
                </div>
                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                  paymentMethod === 'whatsapp' ? 'border-indigo-400 bg-indigo-500' : 'border-slate-600'
                }`}>
                  {paymentMethod === 'whatsapp' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                </div>
              </div>
            </div>

            {/* Dynamic Payment Box Simulation */}
            {paymentMethod === 'upi' && (
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center space-y-3">
                <div className="inline-block p-3 bg-white rounded-xl shadow-lg">
                  {/* Mock QR SVG */}
                  <svg className="w-32 h-32 text-black" viewBox="0 0 100 100" fill="currentColor">
                    <rect x="0" y="0" width="30" height="30" />
                    <rect x="5" y="5" width="20" height="20" fill="white" />
                    <rect x="10" y="10" width="10" height="10" />
                    <rect x="70" y="0" width="30" height="30" />
                    <rect x="75" y="5" width="20" height="20" fill="white" />
                    <rect x="80" y="10" width="10" height="10" />
                    <rect x="0" y="70" width="30" height="30" />
                    <rect x="5" y="75" width="20" height="20" fill="white" />
                    <rect x="10" y="80" width="10" height="10" />
                    <rect x="40" y="10" width="10" height="10" />
                    <rect x="55" y="25" width="10" height="10" />
                    <rect x="40" y="40" width="20" height="20" />
                    <rect x="70" y="55" width="15" height="10" />
                    <rect x="40" y="70" width="15" height="20" />
                    <rect x="70" y="80" width="20" height="10" />
                  </svg>
                </div>
                <div className="text-xs text-slate-300">
                  Scan with any UPI App or Pay to UPI ID: <strong className="text-indigo-400 font-mono">successvoucher@icici</strong>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep('details')}
                className="py-3 px-4 rounded-xl bg-slate-800 text-slate-300 hover:text-white font-semibold text-xs"
              >
                Back
              </button>

              <button
                type="button"
                disabled={isProcessing}
                onClick={handleCompletePayment}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Verifying Payment & Allocating Voucher...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Confirm Payment ({formattedTotal})</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Order Completed & Voucher Code Generated */}
        {step === 'success' && completedOrder && (
          <div className="p-6 space-y-6 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border-2 border-emerald-500/40 animate-pulse">
              <CheckCircle className="w-9 h-9" />
            </div>

            <div>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
                Payment Successful • 100% Genuine
              </span>
              <h3 className="text-xl font-extrabold text-white mt-1">
                Your Exam Voucher is Ready!
              </h3>
              <p className="text-xs text-slate-300 mt-1 max-w-md mx-auto">
                We have also sent this official voucher code and redemption steps to <strong className="text-white">{completedOrder.customer.email}</strong> and WhatsApp <strong className="text-white">{completedOrder.customer.phone}</strong>.
              </p>
            </div>

            {/* Voucher Codes Box */}
            <div className="space-y-3 text-left">
              {completedOrder.voucherCodes.map((item, idx) => (
                <div 
                  key={idx}
                  className="p-4 rounded-xl bg-slate-950 border border-indigo-500/40 relative overflow-hidden"
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-bold text-indigo-400">{item.exam}</span>
                    <span className="text-slate-400">{item.testingPlatform}</span>
                  </div>
                  <div className="text-xs text-slate-300 font-semibold mb-2">
                    {item.title}
                  </div>

                  <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                    <span className="font-mono text-sm sm:text-base font-extrabold text-amber-300 tracking-wider">
                      {item.voucherCode}
                    </span>
                    <button
                      onClick={() => copyToClipboard(item.voucherCode)}
                      className="px-2.5 py-1 rounded bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1 transition-colors"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{copiedCode ? 'Copied!' : 'Copy Code'}</span>
                    </button>
                  </div>

                  <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Validity: {item.validity}</span>
                    <span className="text-emerald-400">Status: Active & Valid</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Next Step Instructions */}
            <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 text-left text-xs text-slate-300 space-y-1.5">
              <div className="font-bold text-white flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                How to apply right now:
              </div>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                Visit the official test scheduling portal, select your exam, proceed to checkout and enter the voucher code in the "Promo / Voucher" field. The amount will become ₹0 / $0!
              </p>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <a
                href={`https://wa.me/918604798160?text=Hi%20SuccessVoucher,%20my%20Order%20ID%20is%20${completedOrder.orderId}.%20Can%20you%20help%20me%20schedule%20the%20exam?`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-4 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600/30 text-xs font-bold flex items-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4 fill-emerald-400" />
                <span>Contact WhatsApp Support</span>
              </a>

              <button
                onClick={onClose}
                className="py-2.5 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
