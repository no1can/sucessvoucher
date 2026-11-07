import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  LogIn,
  LogOut,
  Save,
  PlusCircle,
  Trash2,
  Edit3,
  X,
  Check,
  AlertTriangle,
  RefreshCw,
  Search,
  IndianRupee,
  DollarSign,
  Package,
  BarChart3,
  ChevronDown,
  ChevronRight,
  Eye,
  EyeOff,
  CheckCircle2,
  Layers
} from 'lucide-react';
import { INITIAL_VOUCHERS, PROVIDERS } from '../data/vouchers';

const ADMIN_PASSWORD = 'successvoucher@admin2024';
const STORAGE_KEY = 'sv_vouchers_v4';

const PROVIDER_COLORS = {
  aws: 'bg-amber-50 text-amber-800 border-amber-200',
  azure: 'bg-blue-50 text-blue-800 border-blue-200',
  salesforce: 'bg-sky-50 text-sky-800 border-sky-200',
  databricks: 'bg-rose-50 text-rose-800 border-rose-200',
  gcp: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  comptia: 'bg-red-50 text-red-800 border-red-200',
};

const calcDiscount = (original, sale) => {
  if (!original || !sale || original <= 0) return '';
  const pct = Math.round(((original - sale) / original) * 100);
  return `${pct}% OFF`;
};

export default function AdminPanel() {
  /* ─── Auth ─── */
  const [isLoggedIn, setIsLoggedIn] = useState(() =>
    sessionStorage.getItem('sv_admin_auth') === 'true'
  );
  const [pwInput, setPwInput] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [authError, setAuthError] = useState('');

  /* ─── Data ─── */
  const [vouchers, setVouchers] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_VOUCHERS;
    } catch { return INITIAL_VOUCHERS; }
  });

  /* ─── UI State ─── */
  const [filterProvider, setFilterProvider] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [saved, setSaved] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newVoucher, setNewVoucher] = useState({
    provider: 'aws', title: '', code: '', level: 'Associate',
    originalPriceINR: 15000, salePriceINR: 7500,
    originalPriceUSD: 180, salePriceUSD: 85,
    validity: '8 Months Validity', region: 'Global (Worldwide)',
    testingPlatform: 'Pearson VUE', stock: 20,
    badge: '', retakeOption: 'Free 1x Retake Guarantee Included',
    description: 'Official exam voucher.', popular: false,
    features: ['100% Genuine voucher', 'Instant WhatsApp delivery', 'Valid worldwide']
  });

  /* ─── Persist ─── */
  useEffect(() => {
    if (isLoggedIn) localStorage.setItem(STORAGE_KEY, JSON.stringify(vouchers));
  }, [vouchers, isLoggedIn]);

  /* ─── Filtered list ─── */
  const filtered = vouchers.filter(v => {
    const matchProv = filterProvider === 'all' || v.provider === filterProvider;
    const q = searchQuery.toLowerCase();
    const matchSearch = !q || v.title.toLowerCase().includes(q) || v.code.toLowerCase().includes(q);
    return matchProv && matchSearch;
  });

  /* ─── Counts ─── */
  const counts = { all: vouchers.length };
  PROVIDERS.slice(1).forEach(p => { counts[p.id] = vouchers.filter(v => v.provider === p.id).length; });

  /* ─── Auth handlers ─── */
  const handleLogin = (e) => {
    e.preventDefault();
    if (pwInput === ADMIN_PASSWORD) {
      sessionStorage.setItem('sv_admin_auth', 'true');
      setIsLoggedIn(true);
      setAuthError('');
    } else {
      setAuthError('Galat password! Dobara try karein.');
    }
  };
  const handleLogout = () => {
    sessionStorage.removeItem('sv_admin_auth');
    setIsLoggedIn(false);
  };

  /* ─── Edit handlers ─── */
  const startEdit = (v) => {
    setEditingId(v.id);
    setEditForm({ ...v });
  };
  const cancelEdit = () => { setEditingId(null); setEditForm({}); };
  const saveEdit = () => {
    const updated = {
      ...editForm,
      discount: calcDiscount(Number(editForm.originalPriceINR), Number(editForm.salePriceINR)),
      salePriceINR: Number(editForm.salePriceINR),
      originalPriceINR: Number(editForm.originalPriceINR),
      salePriceUSD: Number(editForm.salePriceUSD),
      originalPriceUSD: Number(editForm.originalPriceUSD),
      stock: Number(editForm.stock),
    };
    setVouchers(prev => prev.map(v => v.id === editingId ? updated : v));
    setEditingId(null);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  /* ─── Delete ─── */
  const handleDelete = (id) => {
    if (window.confirm('Yeh voucher hata dein?')) {
      setVouchers(prev => prev.filter(v => v.id !== id));
    }
  };

  /* ─── Add voucher ─── */
  const handleAdd = (e) => {
    e.preventDefault();
    if (!newVoucher.title || !newVoucher.code) {
      alert('Title aur Exam Code bharna zaroori hai!');
      return;
    }
    const created = {
      ...newVoucher,
      id: `custom-${Date.now()}`,
      discount: calcDiscount(Number(newVoucher.originalPriceINR), Number(newVoucher.salePriceINR)),
      salePriceINR: Number(newVoucher.salePriceINR),
      originalPriceINR: Number(newVoucher.originalPriceINR),
      salePriceUSD: Number(newVoucher.salePriceUSD),
      originalPriceUSD: Number(newVoucher.originalPriceUSD),
      stock: Number(newVoucher.stock),
    };
    setVouchers(prev => [created, ...prev]);
    setShowAddForm(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  /* ─── Reset ─── */
  const handleReset = () => {
    if (window.confirm('Sare vouchers original catalog par reset karein? Aapke saare changes hat jayenge.')) {
      setVouchers(INITIAL_VOUCHERS);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    }
  };

  /* ══════════════════════════════════════
     LOGIN SCREEN
  ══════════════════════════════════════ */
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-600 shadow-lg mb-4">
              <ShieldCheck className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900">Admin Panel</h1>
            <p className="text-sm text-slate-500 mt-1">SuccessVoucher — Price Manager</p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-7">
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Admin Password</label>
                <div className="relative">
                  <input
                    type={showPw ? 'text' : 'password'}
                    value={pwInput}
                    onChange={e => { setPwInput(e.target.value); setAuthError(''); }}
                    placeholder="Password daalo..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 pr-10"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(s => !s)}
                    className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-700"
                  >
                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {authError && (
                  <p className="mt-2 text-xs text-rose-600 font-medium flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" /> {authError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <LogIn className="w-4 h-4" />
                Admin Panel Kholein
              </button>
            </form>

            <div className="mt-5 p-3 bg-slate-50 rounded-xl border border-slate-200">
              <p className="text-[11px] text-slate-500 text-center">
                🔐 Yeh panel sirf aapke liye hai. Isme koi bhi customer nahi aa sakta.
              </p>
            </div>
          </div>

          <div className="text-center mt-5">
            <a href="/" className="text-xs text-slate-500 hover:text-blue-600 transition-colors">
              ← Website par wapas jaayein
            </a>
          </div>
        </div>
      </div>
    );
  }

  /* ══════════════════════════════════════
     MAIN ADMIN PANEL
  ══════════════════════════════════════ */
  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Top Bar ── */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-600 rounded-xl">
                <Package className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-base font-extrabold text-slate-900">SuccessVoucher Admin</h1>
                <p className="text-[11px] text-slate-500">Voucher Price Manager</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {saved && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold animate-scale-in">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Saved!
                </span>
              )}
              <a
                href="/"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold border border-slate-200 transition-all"
              >
                <Eye className="w-3.5 h-3.5" /> Website Dekhein
              </a>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold border border-rose-200 transition-all"
              >
                <LogOut className="w-3.5 h-3.5" /> Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">

        {/* ── Stats Bar ── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Total Vouchers', value: vouchers.length, icon: Package, color: 'text-blue-600 bg-blue-50' },
            { label: 'Providers', value: 6, icon: Layers, color: 'text-purple-600 bg-purple-50' },
            { label: 'Avg INR Price', value: `₹${Math.round(vouchers.reduce((s, v) => s + (v.salePriceINR || 0), 0) / vouchers.length).toLocaleString('en-IN')}`, icon: IndianRupee, color: 'text-emerald-600 bg-emerald-50' },
            { label: 'Avg USD Price', value: `$${Math.round(vouchers.reduce((s, v) => s + (v.salePriceUSD || 0), 0) / vouchers.length)}`, icon: DollarSign, color: 'text-amber-600 bg-amber-50' },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3 shadow-xs">
              <div className={`p-2 rounded-lg ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-lg font-extrabold text-slate-900">{stat.value}</div>
                <div className="text-[11px] text-slate-500 font-medium">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Controls ── */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">

            {/* Filter + Search */}
            <div className="flex items-center gap-2 flex-wrap">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Voucher search..."
                  className="pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 w-48"
                />
              </div>

              {/* Provider tabs */}
              <div className="flex items-center gap-1.5 flex-wrap">
                {[{ id: 'all', name: 'All' }, ...PROVIDERS.slice(1)].map(p => (
                  <button
                    key={p.id}
                    onClick={() => setFilterProvider(p.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                      filterProvider === p.id
                        ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {p.name} <span className="ml-1 opacity-70">({counts[p.id]})</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowAddForm(s => !s)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-all"
              >
                <PlusCircle className="w-4 h-4" />
                Naya Voucher
              </button>
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-white hover:bg-rose-50 text-rose-600 font-semibold text-xs border border-rose-200 transition-all"
                title="Reset to default catalog"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* ── Add New Voucher Form ── */}
        {showAddForm && (
          <div className="bg-white rounded-2xl border border-blue-200 shadow-sm p-6 animate-scale-in">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-blue-600" /> Naya Voucher Add Karein
              </h2>
              <button onClick={() => setShowAddForm(false)} className="text-slate-400 hover:text-slate-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAdd}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                {/* Provider */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Provider *</label>
                  <select value={newVoucher.provider} onChange={e => setNewVoucher(p => ({ ...p, provider: e.target.value }))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:border-blue-500">
                    {PROVIDERS.slice(1).map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
                {/* Level */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Level *</label>
                  <select value={newVoucher.level} onChange={e => setNewVoucher(p => ({ ...p, level: e.target.value }))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:border-blue-500">
                    <option>Foundational</option><option>Associate</option><option>Professional</option><option>Specialty</option>
                  </select>
                </div>
                {/* Platform */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Testing Platform</label>
                  <select value={newVoucher.testingPlatform} onChange={e => setNewVoucher(p => ({ ...p, testingPlatform: e.target.value }))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:border-blue-500">
                    <option>Pearson VUE</option><option>Kryterion / Webassessor</option>
                  </select>
                </div>
                {/* Title */}
                <div className="lg:col-span-2">
                  <label className="block font-bold text-slate-700 mb-1">Exam Title *</label>
                  <input type="text" required value={newVoucher.title} onChange={e => setNewVoucher(p => ({ ...p, title: e.target.value }))}
                    placeholder="e.g. AWS Certified Machine Learning – Specialty"
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:border-blue-500" />
                </div>
                {/* Code */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Exam Code *</label>
                  <input type="text" required value={newVoucher.code} onChange={e => setNewVoucher(p => ({ ...p, code: e.target.value.toUpperCase() }))}
                    placeholder="e.g. MLS-C01"
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-slate-900 focus:outline-none focus:border-blue-500" />
                </div>
                {/* INR Sale */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Sale Price (₹ INR) *</label>
                  <input type="number" required value={newVoucher.salePriceINR} onChange={e => setNewVoucher(p => ({ ...p, salePriceINR: e.target.value }))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:border-blue-500" />
                </div>
                {/* INR Original */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Original Price (₹ INR)</label>
                  <input type="number" value={newVoucher.originalPriceINR} onChange={e => setNewVoucher(p => ({ ...p, originalPriceINR: e.target.value }))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:border-blue-500" />
                </div>
                {/* USD Sale */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Sale Price ($ USD) *</label>
                  <input type="number" value={newVoucher.salePriceUSD} onChange={e => setNewVoucher(p => ({ ...p, salePriceUSD: e.target.value }))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:border-blue-500" />
                </div>
                {/* USD Original */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Original Price ($ USD)</label>
                  <input type="number" value={newVoucher.originalPriceUSD} onChange={e => setNewVoucher(p => ({ ...p, originalPriceUSD: e.target.value }))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:border-blue-500" />
                </div>
                {/* Stock */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Stock</label>
                  <input type="number" value={newVoucher.stock} onChange={e => setNewVoucher(p => ({ ...p, stock: e.target.value }))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:border-blue-500" />
                </div>
                {/* Validity */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Validity</label>
                  <input type="text" value={newVoucher.validity} onChange={e => setNewVoucher(p => ({ ...p, validity: e.target.value }))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:border-blue-500" />
                </div>
                {/* Retake */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Retake Option</label>
                  <input type="text" value={newVoucher.retakeOption} onChange={e => setNewVoucher(p => ({ ...p, retakeOption: e.target.value }))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:border-blue-500" />
                </div>
                {/* Badge */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Badge (optional)</label>
                  <input type="text" value={newVoucher.badge} onChange={e => setNewVoucher(p => ({ ...p, badge: e.target.value }))}
                    placeholder="e.g. Bestseller 🔥"
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:border-blue-500" />
                </div>
                {/* Description */}
                <div className="lg:col-span-3">
                  <label className="block font-bold text-slate-700 mb-1">Description</label>
                  <textarea rows={2} value={newVoucher.description} onChange={e => setNewVoucher(p => ({ ...p, description: e.target.value }))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:border-blue-500 resize-none" />
                </div>
              </div>
              <div className="mt-5 flex justify-end gap-2">
                <button type="button" onClick={() => setShowAddForm(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50">
                  Cancel
                </button>
                <button type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-all flex items-center gap-1.5">
                  <PlusCircle className="w-4 h-4" /> Voucher Add Karein
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ── Info banner ── */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 flex items-start gap-2 text-xs text-amber-900">
          <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
          <span>
            <strong>Kaise use karein:</strong> Kisi bhi row par <strong>✏️ Edit</strong> click karein → prices badlein → <strong>✅ Save</strong> karein. Changes turant website par live ho jaate hain. Discount % automatically calculate hoti hai.
          </span>
        </div>

        {/* ── Results header ── */}
        <div className="flex items-center justify-between">
          <p className="text-sm font-bold text-slate-700">
            {filtered.length} voucher{filtered.length !== 1 ? 's' : ''} dikha rahe hain
            {filterProvider !== 'all' && <span className="text-slate-500 font-normal"> ({PROVIDERS.find(p => p.id === filterProvider)?.name})</span>}
          </p>
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="text-xs text-blue-600 hover:underline">Clear search</button>
          )}
        </div>

        {/* ── Voucher Table ── */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          {/* Table Header */}
          <div className="hidden sm:grid sm:grid-cols-12 bg-slate-50 border-b border-slate-200 px-5 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            <div className="col-span-4">Voucher</div>
            <div className="col-span-2 text-right">Sale ₹ INR</div>
            <div className="col-span-2 text-right">Original ₹</div>
            <div className="col-span-1 text-center">Discount</div>
            <div className="col-span-1 text-center">$ USD</div>
            <div className="col-span-1 text-center">Stock</div>
            <div className="col-span-1 text-right">Actions</div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 text-slate-400">
              <Package className="w-10 h-10 mx-auto mb-3 opacity-40" />
              <p className="text-sm font-medium">Koi voucher nahi mila</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filtered.map(v => {
                const isEditing = editingId === v.id;
                const badgeClass = PROVIDER_COLORS[v.provider] || 'bg-slate-100 text-slate-700 border-slate-200';

                return (
                  <div key={v.id} className={`px-5 py-4 transition-colors ${isEditing ? 'bg-blue-50/50 ring-1 ring-inset ring-blue-200' : 'hover:bg-slate-50/60'}`}>

                    {/* ── VIEW ROW (not editing) ── */}
                    {!isEditing ? (
                      <div className="sm:grid sm:grid-cols-12 sm:items-center gap-3">
                        {/* Voucher Info */}
                        <div className="col-span-4 flex items-start gap-2 mb-2 sm:mb-0">
                          <span className={`flex-shrink-0 px-2 py-0.5 rounded text-[10px] font-black uppercase border tracking-wider ${badgeClass}`}>
                            {v.provider}
                          </span>
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-slate-900 leading-tight line-clamp-2">{v.title}</div>
                            <div className="text-[11px] text-slate-500 font-mono mt-0.5">{v.code} • {v.level}</div>
                          </div>
                        </div>

                        {/* Sale INR */}
                        <div className="col-span-2 text-right">
                          <span className="text-base font-black text-slate-950">₹{v.salePriceINR?.toLocaleString('en-IN')}</span>
                        </div>

                        {/* Original INR */}
                        <div className="col-span-2 text-right">
                          <span className="text-sm text-slate-400 line-through">₹{v.originalPriceINR?.toLocaleString('en-IN')}</span>
                        </div>

                        {/* Discount */}
                        <div className="col-span-1 text-center">
                          <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold">
                            {v.discount}
                          </span>
                        </div>

                        {/* USD */}
                        <div className="col-span-1 text-center">
                          <span className="text-sm font-bold text-slate-700">${v.salePriceUSD}</span>
                        </div>

                        {/* Stock */}
                        <div className="col-span-1 text-center">
                          <span className={`text-xs font-bold ${v.stock <= 5 ? 'text-rose-700' : 'text-slate-600'}`}>{v.stock}</span>
                        </div>

                        {/* Actions */}
                        <div className="col-span-1 flex items-center justify-end gap-1.5 mt-2 sm:mt-0">
                          <button
                            onClick={() => startEdit(v)}
                            className="p-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 transition-all"
                            title="Edit"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDelete(v.id)}
                            className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 transition-all"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* ── EDIT ROW ── */
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-extrabold text-blue-800 flex items-center gap-2">
                            <Edit3 className="w-4 h-4" /> Edit: {v.code}
                          </h3>
                          <div className="flex gap-2">
                            <button onClick={saveEdit}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-all">
                              <Check className="w-3.5 h-3.5" /> Save
                            </button>
                            <button onClick={cancelEdit}
                              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-semibold text-xs border border-slate-200">
                              <X className="w-3.5 h-3.5" /> Cancel
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                          {/* Title */}
                          <div className="lg:col-span-2">
                            <label className="block font-bold text-slate-700 mb-1">Exam Title</label>
                            <input type="text" value={editForm.title || ''} onChange={e => setEditForm(p => ({ ...p, title: e.target.value }))}
                              className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 font-medium" />
                          </div>
                          {/* Code */}
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">Exam Code</label>
                            <input type="text" value={editForm.code || ''} onChange={e => setEditForm(p => ({ ...p, code: e.target.value }))}
                              className="w-full p-2.5 rounded-xl border border-slate-300 bg-white font-mono text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
                          </div>
                          {/* Level */}
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">Level</label>
                            <select value={editForm.level || ''} onChange={e => setEditForm(p => ({ ...p, level: e.target.value }))}
                              className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-blue-500">
                              <option>Foundational</option><option>Associate</option><option>Professional</option><option>Specialty</option>
                            </select>
                          </div>

                          {/* ── Pricing Boxes ── */}
                          <div className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-white rounded-xl border border-blue-200">
                            <div>
                              <label className="block font-black text-blue-800 mb-1 text-[11px] uppercase tracking-wider">💰 Sale Price ₹ INR</label>
                              <input type="number" value={editForm.salePriceINR || ''} onChange={e => setEditForm(p => ({ ...p, salePriceINR: e.target.value }))}
                                className="w-full p-2.5 rounded-xl border-2 border-blue-400 bg-blue-50 text-blue-900 font-black text-base focus:outline-none focus:border-blue-600" />
                              <p className="text-[10px] text-blue-600 mt-1 font-semibold">
                                Discount: {calcDiscount(editForm.originalPriceINR, editForm.salePriceINR)}
                              </p>
                            </div>
                            <div>
                              <label className="block font-bold text-slate-700 mb-1 text-[11px] uppercase tracking-wider">Original ₹ INR</label>
                              <input type="number" value={editForm.originalPriceINR || ''} onChange={e => setEditForm(p => ({ ...p, originalPriceINR: e.target.value }))}
                                className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-bold text-sm focus:outline-none focus:border-blue-500" />
                            </div>
                            <div>
                              <label className="block font-black text-emerald-800 mb-1 text-[11px] uppercase tracking-wider">💵 Sale Price $ USD</label>
                              <input type="number" value={editForm.salePriceUSD || ''} onChange={e => setEditForm(p => ({ ...p, salePriceUSD: e.target.value }))}
                                className="w-full p-2.5 rounded-xl border-2 border-emerald-400 bg-emerald-50 text-emerald-900 font-black text-base focus:outline-none focus:border-emerald-600" />
                            </div>
                            <div>
                              <label className="block font-bold text-slate-700 mb-1 text-[11px] uppercase tracking-wider">Original $ USD</label>
                              <input type="number" value={editForm.originalPriceUSD || ''} onChange={e => setEditForm(p => ({ ...p, originalPriceUSD: e.target.value }))}
                                className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-bold text-sm focus:outline-none focus:border-blue-500" />
                            </div>
                          </div>

                          {/* Validity */}
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">Validity</label>
                            <input type="text" value={editForm.validity || ''} onChange={e => setEditForm(p => ({ ...p, validity: e.target.value }))}
                              className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-blue-500" />
                          </div>
                          {/* Stock */}
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">Stock</label>
                            <input type="number" value={editForm.stock || ''} onChange={e => setEditForm(p => ({ ...p, stock: e.target.value }))}
                              className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-blue-500" />
                          </div>
                          {/* Retake */}
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">Retake Option</label>
                            <input type="text" value={editForm.retakeOption || ''} onChange={e => setEditForm(p => ({ ...p, retakeOption: e.target.value }))}
                              className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-blue-500" />
                          </div>
                          {/* Badge */}
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">Badge</label>
                            <input type="text" value={editForm.badge || ''} onChange={e => setEditForm(p => ({ ...p, badge: e.target.value }))}
                              placeholder="Bestseller 🔥"
                              className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-blue-500" />
                          </div>
                          {/* Description */}
                          <div className="sm:col-span-2 lg:col-span-4">
                            <label className="block font-bold text-slate-700 mb-1">Description</label>
                            <textarea rows={2} value={editForm.description || ''} onChange={e => setEditForm(p => ({ ...p, description: e.target.value }))}
                              className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-blue-500 resize-none" />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center py-4 text-xs text-slate-400">
          SuccessVoucher Admin Panel • Data browser localStorage me save hota hai
        </div>
      </div>
    </div>
  );
}
