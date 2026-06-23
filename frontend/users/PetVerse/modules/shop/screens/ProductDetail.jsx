import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, ShoppingCart, Check, Info } from 'lucide-react';
import { addToCart, addToWishlist, removeFromWishlist } from '../../../store/shopSlice';
import RatingStars from '../../../shared/components/RatingStars';
import ProductCard from '../components/ProductCard';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { products, wishlist } = useSelector((state) => state.shop);
  const targetProduct = products.find((p) => p.id === id);

  const [qty, setQty] = useState(1);
  const [purchaseType, setPurchaseType] = useState('autoship'); // 'onetime' or 'autoship'

  if (!targetProduct) {
    return (
      <div className="p-6 text-center space-y-4 max-w-lg mx-auto">
        <h3 className="text-sm font-black text-text-dark">Product Not Found</h3>
        <button
          onClick={() => navigate('/shop')}
          className="py-2.5 px-4 bg-primary text-white rounded-xl text-xs font-bold cursor-pointer"
        >
          Back to Shop
        </button>
      </div>
    );
  }

  const isWishlisted = wishlist.some((item) => item.id === targetProduct.id);

  const handleWishlistToggle = () => {
    if (isWishlisted) {
      dispatch(removeFromWishlist(targetProduct.id));
    } else {
      dispatch(addToWishlist(targetProduct));
    }
  };

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        product: targetProduct,
        quantity: qty,
        autoship: purchaseType === 'autoship'
      })
    );
    alert(`${qty} x ${targetProduct.name} added to cart!`);
    navigate('/shop/cart');
  };

  // Filter similar products
  const similarProducts = products
    .filter((p) => p.category === targetProduct.category && p.id !== targetProduct.id)
    .slice(0, 4);

  const finalPrice = purchaseType === 'autoship' ? targetProduct.autoshipPrice : targetProduct.price;

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8">
      {/* Breadcrumb back navigation */}
      <div className="flex justify-between items-center">
        <button
          onClick={() => navigate('/shop')}
          className="flex items-center gap-2 text-xs font-bold text-text-muted hover:text-primary transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Shop
        </button>
        <span className="text-[10px] text-text-muted font-bold">Product ID: {targetProduct.id}</span>
      </div>

      {/* Main product configuration container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start bg-white p-6 rounded-3xl border border-pet-border/60 shadow-xs">
        {/* Left: Huge visual emoji mockup box */}
        <div className="space-y-4">
          <div className="h-80 rounded-2xl bg-pet-cream border border-pet-border/30 flex items-center justify-center text-8xl shadow-xs select-none">
            {targetProduct.image}
          </div>
          <div className="flex gap-2">
            <span className="flex-1 py-2 text-center text-[10px] font-black text-primary bg-pet-accent/40 rounded-lg">
              🌿 Premium Quality
            </span>
            <span className="flex-1 py-2 text-center text-[10px] font-black text-primary bg-pet-accent/40 rounded-lg">
              🐾 Vet Approved
            </span>
            <span className="flex-1 py-2 text-center text-[10px] font-black text-primary bg-pet-accent/40 rounded-lg">
              🛡️ Pure Nutrition
            </span>
          </div>
        </div>

        {/* Right: Controls, pricing options, description */}
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-black tracking-widest text-[#FF5C00] block">
              {targetProduct.brand}
            </span>
            <h2 className="text-lg md:text-xl font-extrabold text-text-dark leading-snug">
              {targetProduct.name}
            </h2>
            <div className="flex items-center gap-2 pt-1">
              <RatingStars rating={targetProduct.rating} size="w-3.5 h-3.5" />
              <span className="text-[10px] text-text-muted font-bold">
                {targetProduct.rating} Stars • {targetProduct.reviewsCount} reviews
              </span>
            </div>
          </div>

          <p className="text-xs text-text-muted font-medium leading-relaxed">
            {targetProduct.description}
          </p>

          {/* Size or weight detail */}
          <div className="text-xs font-bold text-text-dark bg-pet-pink/40 p-3 rounded-xl border border-pet-border/30 w-fit">
            Weight / Size: <span className="text-primary font-black ml-1">{targetProduct.size}</span>
          </div>

          {/* Purchase Option Cards (Chewy style) */}
          <div className="space-y-3">
            <h4 className="text-[10px] uppercase font-black tracking-wider text-text-muted">
              Select Purchase Program
            </h4>

            {/* Autoship option Card */}
            <div
              onClick={() => setPurchaseType('autoship')}
              className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex justify-between items-center ${
                purchaseType === 'autoship'
                  ? 'border-primary bg-pet-accent/30 shadow-xs'
                  : 'border-pet-border bg-white hover:border-text-muted'
              }`}
            >
              <div className="flex gap-3 items-center">
                <div
                  className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    purchaseType === 'autoship' ? 'border-primary text-primary' : 'border-gray-300'
                  }`}
                >
                  {purchaseType === 'autoship' && <div className="w-2 h-2 rounded-full bg-primary" />}
                </div>
                <div>
                  <span className="text-[10px] text-orange-600 font-black block tracking-wider">
                    AUTOSHIP & SAVE (-10%)
                  </span>
                  <p className="text-[11px] text-text-muted font-medium mt-0.5">
                    Save 35% on 1st order + 10% on future orders.
                  </p>
                </div>
              </div>
              <span className="text-sm font-black text-text-dark">₹{targetProduct.autoshipPrice}</span>
            </div>

            {/* One-time option Card */}
            <div
              onClick={() => setPurchaseType('onetime')}
              className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex justify-between items-center ${
                purchaseType === 'onetime'
                  ? 'border-primary bg-pet-accent/30 shadow-xs'
                  : 'border-pet-border bg-white hover:border-text-muted'
              }`}
            >
              <div className="flex gap-3 items-center">
                <div
                  className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    purchaseType === 'onetime' ? 'border-primary text-primary' : 'border-gray-300'
                  }`}
                >
                  {purchaseType === 'onetime' && <div className="w-2 h-2 rounded-full bg-primary" />}
                </div>
                <div>
                  <span className="text-[10px] text-text-dark font-black block">
                    One-time Purchase
                  </span>
                  <p className="text-[11px] text-text-muted font-medium mt-0.5">
                    Standard check-out price with no subscription.
                  </p>
                </div>
              </div>
              <span className="text-sm font-black text-text-muted">₹{targetProduct.price}</span>
            </div>
          </div>

          {/* Action Row: Quantity select & Buttons */}
          <div className="flex flex-wrap gap-4 items-center pt-3 border-t border-pet-border/30">
            <div className="flex items-center gap-1 bg-pet-cream border border-pet-border rounded-xl p-1 shrink-0">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="w-8 h-8 rounded-lg bg-white border border-pet-border flex items-center justify-center text-xs font-black cursor-pointer"
              >
                -
              </button>
              <span className="w-8 text-center text-xs font-black text-text-dark">{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                className="w-8 h-8 rounded-lg bg-white border border-pet-border flex items-center justify-center text-xs font-black cursor-pointer"
              >
                +
              </button>
            </div>

            {targetProduct.inStock ? (
              <button
                onClick={handleAddToCart}
                className="flex-1 py-3 bg-gradient-to-r from-orange-400 to-[#FF5C00] text-white hover:from-orange-500 hover:to-[#ff6719] rounded-xl text-xs font-black shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all duration-300"
              >
                <ShoppingCart className="w-4 h-4" /> Add to Cart (₹{finalPrice * qty})
              </button>
            ) : (
              <button
                disabled
                className="flex-1 py-3 bg-gray-100 border border-gray-200 text-gray-400 rounded-xl text-xs font-black"
              >
                Out of Stock
              </button>
            )}

            <button
              onClick={handleWishlistToggle}
              className="p-3 rounded-xl border border-pet-border hover:bg-red-50 text-text-muted hover:text-red-500 transition-all cursor-pointer bg-white"
            >
              <Heart
                className={`w-4 h-4 transition-colors ${
                  isWishlisted ? 'fill-red-500 text-red-500' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Product Features details */}
      <div className="bg-white p-6 rounded-3xl border border-pet-border/60 shadow-xs space-y-4">
        <h3 className="text-xs font-extrabold text-text-dark uppercase tracking-wider">
          Key Benefits & Features
        </h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-text-muted font-semibold leading-relaxed">
          {targetProduct.features.map((feat, idx) => (
            <li key={idx} className="flex gap-2 items-start bg-pet-cream/50 p-3 rounded-xl border border-pet-border/20">
              <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Similar products section */}
      {similarProducts.length > 0 && (
        <div className="space-y-6">
          <h3 className="text-xs font-extrabold tracking-tight text-text-dark uppercase">
            Recommended Products For Buddy
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {similarProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;