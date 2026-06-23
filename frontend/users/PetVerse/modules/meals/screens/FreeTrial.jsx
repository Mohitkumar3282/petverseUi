import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Gift, ArrowRight } from 'lucide-react';
import { claimFreeTrial } from '../../../store/mealSlice';

const FreeTrial = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [petInfo, setPetInfo] = useState({ name: 'Buddy', type: 'Dog', breed: 'Golden Retriever', age: '2', weight: '25' });
  const [trialMeal, setTrialMeal] = useState({ type: 'Wet Food', deliveryDate: '2026-06-25' });
  const [submitting, setSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPetInfo(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      dispatch(claimFreeTrial({ petInfo, trialMeal }));
      setSubmitting(false);
      navigate('/');
    }, 1200);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="space-y-2">
        <h2 className="text-xl font-extrabold text-text-dark flex items-center gap-2">
          <Gift className="w-5 h-5 text-primary" /> Claim 7-Day Free Trial Meal Pack
        </h2>
        <p className="text-xs text-text-muted font-medium">
          Feed your pet customized human-grade gourmet meals free for 7 days. Just pay ₹90 shipping.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 bg-pet-pink rounded-3xl p-6 border border-pet-border/60 space-y-4">
          <h3 className="text-xs font-extrabold text-text-dark uppercase tracking-wider">1. Pet Profile Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-text-muted font-black uppercase">Pet's Name</label>
              <input
                type="text"
                name="name"
                value={petInfo.name}
                onChange={handleInputChange}
                required
                className="w-full text-xs font-bold text-text-dark p-3 rounded-xl border border-pet-border bg-pet-cream focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-[10px] text-text-muted font-black uppercase">Breed</label>
              <input
                type="text"
                name="breed"
                value={petInfo.breed}
                onChange={handleInputChange}
                required
                className="w-full text-xs font-bold text-text-dark p-3 rounded-xl border border-pet-border bg-pet-cream focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-text-muted font-black uppercase">Age (Years)</label>
              <input
                type="number"
                name="age"
                value={petInfo.age}
                onChange={handleInputChange}
                required
                className="w-full text-xs font-bold text-text-dark p-3 rounded-xl border border-pet-border bg-pet-cream focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-text-muted font-black uppercase">Weight (Kg)</label>
              <input
                type="number"
                name="weight"
                value={petInfo.weight}
                onChange={handleInputChange}
                required
                className="w-full text-xs font-bold text-text-dark p-3 rounded-xl border border-pet-border bg-pet-cream focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <h3 className="text-xs font-extrabold text-text-dark uppercase tracking-wider pt-4 border-t border-pet-border/30">
            2. Choose Starter Meal Recipe
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {['Dry Food', 'Wet Food', 'Cooked Food'].map(type => (
              <div
                key={type}
                onClick={() => setTrialMeal(prev => ({ ...prev, type }))}
                className={`p-3 rounded-2xl border-2 cursor-pointer flex flex-col items-center justify-center text-center transition-all ${
                  trialMeal.type === type
                    ? 'border-primary bg-pet-accent/35'
                    : 'border-pet-border bg-white hover:border-text-muted'
                }`}
              >
                <span className="text-base mb-1">{type === 'Dry Food' ? '🍲' : type === 'Wet Food' ? '🥫' : '🍳'}</span>
                <span className="text-[10px] font-black text-text-dark">{type}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-pet-pink rounded-3xl p-6 border border-pet-border/60 space-y-4 text-xs">
          <h3 className="text-xs font-extrabold text-text-dark uppercase tracking-wider border-b border-pet-border/60 pb-3">
            Billing Summary
          </h3>
          <div className="space-y-2 font-medium">
            <div className="flex justify-between">
              <span className="text-text-muted">7-Day Premium Meal Pack</span>
              <span className="font-bold text-[#FF5C00] line-through">₹1,200</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Trial Package Price</span>
              <span className="font-extrabold text-emerald-600">FREE</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Insulated Delivery Shipping</span>
              <span className="font-bold text-text-dark">₹90</span>
            </div>
            <div className="flex justify-between border-t border-pet-border/80 pt-2 font-extrabold text-text-dark">
              <span>Grand Total</span>
              <span className="text-primary text-sm">₹90</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 bg-gradient-to-r from-orange-400 to-[#FF5C00] hover:from-orange-500 hover:to-[#ff6719] text-white rounded-xl text-[10px] font-black shadow-md flex items-center justify-center gap-1 cursor-pointer transition-all"
          >
            {submitting ? 'Claiming Trial...' : 'Claim Free Trial Now'} <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default FreeTrial;
