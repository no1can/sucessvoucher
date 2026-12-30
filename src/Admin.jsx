import React, { useState } from 'react';
import { INITIAL_VOUCHERS } from './data/vouchers';

const fields = [['salePriceINR', 'Sale ₹'], ['originalPriceINR', 'MRP ₹'], ['salePriceUSD', 'Sale $'], ['originalPriceUSD', 'MRP $']];

export default function Admin() {
  const [rows, setRows] = useState(() => INITIAL_VOUCHERS.map(v => ({ ...v })));
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');
  const change = (id, key, value) => setRows(rows.map(r => r.id === id ? { ...r, [key]: value } : r));

  const save = async () => {
    setStatus('Saving...');
    const prices = Object.fromEntries(rows.map(r => [r.id, Object.fromEntries(fields.map(([k]) => [k, Number(r[k])]))]));
    try {
      const res = await fetch('/api/prices', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password, prices }) });
      const data = await res.json();
      setStatus(res.ok ? 'Saved. The website updates in 2-3 minutes.' : data.error);
    } catch {
      setStatus('Could not save. Check your internet and try again.');
    }
  };

  return (
    <main className="mx-auto max-w-3xl p-4">
      <h1 className="text-2xl font-bold">Price manager</h1>
      {rows.map(r => (
        <fieldset key={r.id} className="mt-4 rounded-lg border border-slate-200 p-3">
          <legend className="px-1 text-sm font-semibold">{r.title} ({r.code})</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {fields.map(([k, label]) => (
              <label key={k} className="text-xs text-slate-500">{label}
                <input type="number" min="1" value={r[k]} onChange={e => change(r.id, k, e.target.value)} className="w-full rounded border border-slate-300 p-2 text-base text-slate-900" />
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <div className="sticky bottom-0 mt-4 flex flex-wrap items-center gap-2 border-t border-slate-200 bg-white py-3">
        <input type="password" aria-label="Admin password" placeholder="Admin password" value={password} onChange={e => setPassword(e.target.value)} className="min-w-0 flex-1 rounded border border-slate-300 p-2" />
        <button type="button" onClick={save} className="rounded bg-blue-600 px-4 py-2 font-semibold text-white">Save prices</button>
        <p role="status" className="w-full text-sm">{status}</p>
      </div>
    </main>
  );
}
