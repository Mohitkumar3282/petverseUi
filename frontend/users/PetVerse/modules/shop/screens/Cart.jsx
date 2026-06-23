import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, ShieldCheck, Heart, Sparkles } from 'lucide-react';
import {
  removeFromCart,
  updateCartQuantity,
  toggleCartAutoship,
  addToWishlist
} from '../../../store/shopSlice';
import EmptyState from '../../../shared/components/EmptyState';

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.shop.cart);

  // Math Calculations
  const subtotal = cart.reduce((acc, item) => {
    const activePrice = item.autoship ? item.autoshipPrice : item.price;
    return acc + activePrice * item.qty;
  }, 0);

  const standardSubtotal = cart.reduce((acc, item) => {
    return acc + item.price * item.qty;
  }, 0);

  const totalAutoshipSavings = standardSubtotal - subtotal;
  const gstAmount = Math.round(subtotal * 0.18);
  const shippingCharge = subtotal > 1500 || subtotal === 0 ? 0 : 90;
  const grandTotal = subtotal + gstAmount + shippingCharge;

  const handleQtyChange = (productId, currentQty, amount) => {
    dispatch(updateCartQuantity({ productId, qty: currentQty + amount }));
  };

  const handleMoveToWishlist = (item) => {
    dispatch(addToWishlist(item));
    dispatch(removeFromCart(item.id));
    alert(`${item.name} moved to wishlist!`);
  };

  if (cart.length === 0) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <EmptyState
          type="empty-cart"
          title="Your Shopping Cart is Empty"
          description="Looks like you haven't added any yummy treats or food to Buddy's cart yet. Claim discounts on premium selections."
          actionText="Shop E-Commerce Store"
          onAction={() => navigate('/shop')}
        />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Page Title */}
      <div>
        <span className="text-[10px] uppercase font-bold tracking-widest text-[#FF5C00] block">
          CHECKOUT CART
        </span>
        <h2 className="text-xl font-extrabold text-text-dark">Shopping Bag ({cart.length} items)</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Column: Cart list */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => {
            const currentPrice = item.autoship ? item.autoshipPrice : item.price;
            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-5 border border-pet-border/60 shadow-xs flex flex-col sm:flex-row gap-4 items-center justify-between transition-all"
              >
                {/* Visual Image */}
                <div className="flex gap-4 items-center w-full sm:w-auto">
                  <div className="w-16 h-16 rounded-2xl bg-pet-pink border border-pet-border/30 flex items-center justify-center text-3xl select-none shrink-0">
                    {item.image}
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold text-text-muted">
                      {item.brand}
                    </span>
                    <h4 className="text-xs font-black text-text-dark leading-snug line-clamp-1">
                      {item.name}
                    </h4>
                    <p className="text-[9px] text-text-muted mt-0.5 font-bold">
                      Size: {item.size} • Rate: ₹{currentPrice}
                    </p>
                  </div>
                </div>

                {/* Right controls */}
                <div className="flex flex-wrap sm:flex-nowrap gap-4 items-center justify-between sm:justify-end w-full sm:w-auto border-t sm:border-t-0 border-pet-border/30 pt-3 sm:pt-0">
                  {/* Autoship toggle */}
                  <div className="flex items-center gap-2 bg-orange-50 border border-orange-100 px-3 py-1.5 rounded-xl shrink-0">
                    <span className="text-[9px] font-black text-orange-700">Autoship (-10%)</span>
                    <button
                      onClick={() => dispatch(toggleCartAutoship(item.id))}
                      className={`w-8 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                        item.autoship ? 'bg-orange-500' : 'bg-gray-200'
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded-full bg-white transition-all transform ${
                          item.autoship ? 'translate-x-3' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Quantity adjustments */}
                  <div className="flex items-center gap-1 bg-pet-cream border border-pet-border rounded-lg p-0.5">
                    <button
                      onClick={() => handleQtyChange(item.id, item.qty, -1)}
                      className="w-7 h-7 rounded bg-white flex items-center justify-center text-xs font-black cursor-pointer border border-pet-border"
                    >
                      -
                    </button>
                    <span className="w-6 text-center text-xs font-black text-text-dark">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => handleQtyChange(item.id, item.qty, 1)}
                      className="w-7 h-7 rounded bg-white flex items-center justify-center text-xs font-black cursor-pointer border border-pet-border"
                    >
                      +
                    </button>
                  </div>

                  {/* Delete & Move controls */}
                  <div className="flex gap-1">
                    <button
                      onClick={() => handleMoveToWishlist(item)}
                      title="Move to Wishlist"
                      className="p-2 bg-white hover:bg-red-50 text-text-muted hover:text-red-500 rounded-xl border border-pet-border/60 cursor-pointer"
                    >
                      <Heart className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => dispatch(removeFromCart(item.id))}
                      title="Remove Item"
                      className="p-2 bg-white hover:bg-red-50 text-text-muted hover:text-red-500 rounded-xl border border-pet-border/60 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Checkout Summary info card */}
        <div className="bg-pet-pink rounded-3xl p-6 border border-pet-border/60 space-y-4">
          <h3 className="text-xs font-extrabold text-text-dark uppercase tracking-wider border-b border-pet-border/60 pb-3 flex items-center gap-1.5">
            <ShoppingBag className="w-4 h-4 text-primary" /> Cost Summary
          </h3>

          <div className="space-y-2.5 text-xs font-medium text-text-muted">
            <div className="flex justify-between">
              <span>Subtotal Price</span>
              <span className="font-bold text-text-dark">₹{standardSubtotal}</span>
            </div>
            {totalAutoshipSavings > 0 && (
              <div className="flex justify-between font-bold text-orange-600 bg-orange-50 border border-orange-200 px-2.5 py-1 rounded-lg">
                <span>Autoship Discount</span>
                <span>- ₹{totalAutoshipSavings}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Estimated GST (18%)</span>
              <span className="font-bold text-text-dark">₹{gstAmount}</span>
            </div>
            <div className="flex justify-between">
              <span>Standard Shipping</span>
              <span className="font-bold text-text-dark">
                {shippingCharge === 0 ? (
                  <span className="text-emerald-600 font-extrabold">FREE</span>
                ) : (
                  `₹${shippingCharge}`
                )}
              </span>
            </div>

            <div className="flex justify-between border-t border-pet-border/80 pt-3 font-extrabold text-text-dark text-sm">
              <span>Estimated Total</span>
              <span className="text-primary text-base font-black">₹{grandTotal}</span>
            </div>
          </div>

          <button
            onClick={() => navigate('/shop/checkout')}
            className="w-full py-3.5 bg-gradient-to-r from-orange-400 to-[#FF5C00] text-white hover:from-orange-500 hover:to-[#ff6719] rounded-xl text-xs font-black shadow-md flex items-center justify-center gap-1.5 cursor-pointer transition-all duration-300"
          >
            Proceed to Checkout <ArrowRight className="w-4 h-4" />
          </button>

          {/* Chewy value checkmarks */}
          <div className="space-y-2 border-t border-pet-border/30 pt-4 text-[10px] text-text-muted font-bold">
            <span className="flex items-center gap-1.5">
              🛡️ Secure SSL Encrypted Payments
            </span>
            <span className="flex items-center gap-1.5">
              🔄 30-Day Easy Returns Guarantee
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;