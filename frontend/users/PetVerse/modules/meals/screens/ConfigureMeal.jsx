import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Settings, ShieldCheck, HelpCircle } from 'lucide-react';
import { saveConfiguration } from '../../../store/mealSlice';

const ConfigureMeal = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { config } = useSelector((state) => state.meals);

  const [quantity, setQuantity] = useState(config.quantity);
  const [timings, setTimings] = useState(config.timings);
  const [deliveryTimeSlot, setDeliveryTimeSlot] = useState(config.deliveryTimeSlot);
  const [deliveryAddress, setDeliveryAddress] = useState(config.deliveryAddress);
  const [submitting, setSubmitting] = useState(false);

  const handleTimingToggle = (time) => {
    setTimings(prev => 
      prev.includes(time) ? prev.filter(t => t !== time) : [...prev, time]
    );
  };

  const basePrice = quantity * 1500;
  const gst = Math.round(basePrice * 0.18);
  const grandTotal = basePrice + gst;

  const handleSave = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      dispatch(saveConfiguration({ quantity, timings, deliveryTimeSlot, deliveryAddress }));
      setSubmitting(false);
      navigate('/');
    }, 1000);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="space-y-1">
        <span className="text-[10px] font-black tracking-widest text-[#FF5C00] block uppercase">Step 2: Configuration</span>
        <h2 className="text-xl font-extrabold text-text-dark">Configure Portions & Timing</h2>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 bg-pet-pink rounded-3xl p-6 border border-pet-border/60 space-y-5">
          {/* Daily Quantity portion counter */}
          <div className="space-y-2">
            <label className="text-[10px] text-text-muted font-black uppercase tracking-wider block">Daily Food Portions</label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 rounded-xl bg-white border border-pet-border text-text-dark text-lg font-black cursor-pointer hover:bg-pet-sky transition-all"
              >
                -
              </button>
              <span className="text-sm font-extrabold text-text-dark w-8 text-center">{quantity} Portions</span>
              <button
                type="button"
                onClick={() => setQuantity(Math.min(5, quantity + 1))}
                className="w-10 h-10 rounded-xl bg-white border border-pet-border text-text-dark text-lg font-black cursor-pointer hover:bg-pet-sky transition-all"
              >
                +
              </button>
            </div>
          </div>

          {/* Delivery timings */}
          <div className="space-y-2">
            <label className="text-[10px] text-text-muted font-black uppercase tracking-wider block">Meal Timings</label>
            <div className="flex gap-2">
              {['Breakfast', 'Lunch', 'Dinner'].map(t => {
                const isSelected = timings.includes(t);
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => handleTimingToggle(t)}
                    className={`px-4 py-2.5 text-[10px] font-black rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-primary bg-pet-accent/35 text-primary shadow-xs'
                        : 'border-pet-border bg-white text-text-dark hover:border-text-muted'
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Delivery Slot */}
          <div className="space-y-1">
            <label className="text-[10px] text-text-muted font-black uppercase block">Delivery Time Slot</label>
            <select
              value={deliveryTimeSlot}
              onChange={(e) => setDeliveryTimeSlot(e.target.value)}
              className="w-full text-xs font-bold text-text-dark p-3 rounded-xl border border-pet-border bg-pet-cream focus:outline-none"
            >
              <option value="Morning (07:30 AM - 09:00 AM)">Morning (07:30 AM - 09:00 AM)</option>
              <option value="Afternoon (12:30 PM - 02:00 PM)">Afternoon (12:30 PM - 02:00 PM)</option>
              <option value="Evening (06:00 PM - 07:30 PM)">Evening (06:00 PM - 07:30 PM)</option>
            </select>
          </div>

          {/* Address */}
          <div className="space-y-1">
            <label className="text-[10px] text-text-muted font-black uppercase block">Delivery Address</label>
            <textarea
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              required
              rows="2"
              className="w-full text-xs font-bold text-text-dark p-3 rounded-xl border border-pet-border bg-pet-cream focus:outline-none resize-none"
            />
          </div>
        </div>

        <div className="bg-pet-pink rounded-3xl p-6 border border-pet-border/60 space-y-4 text-xs font-medium">
          <h3 className="text-xs font-extrabold text-text-dark uppercase tracking-wider border-b border-pet-border/60 pb-3">
            Summary Billing
          </h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-text-muted">Portion Subtotal</span>
              <span className="font-bold text-text-dark">₹{basePrice}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">GST (18%)</span>
              <span className="font-bold text-text-dark">₹{gst}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Delivery Charges</span>
              <span className="font-extrabold text-emerald-600">FREE</span>
            </div>
            <div className="flex justify-between border-t border-pet-border/80 pt-2 font-extrabold text-text-dark">
              <span>Grand Total</span>
              <span className="text-primary text-sm">₹{grandTotal}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 bg-gradient-to-r from-orange-400 to-[#FF5C00] text-white rounded-xl text-[10px] font-black shadow-md flex items-center justify-center gap-1 cursor-pointer transition-all"
          >
            {submitting ? 'Saving Config...' : 'Confirm Subscription'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ConfigureMeal;
