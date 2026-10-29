import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProviderShowcase from './components/ProviderShowcase';
import ProviderFilter from './components/ProviderFilter';
import VoucherCard from './components/VoucherCard';
import VoucherModal from './components/VoucherModal';
import CartDrawer from './components/CartDrawer';
import ComparisonTable from './components/ComparisonTable';
import HowItWorks from './components/HowItWorks';
import ReviewsSection from './components/ReviewsSection';
import FAQSection from './components/FAQSection';
import VoucherValidatorModal from './components/VoucherValidatorModal';
import AdminModal from './components/AdminModal';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import { INITIAL_VOUCHERS, PROVIDERS } from './data/vouchers';
import { Sparkles, AlertCircle, ShoppingBag } from 'lucide-react';

export default function App() {
  // Load saved state or default
  const [vouchers, setVouchers] = useState(() => {
    try {
      const saved = localStorage.getItem('sv_vouchers_v4');
      return saved ? JSON.parse(saved) : INITIAL_VOUCHERS;
    } catch {
      return INITIAL_VOUCHERS;
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('sv_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('sv_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [currency, setCurrency] = useState('INR'); // 'INR' | 'USD'
  const [selectedProvider, setSelectedProvider] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals & Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedVoucherForModal, setSelectedVoucherForModal] = useState(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isValidatorOpen, setIsValidatorOpen] = useState(false);
  const [coupon, setCoupon] = useState(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('sv_vouchers_v4', JSON.stringify(vouchers));
  }, [vouchers]);

  useEffect(() => {
    localStorage.setItem('sv_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('sv_cart', JSON.stringify(cart));
  }, [cart]);

  // Cart operations
  const handleAddToCart = (voucher) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === voucher.id);
      if (existing) {
        return prev.map((item) =>
          item.id === voucher.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...voucher, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleBuyNow = (voucher) => {
    const isINR = currency === 'INR';
    const priceStr = isINR 
      ? `₹${(voucher.salePriceINR || voucher.priceINR).toLocaleString('en-IN')}` 
      : `$${voucher.salePriceUSD}`;
    const text = encodeURIComponent(
      `Hello SuccessVoucher! I want to buy the exam voucher:\n\n` +
      `📌 *Exam:* ${voucher.title}\n` +
      `🏷️ *Code:* ${voucher.code}\n` +
      `💰 *Price:* ${priceStr}\n` +
      `🛡️ *Package:* ${voucher.retakeOption || 'Standard Voucher'}\n` +
      `🌐 *Platform:* ${voucher.testingPlatform}\n\n` +
      `Please share payment details.`
    );
    window.open(`https://wa.me/918604798160?text=${text}`, '_blank');
  };

  const handleUpdateQuantity = (id, newQty) => {
    if (newQty <= 0) {
      handleRemoveFromCart(id);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
    setCoupon(null);
  };

  const handleOrderCompleted = (newOrder) => {
    setOrders((prev) => [newOrder, ...prev]);
  };

  // Admin inventory handlers
  const handleAddVoucher = (newVoucher) => {
    setVouchers((prev) => [newVoucher, ...prev]);
  };

  const handleDeleteVoucher = (id) => {
    if (confirm('Are you sure you want to remove this voucher?')) {
      setVouchers((prev) => prev.filter((v) => v.id !== id));
    }
  };

  const handleResetVouchers = () => {
    if (confirm('Reset voucher list to original catalog?')) {
      setVouchers(INITIAL_VOUCHERS);
    }
  };

  // Provider Navigation & Scroll Helpers
  const handleSelectProvider = (providerId) => {
    setSelectedProvider(providerId);
    setSearchQuery('');
    setSelectedLevel('all');
    setTimeout(() => {
      const catalog = document.getElementById('catalog-section');
      if (catalog) {
        catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  const handleSearchChange = (val) => {
    setSearchQuery(val);
    if (val.trim() && selectedProvider !== 'all') {
      setSelectedProvider('all');
    }
  };

  const handleSearchSubmit = (query) => {
    if (typeof query === 'string') {
      setSearchQuery(query);
    }
    setSelectedProvider('all');
    setTimeout(() => {
      const catalog = document.getElementById('catalog-section');
      if (catalog) {
        catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  // Provider voucher counts calculation
  const voucherCounts = useMemo(() => {
    const counts = { all: vouchers.length };
    PROVIDERS.slice(1).forEach((p) => {
      counts[p.id] = vouchers.filter((v) => v.provider === p.id).length;
    });
    return counts;
  }, [vouchers]);

  // Filtering & Sorting
  const filteredVouchers = useMemo(() => {
    return vouchers.filter((v) => {
      // Provider filter
      if (selectedProvider !== 'all' && v.provider !== selectedProvider) {
        return false;
      }
      // Level filter
      if (selectedLevel !== 'all' && v.level !== selectedLevel) {
        return false;
      }
      // Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesTitle = v.title.toLowerCase().includes(query);
        const matchesCode = v.code.toLowerCase().includes(query);
        const matchesProvider = v.provider.toLowerCase().includes(query);
        const matchesPlatform = v.testingPlatform?.toLowerCase().includes(query);
        if (!matchesTitle && !matchesCode && !matchesProvider && !matchesPlatform) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'popular') {
        return (b.popular ? 1 : 0) - (a.popular ? 1 : 0);
      }
      if (sortBy === 'discount') {
        const discountA = parseInt(a.discount) || 0;
        const discountB = parseInt(b.discount) || 0;
        return discountB - discountA;
      }
      if (sortBy === 'price-low') {
        const priceA = currency === 'INR' ? a.salePriceINR : a.salePriceUSD;
        const priceB = currency === 'INR' ? b.salePriceINR : b.salePriceUSD;
        return priceA - priceB;
      }
      if (sortBy === 'price-high') {
        const priceA = currency === 'INR' ? a.salePriceINR : a.salePriceUSD;
        const priceB = currency === 'INR' ? b.salePriceINR : b.salePriceUSD;
        return priceB - priceA;
      }
      return 0;
    });
  }, [vouchers, selectedProvider, selectedLevel, searchQuery, sortBy, currency]);

  const totalCartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col selection:bg-blue-600 selection:text-white">
      {/* Navigation Bar */}
      <Navbar
        cartCount={totalCartItemsCount}
        onOpenCart={() => setIsCartOpen(true)}
        currency={currency}
        onToggleCurrency={() => setCurrency(prev => prev === 'INR' ? 'USD' : 'INR')}
        selectedProvider={selectedProvider}
        onSelectProvider={handleSelectProvider}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenValidator={() => setIsValidatorOpen(true)}
      />

      {/* Hero Section */}
      <Hero
        searchQuery={searchQuery}
        setSearchQuery={handleSearchChange}
        onSearchSubmit={handleSearchSubmit}
        selectedProvider={selectedProvider}
        setSelectedProvider={handleSelectProvider}
        currency={currency}
        vouchers={vouchers}
        onBuyNow={handleBuyNow}
        onViewDetails={setSelectedVoucherForModal}
      />

      {/* Explore by Provider Showcase with Official Logos */}
      <ProviderShowcase
        onSelectProvider={handleSelectProvider}
        currency={currency}
        voucherCounts={voucherCounts}
      />

      {/* Main Store Catalog */}
      <main id="catalog-section" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 scroll-mt-20">
        {/* Filters and Tabs */}
        <ProviderFilter
          selectedProvider={selectedProvider}
          onSelectProvider={handleSelectProvider}
          selectedLevel={selectedLevel}
          onSelectLevel={(lvl) => {
            setSelectedLevel(lvl);
            setSearchQuery('');
          }}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          sortBy={sortBy}
          onSelectSort={setSortBy}
          voucherCounts={voucherCounts}
          totalVisible={filteredVouchers.length}
        />

        {/* Catalog Grid */}
        <div className="mt-8">
          {filteredVouchers.length === 0 ? (
            <div className="text-center py-16 px-4 rounded-2xl bg-slate-50 border border-slate-200">
              <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-900">No exam vouchers found</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                No vouchers match your current search "{searchQuery}" or selected filters. Try searching by exam code or reset your filters.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedProvider('all');
                  setSelectedLevel('all');
                }}
                className="mt-4 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-sm"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVouchers.map((voucher) => (
                <VoucherCard
                  key={voucher.id}
                  voucher={voucher}
                  currency={currency}
                  onAddToCart={handleAddToCart}
                  onBuyNow={handleBuyNow}
                  onViewDetails={(v) => setSelectedVoucherForModal(v)}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* How it works */}
      <HowItWorks />

      {/* Comparison table */}
      <ComparisonTable />

      {/* Real candidate reviews */}
      <ReviewsSection />

      {/* Frequently Asked Questions */}
      <FAQSection />

      {/* Footer */}
      <Footer onSelectProvider={handleSelectProvider} />

      {/* Modals & Slide-overs */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        currency={currency}
        coupon={coupon}
        onApplyCoupon={setCoupon}
      />

      <VoucherModal
        voucher={selectedVoucherForModal}
        onClose={() => setSelectedVoucherForModal(null)}
        currency={currency}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />

      <VoucherValidatorModal
        isOpen={isValidatorOpen}
        onClose={() => setIsValidatorOpen(false)}
      />

      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        vouchers={vouchers}
        onAddVoucher={handleAddVoucher}
        onDeleteVoucher={handleDeleteVoucher}
        onResetVouchers={handleResetVouchers}
        orders={orders}
      />

      {/* Floating WhatsApp Quick Consultation Widget */}
      <FloatingWhatsApp />
    </div>
  );
}
