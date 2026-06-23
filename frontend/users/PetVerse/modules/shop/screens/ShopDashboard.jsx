import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, ShieldCheck, RefreshCw, Search } from 'lucide-react';
import CategoryBar from '../components/CategoryBar';
import ProductCard from '../components/ProductCard';

const ShopDashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { products } = useSelector((state) => state.shop);

  const [localCategory, setLocalCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const handleSelectCategory = (cat) => {
    setLocalCategory(cat);
  };

  // Filter products by search and category
  const filteredProducts = products.filter((p) => {
    const matchesCategory = localCategory === 'All' || p.category === localCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.brand.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      {/* Premium Chewy-Inspired Banner */}
      <div className="bg-primary/95 text-white rounded-3xl p-6 md:p-10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 border border-teal-700 shadow-md">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="space-y-4 max-w-xl text-center md:text-left z-10">
          <span className="bg-orange-500 text-white text-[9px] font-black tracking-widest px-3 py-1 rounded-full uppercase">
            AUTOSHIP & SAVE
          </span>
          <h2 className="text-xl md:text-3xl font-black leading-tight font-sans">
            Schedule Repeat Deliveries & Save 35% on Your First Order!
          </h2>
          <p className="text-xs text-teal-50 font-medium">
            Join millions of pet parents who save time and money. Schedule your pet's favorite food, treats, and prescriptions to deliver automatically.
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 text-[10px] font-bold text-teal-100">
            <span className="flex items-center gap-1">✨ No Fees, Cancel Anytime</span>
            <span className="flex items-center gap-1">🚚 Free Shipping &gt; ₹1500</span>
          </div>
        </div>
        <div className="flex flex-col items-center gap-2 z-10 min-w-[200px]">
          <button
            onClick={() => navigate('/shop/list')}
            className="w-full py-3.5 px-6 bg-gradient-to-r from-orange-400 to-[#FF5C00] text-white hover:from-orange-500 hover:to-[#ff6b18] rounded-xl text-xs font-black shadow-md flex items-center justify-center gap-1.5 cursor-pointer transition-all duration-300 transform hover:scale-102"
          >
            Browse E-Shop <ArrowRight className="w-4 h-4" />
          </button>
          <span className="text-[9px] text-teal-100 font-bold uppercase tracking-wider">
            ★ Used by 10,000+ Pet Parents
          </span>
        </div>
      </div>

      {/* Search and Category Filters */}
      <div className="space-y-4 bg-white p-5 rounded-3xl border border-pet-border/60 shadow-xs">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="w-full md:max-w-md relative">
            <input
              type="text"
              placeholder="Search foods, brands, supplements, accessories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-pet-cream border border-pet-border text-xs font-bold text-text-dark rounded-2xl focus:outline-none focus:ring-1 focus:ring-primary placeholder-text-muted/60"
            />
            <Search className="w-4 h-4 text-text-muted absolute left-4 top-3.5" />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => navigate('/shop/wishlist')}
              className="py-2.5 px-4 bg-white border border-pet-border text-text-muted hover:text-primary rounded-2xl text-xs font-bold transition-all cursor-pointer"
            >
              ❤️ Wishlist
            </button>
            <button
              onClick={() => navigate('/shop/cart')}
              className="py-2.5 px-4 bg-white border border-pet-border text-text-muted hover:text-primary rounded-2xl text-xs font-bold transition-all cursor-pointer"
            >
              🛒 View Cart
            </button>
            <button
              onClick={() => navigate('/shop/returns')}
              className="py-2.5 px-4 bg-white border border-pet-border text-text-muted hover:text-primary rounded-2xl text-xs font-bold transition-all cursor-pointer"
            >
              📦 Order History
            </button>
          </div>
        </div>

        <CategoryBar selected={localCategory} onSelect={handleSelectCategory} />
      </div>

      {/* Product Display Section */}
      <div className="space-y-6">
        <div className="flex justify-between items-baseline">
          <h3 className="text-sm font-extrabold tracking-tight text-text-dark uppercase">
            {localCategory === 'All' ? 'Featured Items' : `${localCategory} Catalog`} ({filteredProducts.length})
          </h3>
          <span className="text-[10px] font-bold text-text-muted">
            Chewy Premium Pet Store Assurance
          </span>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        ) : (
          <div className="py-12 bg-white rounded-3xl border border-pet-border/60 text-center space-y-4">
            <span className="text-4xl block">🔍</span>
            <div className="space-y-1">
              <h4 className="text-xs font-black text-text-dark">No Products Found</h4>
              <p className="text-[10px] text-text-muted font-medium">
                Try searching for other keywords or select a different category.
              </p>
            </div>
            <button
              onClick={() => { setSearchTerm(''); setLocalCategory('All'); }}
              className="py-2 px-4 bg-primary text-white rounded-xl text-[10px] font-black cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Assurance and Trust Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-pet-accent/30 p-6 rounded-3xl border border-pet-border/40">
        <div className="flex gap-3 items-start">
          <div className="w-10 h-10 rounded-2xl bg-teal-50 text-primary flex items-center justify-center text-lg border border-teal-100 shrink-0">
            🚚
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-text-dark">Express Deliveries</h4>
            <p className="text-[10px] text-text-muted mt-0.5 font-medium leading-relaxed">
              Same-day dispatch for subscriptions and orders placed before 12 PM.
            </p>
          </div>
        </div>
        <div className="flex gap-3 items-start">
          <div className="w-10 h-10 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center text-lg border border-orange-100 shrink-0">
            🛡️
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-text-dark">Vet Verified Health Items</h4>
            <p className="text-[10px] text-text-muted mt-0.5 font-medium leading-relaxed">
              All therapeutic supplements and foods are curated by our clinical veterinarians.
            </p>
          </div>
        </div>
        <div className="flex gap-3 items-start">
          <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-lg border border-blue-100 shrink-0">
            🔄
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-text-dark">Hassle-free 30 Day Returns</h4>
            <p className="text-[10px] text-text-muted mt-0.5 font-medium leading-relaxed">
              Pet didn't like the taste? Get replacement or full refunds with no questions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopDashboard;