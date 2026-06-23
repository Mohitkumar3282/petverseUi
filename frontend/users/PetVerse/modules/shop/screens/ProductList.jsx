import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, SlidersHorizontal, Check } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const ProductList = () => {
  const navigate = useNavigate();
  const { products } = useSelector((state) => state.shop);

  const [category, setCategory] = useState('All');
  const [sortOrder, setSortOrder] = useState('popular'); // popular, lowToHigh, highToLow, rating
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [search, setSearch] = useState('');

  // Extract unique brands
  const brands = ['All', ...new Set(products.map((p) => p.brand))];
  const categories = ['All', ...new Set(products.map((p) => p.category))];

  // Process filters
  let filtered = products.filter((p) => {
    const matchesCategory = category === 'All' || p.category === category;
    const matchesBrand = selectedBrand === 'All' || p.brand === selectedBrand;
    const matchesStock = !inStockOnly || p.inStock;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                          p.brand.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesBrand && matchesStock && matchesSearch;
  });

  // Process sorting
  if (sortOrder === 'lowToHigh') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortOrder === 'highToLow') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortOrder === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/shop')}
            className="p-2 rounded-xl border border-pet-border bg-white text-text-muted hover:bg-pet-sky hover:text-primary transition-all duration-300 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#FF5C00] block">
              CATALOG SEARCH
            </span>
            <h2 className="text-xl font-extrabold text-text-dark">PetVerse Shop</h2>
          </div>
        </div>

        {/* Global Search inside e-shop */}
        <div className="w-full sm:max-w-xs relative">
          <input
            type="text"
            placeholder="Search catalog..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-pet-border text-xs font-bold text-text-dark rounded-xl focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <Search className="w-4 h-4 text-text-muted absolute left-3 top-3" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Left Filter Panel */}
        <div className="bg-white p-5 rounded-3xl border border-pet-border/60 shadow-xs space-y-6">
          <div className="flex items-center gap-1.5 border-b border-pet-border pb-3">
            <SlidersHorizontal className="w-4 h-4 text-primary" />
            <h3 className="text-xs font-black uppercase text-text-dark">Filter & Sort</h3>
          </div>

          {/* Sort Order dropdown */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase text-text-muted">Sort By</label>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="w-full bg-pet-cream border border-pet-border text-xs font-bold text-text-dark rounded-xl p-2.5 focus:outline-none"
            >
              <option value="popular">Popularity</option>
              <option value="lowToHigh">Price: Low to High</option>
              <option value="highToLow">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          {/* Category List options */}
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-text-muted block">Category</label>
            <div className="space-y-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`w-full text-left py-1.5 px-3 rounded-lg text-xs font-bold transition-colors flex justify-between items-center ${
                    category === cat ? 'bg-pet-accent text-primary' : 'hover:bg-pet-cream text-text-dark'
                  }`}
                >
                  <span>{cat}</span>
                  {category === cat && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          </div>

          {/* Brand choices */}
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-text-muted block">Brand</label>
            <div className="space-y-1">
              {brands.map((b) => (
                <button
                  key={b}
                  onClick={() => setSelectedBrand(b)}
                  className={`w-full text-left py-1.5 px-3 rounded-lg text-xs font-bold transition-colors flex justify-between items-center ${
                    selectedBrand === b ? 'bg-pet-accent text-primary' : 'hover:bg-pet-cream text-text-dark'
                  }`}
                >
                  <span>{b}</span>
                  {selectedBrand === b && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          </div>

          {/* Stock Toggle */}
          <div className="flex items-center justify-between pt-3 border-t border-pet-border/30">
            <span className="text-xs font-bold text-text-dark">In Stock Only</span>
            <button
              onClick={() => setInStockOnly(!inStockOnly)}
              className={`w-10 h-6 rounded-full p-1 transition-all ${
                inStockOnly ? 'bg-primary' : 'bg-gray-200'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition-all transform ${
                  inStockOnly ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Right Catalog Grid */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex justify-between items-baseline text-xs font-bold text-text-muted">
            <span>Showing {filtered.length} products</span>
            <span>Tax calculated at Checkout</span>
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {filtered.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          ) : (
            <div className="py-16 bg-white rounded-3xl border border-pet-border/60 text-center space-y-4">
              <span className="text-4xl block">📦</span>
              <div>
                <h4 className="text-xs font-black text-text-dark">No Products Match Filters</h4>
                <p className="text-[10px] text-text-muted mt-1 font-medium">
                  Try adjusting the brands, price range, or categories in the left panel.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductList;