import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, ShoppingCart, Heart } from 'lucide-react';
import { removeFromWishlist, addToCart } from '../../../store/shopSlice';
import EmptyState from '../../../shared/components/EmptyState';

const Wishlist = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { wishlist } = useSelector((state) => state.shop);

  const handleAddToCart = (product) => {
    dispatch(addToCart({ product, quantity: 1, autoship: false }));
    dispatch(removeFromWishlist(product.id));
    alert(`${product.name} moved to cart!`);
  };

  if (wishlist.length === 0) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <EmptyState
          type="empty-wishlist"
          title="Your Wishlist is Empty"
          description="Save Buddy's favorite gourmet foods, supplements, and toys for quick orders later."
          actionText="Browse E-Commerce Store"
          onAction={() => navigate('/shop')}
        />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Header navigations */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/shop')}
          className="p-2 rounded-xl border border-pet-border bg-white text-text-muted hover:bg-pet-sky hover:text-primary transition-all duration-300 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#FF5C00] block">
            SAVED FOR LATER
          </span>
          <h2 className="text-xl font-extrabold text-text-dark">Pet Wishlist ({wishlist.length})</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {wishlist.map((prod) => (
          <div
            key={prod.id}
            onClick={() => navigate(`/shop/product/${prod.id}`)}
            className="bg-pet-pink rounded-3xl p-4 border border-pet-border/60 hover:border-text-muted transition-all duration-300 flex flex-col justify-between cursor-pointer group relative h-[360px]"
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                dispatch(removeFromWishlist(prod.id));
              }}
              className="absolute top-3 right-3 p-2 bg-white/80 hover:bg-white rounded-full border border-pet-border shadow-xs transition-colors cursor-pointer z-10 text-red-500 hover:text-red-700"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>

            {/* Product info */}
            <div className="space-y-3">
              <div className="h-32 bg-white rounded-2xl border border-pet-border/30 flex items-center justify-center text-5xl group-hover:scale-105 transition-transform duration-300 select-none">
                {prod.image}
              </div>
              <div className="space-y-1">
                <span className="text-[9px] uppercase font-black tracking-wider text-text-muted">
                  {prod.brand}
                </span>
                <h4 className="text-xs font-black text-text-dark leading-snug line-clamp-2 min-h-[32px]">
                  {prod.name}
                </h4>
              </div>
            </div>

            {/* Pricing details */}
            <div className="space-y-3 pt-3 border-t border-pet-border/30">
              <div className="flex items-baseline gap-1.5">
                <span className="text-sm font-black text-text-dark">₹{prod.price}</span>
                {prod.autoshipPrice && (
                  <span className="text-[9px] text-text-muted line-through">₹{prod.price + 200}</span>
                )}
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleAddToCart(prod);
                }}
                className="w-full py-2 bg-primary hover:bg-primary-dark text-white rounded-xl text-[10px] font-black flex items-center justify-center gap-1 transition-all cursor-pointer shadow-xs"
              >
                <ShoppingCart className="w-3.5 h-3.5" /> Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;