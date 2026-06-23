import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Heart, ShoppingCart } from 'lucide-react';
import { addToCart, addToWishlist, removeFromWishlist } from '../../../store/shopSlice';
import RatingStars from '../../../shared/components/RatingStars';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.shop.wishlist);
  const isWishlisted = wishlist.some((item) => item.id === product.id);

  const handleWishlistToggle = (e) => {
    e.stopPropagation();
    if (isWishlisted) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(addToWishlist(product));
    }
  };

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    dispatch(addToCart({ product, quantity: 1, autoship: false }));
    alert(`${product.name} added to cart!`);
  };

  return (
    <div
      onClick={() => navigate(`/shop/product/${product.id}`)}
      className="bg-pet-pink rounded-3xl p-4 border border-pet-border/60 hover:border-text-muted hover:shadow-xs transition-all duration-300 flex flex-col justify-between cursor-pointer group relative h-[380px]"
    >
      {/* Wishlist Button */}
      <button
        onClick={handleWishlistToggle}
        className="absolute top-3 right-3 p-2 bg-white/80 hover:bg-white rounded-full border border-pet-border shadow-xs transition-colors cursor-pointer z-10"
      >
        <Heart
          className={`w-4 h-4 transition-colors ${
            isWishlisted ? 'fill-red-500 text-red-500' : 'text-text-muted hover:text-red-500'
          }`}
        />
      </button>

      {/* Product Image & Meta */}
      <div className="space-y-3">
        <div className="h-32 bg-white rounded-2xl border border-pet-border/30 flex items-center justify-center text-5xl group-hover:scale-105 transition-transform duration-300 select-none">
          {product.image}
        </div>

        <div className="space-y-1">
          <span className="text-[9px] uppercase font-black tracking-wider text-text-muted">
            {product.brand}
          </span>
          <h4 className="text-xs font-black text-text-dark leading-snug line-clamp-2 min-h-[32px]">
            {product.name}
          </h4>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <RatingStars rating={product.rating} size="w-3 h-3" />
          <span className="text-[9px] text-text-muted font-bold">({product.reviewsCount})</span>
        </div>
      </div>

      {/* Pricing and Action */}
      <div className="space-y-3 pt-3 border-t border-pet-border/30">
        <div className="space-y-1">
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm font-black text-text-dark">₹{product.price}</span>
            {product.autoshipPrice && (
              <span className="text-[9px] text-text-muted line-through">₹{product.price + 200}</span>
            )}
          </div>
          {product.autoshipPrice && (
            <div className="flex items-center gap-1 text-[9px] font-black text-orange-600 bg-orange-50 border border-orange-200 px-1.5 py-0.5 rounded-md w-fit">
              <span>Autoship:</span>
              <span>₹{product.autoshipPrice}</span>
              <span className="text-[8px] font-extrabold text-orange-700 font-sans ml-0.5">(-10%)</span>
            </div>
          )}
        </div>

        {product.inStock ? (
          <button
            onClick={handleQuickAdd}
            className="w-full py-2 bg-primary hover:bg-primary-dark text-white rounded-xl text-[10px] font-black flex items-center justify-center gap-1 transition-all cursor-pointer shadow-xs"
          >
            <ShoppingCart className="w-3.5 h-3.5" /> Add to Cart
          </button>
        ) : (
          <div className="w-full py-2 bg-gray-100 border border-gray-200 text-gray-400 text-center rounded-xl text-[10px] font-black select-none">
            Out of Stock
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;