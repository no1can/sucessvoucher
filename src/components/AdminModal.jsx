import React, { useState } from 'react';
import { 
  X, 
  PlusCircle, 
  Package, 
  ShoppingCart, 
  Trash2, 
  Check, 
  Layers, 
  DollarSign,
  RotateCcw,
  ExternalLink,
  Phone
} from 'lucide-react';
import { PROVIDERS } from '../data/vouchers';

export default function AdminModal({ 
  isOpen, 
  onClose, 
  vouchers, 
  onAddVoucher, 
  onDeleteVoucher, 
  onResetVouchers,
  orders 
}) {
  const [activeTab, setActiveTab] = useState('orders'); // 'orders' | 'inventory' | 'add'
  const [newVoucher, setNewVoucher] = useState({
    provider: 'aws',
    title: '',
    code: '',
    level: 'Associate',
    originalPriceINR: 15000,
    salePriceINR: 7500,
    originalPriceUSD: 150,
    salePriceUSD: 80,
    discount: '50% OFF',
    validity: '8 Months Validity',
    region: 'Global (Worldwide)',
    testingPlatform: 'Pearson VUE',
    stock: 20,
    badge: 'Special Deal',
    retakeOption: 'Standard Voucher',
    description: 'Official voucher for scheduling the exam.',
    features: [
      'Official Pearson VUE voucher',
      'Instant delivery on WhatsApp',
      'Valid worldwide'
    ]
  });

  if (!isOpen) return null;

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!newVoucher.title || !newVoucher.code) {
      alert('Please fill in Voucher Title and Exam Code');
      return;
    }

    const created = {
      ...newVoucher,
      id: `custom-${Date.now()}`
    };

    onAddVoucher(created);
    alert(`Successfully added "${newVoucher.title}" to your inventory!`);
    setActiveTab('inventory');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="relative w-full max-w-4xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Admin Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center font-bold">
              <Package className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <span>Reseller Management Dashboard</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 font-mono">STORE OWNER</span>
              </h2>
              <p className="text-xs text-slate-500">Manage orders, stock, and voucher offerings</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-500 hover:text-slate-900 shadow-2xs transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-6 pt-4 border-b border-slate-200 bg-slate-50/50">
          <button
            onClick={() => setActiveTab('orders')}
            className={`pb-3 px-3 text-xs font-bold border-b-2 flex items-center gap-2 transition-all ${
              activeTab === 'orders'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>Customer Orders ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('inventory')}
            className={`pb-3 px-3 text-xs font-bold border-b-2 flex items-center gap-2 transition-all ${
              activeTab === 'inventory'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>Active Inventory ({vouchers.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('add')}
            className={`pb-3 px-3 text-xs font-bold border-b-2 flex items-center gap-2 transition-all ${
              activeTab === 'add'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Add New Voucher</span>
          </button>
        </div>

        {/* Tab Contents */}
        <div className="p-6 max-h-[65vh] overflow-y-auto">
          {/* TAB 1: Customer Orders */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">
                  Recent transactions placed by customers
                </span>
                <span className="text-xs text-blue-600 font-semibold">
                  Live updates synced with WhatsApp
                </span>
              </div>

              {orders.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">
                  No orders placed yet in this session. Try placing an order via WhatsApp Buy Now!
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.map((ord, idx) => (
                    <div 
                      key={idx}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-2 border-b border-slate-200">
                        <div>
                          <strong className="text-slate-900 font-mono text-sm">{ord.orderId}</strong>
                          <span className="text-slate-500 ml-2">({ord.date})</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold">
                            {ord.status}
                          </span>
                          <span className="font-extrabold text-slate-950">{ord.total}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
                        <div>
                          <span className="text-slate-500">Customer: </span>
                          <strong className="text-slate-900">{ord.customer.name}</strong>
                        </div>
                        <div>
                          <span className="text-slate-500">Email: </span>
                          <span>{ord.customer.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-slate-500">WhatsApp: </span>
                          <span className="text-emerald-700 font-medium">{ord.customer.phone}</span>
                          <a
                            href={`https://wa.me/${ord.customer.phone.replace(/[^0-9]/g, '')}?text=Hi%20${ord.customer.name},%20regarding%20your%20voucher%20order%20${ord.orderId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100"
                            title="Chat with customer on WhatsApp"
                          >
                            <Phone className="w-3 h-3" />
                          </a>
                        </div>
                        <div>
                          <span className="text-slate-500">Payment: </span>
                          <span className="font-semibold text-slate-900">{ord.paymentMethod}</span>
                        </div>
                      </div>

                      {/* Dispatched Voucher Codes */}
                      <div className="pt-2 border-t border-slate-200">
                        <div className="text-[11px] text-slate-500 mb-1">Generated Voucher Codes:</div>
                        <div className="flex flex-wrap gap-2">
                          {ord.voucherCodes?.map((vc, i) => (
                            <span 
                              key={i}
                              className="font-mono text-[11px] px-2 py-1 rounded bg-white border border-blue-200 text-blue-700 font-bold shadow-2xs"
                            >
                              {vc.exam}: {vc.voucherCode}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Inventory Management */}
          {activeTab === 'inventory' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">
                  Manage live prices, stock levels, and existing vouchers
                </span>
                <button
                  onClick={onResetVouchers}
                  className="px-2.5 py-1 text-xs rounded-lg bg-white text-slate-700 hover:text-rose-600 flex items-center gap-1 border border-slate-200 shadow-2xs transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset Default Catalog</span>
                </button>
              </div>

              <div className="space-y-2">
                {vouchers.map((v) => (
                  <div 
                    key={v.id}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4 text-xs"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-blue-700 uppercase text-[10px] px-1.5 py-0.5 rounded bg-blue-50 border border-blue-200">
                          {v.provider}
                        </span>
                        <h4 className="text-slate-900 font-semibold truncate">{v.title}</h4>
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        Code: <strong className="text-slate-800">{v.code}</strong> • {v.testingPlatform} • Stock: <strong className="text-amber-700">{v.stock}</strong>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 flex-shrink-0">
                      <div className="text-right">
                        <div className="font-bold text-slate-900">₹{v.salePriceINR.toLocaleString('en-IN')}</div>
                        <div className="text-[10px] text-slate-500">${v.salePriceUSD}</div>
                      </div>

                      <button
                        onClick={() => onDeleteVoucher(v.id)}
                        className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 border border-rose-200 transition-colors"
                        title="Delete voucher"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: Add New Voucher */}
          {activeTab === 'add' && (
            <form onSubmit={handleAddSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Provider *</label>
                  <select
                    value={newVoucher.provider}
                    onChange={(e) => setNewVoucher({ ...newVoucher, provider: e.target.value })}
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-500 shadow-2xs"
                  >
                    {PROVIDERS.slice(1).map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Exam Level</label>
                  <select
                    value={newVoucher.level}
                    onChange={(e) => setNewVoucher({ ...newVoucher, level: e.target.value })}
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-500 shadow-2xs"
                  >
                    <option value="Foundational">Foundational</option>
                    <option value="Associate">Associate</option>
                    <option value="Professional">Professional</option>
                    <option value="Specialty">Specialty</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Exam Title *</label>
                  <input
                    type="text"
                    required
                    value={newVoucher.title}
                    onChange={(e) => setNewVoucher({ ...newVoucher, title: e.target.value })}
                    placeholder="e.g. AWS Certified Machine Learning Specialty"
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 shadow-2xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Exam Code *</label>
                  <input
                    type="text"
                    required
                    value={newVoucher.code}
                    onChange={(e) => setNewVoucher({ ...newVoucher, code: e.target.value })}
                    placeholder="e.g. MLS-C01"
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 shadow-2xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Sale Price (₹ INR)</label>
                  <input
                    type="number"
                    value={newVoucher.salePriceINR}
                    onChange={(e) => setNewVoucher({ ...newVoucher, salePriceINR: Number(e.target.value) })}
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-slate-900 shadow-2xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Original (₹ INR)</label>
                  <input
                    type="number"
                    value={newVoucher.originalPriceINR}
                    onChange={(e) => setNewVoucher({ ...newVoucher, originalPriceINR: Number(e.target.value) })}
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-slate-900 shadow-2xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Sale Price ($ USD)</label>
                  <input
                    type="number"
                    value={newVoucher.salePriceUSD}
                    onChange={(e) => setNewVoucher({ ...newVoucher, salePriceUSD: Number(e.target.value) })}
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-slate-900 shadow-2xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Stock Quantity</label>
                  <input
                    type="number"
                    value={newVoucher.stock}
                    onChange={(e) => setNewVoucher({ ...newVoucher, stock: Number(e.target.value) })}
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-slate-900 shadow-2xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Testing Partner Portal</label>
                  <input
                    type="text"
                    value={newVoucher.testingPlatform}
                    onChange={(e) => setNewVoucher({ ...newVoucher, testingPlatform: e.target.value })}
                    placeholder="Pearson VUE or Kryterion Webassessor"
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-slate-900 shadow-2xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Retake Option Text</label>
                  <input
                    type="text"
                    value={newVoucher.retakeOption}
                    onChange={(e) => setNewVoucher({ ...newVoucher, retakeOption: e.target.value })}
                    placeholder="e.g. Free 1x Retake Included"
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-slate-900 shadow-2xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Voucher Description</label>
                <textarea
                  rows={2}
                  value={newVoucher.description}
                  onChange={(e) => setNewVoucher({ ...newVoucher, description: e.target.value })}
                  className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 shadow-2xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Publish Voucher to Store</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
