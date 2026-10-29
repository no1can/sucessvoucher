import React, { useState } from 'react';
import { X, CheckCircle, AlertCircle, ShieldCheck, Search, Sparkles } from 'lucide-react';
import { INITIAL_VOUCHERS } from '../data/vouchers';

export default function VoucherValidatorModal({ isOpen, onClose }) {
  const [examSearch, setExamSearch] = useState('');
  const [verificationResult, setVerificationResult] = useState(null);

  if (!isOpen) return null;

  const handleVerify = (e) => {
    e.preventDefault();
    if (!examSearch.trim()) return;

    const term = examSearch.trim().toLowerCase();
    const match = INITIAL_VOUCHERS.find(
      v => v.code.toLowerCase().includes(term) || v.title.toLowerCase().includes(term)
    );

    if (match) {
      setVerificationResult({
        found: true,
        voucher: match,
        message: `Success! Official ${match.testingPlatform} vouchers for ${match.title} (${match.code}) are active, verified in stock, and ready for instant WhatsApp delivery.`
      });
    } else {
      setVerificationResult({
        found: false,
        message: `We can arrange custom bulk vouchers for "${examSearch}". Please click WhatsApp below to inquire with our procurement desk.`
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="relative w-full max-w-lg bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
            <h3 className="text-base font-bold text-slate-900">
              Voucher & Exam Eligibility Checker
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg bg-white border border-slate-200 text-slate-500 hover:text-slate-900 shadow-2xs transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-xs text-slate-600">
            Check official Pearson VUE or Kryterion Webassessor voucher availability and discounts for any certification exam.
          </p>

          <form onSubmit={handleVerify} className="space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={examSearch}
                onChange={(e) => setExamSearch(e.target.value)}
                placeholder="Enter exam code or name (e.g. SAA-C03, AZ-104, SY0-701)"
                className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 shadow-2xs"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-xs transition-colors"
            >
              Check Availability & Partner Pricing
            </button>
          </form>

          {verificationResult && (
            <div className={`p-4 rounded-xl border text-xs space-y-2 ${
              verificationResult.found 
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
                : 'bg-amber-50 border-amber-200 text-amber-800'
            }`}>
              <div className="flex items-start gap-2">
                {verificationResult.found ? (
                  <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                )}
                <div>{verificationResult.message}</div>
              </div>

              {verificationResult.found && (
                <div className="pt-2 border-t border-emerald-200 text-slate-700 flex justify-between">
                  <span>Testing Portal: <strong>{verificationResult.voucher.testingPlatform}</strong></span>
                  <span>Discount: <strong className="text-emerald-700">{verificationResult.voucher.discount}</strong></span>
                </div>
              )}
            </div>
          )}

          <div className="pt-2 text-center">
            <a
              href="https://wa.me/918604798160?text=Hi%20SuccessVoucher,%20I%20want%20to%20verify%20a%20voucher%20code"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-emerald-700 font-semibold hover:underline inline-flex items-center gap-1"
            >
              Need to check an existing voucher code? Chat on WhatsApp (+91 86047 98160)
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
