import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 px-4 py-10 text-center text-sm text-slate-600">
      <p className="text-base font-bold text-slate-900">SuccessVoucher</p>
      <p className="mt-2">
        <a href="https://wa.me/918604798160" target="_blank" rel="noreferrer" className="underline underline-offset-4">
          WhatsApp +91 86047 98160
        </a>
      </p>
      <p className="mx-auto mt-4 max-w-md">
        Exam and company names belong to their owners. Ask us about validity and refund terms before you pay.
      </p>
    </footer>
  );
}
