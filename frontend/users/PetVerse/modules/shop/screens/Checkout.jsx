import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Landmark } from 'lucide-react';
import { checkoutCart } from '../../../store/shopSlice';

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.shop.cart);

  const [address, setAddress] = useState('Flat 402, Pet Paradise, Indiranagar');
  const [city, setCity] = useState('Bengaluru');
  const [zip, setZip] = useState('560038');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [paymentMethod, setPaymentMethod] = useState('upi'); // upi, card, cod
  const [submitting, setSubmitting] = useState(false);

  // Calculations
  const subtotal = cart.reduce((acc, item) => {
    const activePrice = item.autoship ? item.autoshipPrice : item.price;
    return acc + activePrice * item.qty;
  }, 0);

  const gstAmount = Math.round(subtotal * 0.18);
  const shippingCharge = subtotal > 1500 || subtotal === 0 ? 0 : 90;
  const grandTotal = subtotal + gstAmount + shippingCharge;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!address || !city || !zip || !phone) {
      alert('Please fill all shipping details.');
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      dispatch(
        checkoutCart({
          address: `${address}, ${city} - ${zip}`,
          paymentMethod
        })
      );
      setSubmitting(false);
      navigate('/shop/success');
    }, 1200);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header navigations */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/shop/cart')}
          className="p-2 rounded-xl border border-pet-border bg-white text-text-muted hover:bg-pet-sky hover:text-primary transition-all duration-300 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#FF5C00] block">
            CHECKOUT PORTAL
          </span>
          <h2 className="text-xl font-extrabold text-text-dark">Order Checkout</h2>
        </div>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Column: Shipping details and Payment details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping Form Card */}
          <div className="bg-pet-pink rounded-3xl p-6 border border-pet-border/60 space-y-4">
            <h3 className="text-xs font-extrabold text-text-dark uppercase tracking-wider">
              1. Delivery Shipping Information
            </h3>

            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-[10px] text-text-muted font-black uppercase">Street Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                  className="w-full text-xs font-bold text-text-dark p-3 rounded-xl border border-pet-border bg-pet-cream focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-text-muted font-black uppercase">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                    className="w-full text-xs font-bold text-text-dark p-3 rounded-xl border border-pet-border bg-pet-cream"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-text-muted font-black uppercase">ZIP / Postal Code</label>
                  <input
                    type="text"
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    required
                    className="w-full text-xs font-bold text-text-dark p-3 rounded-xl border border-pet-border bg-pet-cream"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-text-muted font-black uppercase">Phone Contact</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full text-xs font-bold text-text-dark p-3 rounded-xl border border-pet-border bg-pet-cream"
                />
              </div>
            </div>
          </div>

          {/* Payment Method Selector Card */}
          <div className="bg-pet-pink rounded-3xl p-6 border border-pet-border/60 space-y-4">
            <h3 className="text-xs font-extrabold text-text-dark uppercase tracking-wider">
              2. Payment System
            </h3>

            <div className="grid grid-cols-3 gap-3">
              {/* UPI */}
              <div
                onClick={() => setPaymentMethod('upi')}
                className={`p-4 rounded-2xl border-2 cursor-pointer flex flex-col items-center justify-center text-center transition-all ${
                  paymentMethod === 'upi'
                    ? 'border-primary bg-pet-accent/35 shadow-xs'
                    : 'border-pet-border bg-white hover:border-text-muted'
                }`}
              >
                <Landmark className="w-5 h-5 text-primary mb-1" />
                <span className="text-[10px] font-black text-text-dark">BHIM / UPI</span>
              </div>

              {/* Card */}
              <div
                onClick={() => setPaymentMethod('card')}
                className={`p-4 rounded-2xl border-2 cursor-pointer flex flex-col items-center justify-center text-center transition-all ${
                  paymentMethod === 'card'
                    ? 'border-primary bg-pet-accent/35 shadow-xs'
                    : 'border-pet-border bg-white hover:border-text-muted'
                }`}
              >
                <CreditCard className="w-5 h-5 text-primary mb-1" />
                <span className="text-[10px] font-black text-text-dark">Credit/Debit</span>
              </div>

              {/* COD */}
              <div
                onClick={() => setPaymentMethod('cod')}
                className={`p-4 rounded-2xl border-2 cursor-pointer flex flex-col items-center justify-center text-center transition-all ${
                  paymentMethod === 'cod'
                    ? 'border-primary bg-pet-accent/35 shadow-xs'
                    : 'border-pet-border bg-white hover:border-text-muted'
                }`}
              >
                <span className="text-lg mb-1 select-none">💵</span>
                <span className="text-[10px] font-black text-text-dark">Pay on Delivery</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Order Review */}
        <div className="bg-pet-pink rounded-3xl p-6 border border-pet-border/60 space-y-4">
          <h3 className="text-xs font-extrabold text-text-dark uppercase tracking-wider border-b border-pet-border/60 pb-3">
            Order Verification
          </h3>

          {/* Mini cart checklist */}
          <div className="max-h-40 overflow-y-auto space-y-2 border-b border-pet-border/30 pb-3 pr-1">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between items-center text-[10px] font-bold text-text-dark">
                <span className="truncate max-w-[150px]">🍲 {item.name}</span>
                <span className="text-text-muted">
                  Qty: {item.qty} x ₹{item.autoship ? item.autoshipPrice : item.price}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-xs font-medium text-text-muted">
            <div className="flex justify-between">
              <span>Checkout Subtotal</span>
              <span className="font-bold text-text-dark">₹{subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>GST Tax (18%)</span>
              <span className="font-bold text-text-dark">₹{gstAmount}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping Charges</span>
              <span className="font-bold text-text-dark">
                {shippingCharge === 0 ? 'FREE' : `₹${shippingCharge}`}
              </span>
            </div>
            <div className="flex justify-between border-t border-pet-border/80 pt-3 font-extrabold text-text-dark text-sm">
              <span>Final Total</span>
              <span className="text-primary text-base font-black">₹{grandTotal}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 bg-gradient-to-r from-orange-400 to-[#FF5C00] text-white hover:from-orange-500 hover:to-[#ff6719] rounded-xl text-xs font-black shadow-md flex items-center justify-center gap-1.5 cursor-pointer transition-all duration-300"
          >
            {submitting ? 'Placing Order...' : 'Pay & Confirm Order'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Checkout;