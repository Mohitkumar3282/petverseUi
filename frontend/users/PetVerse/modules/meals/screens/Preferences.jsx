import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Save, CheckCircle } from 'lucide-react';
import { savePreferences } from '../../../store/mealSlice';
import PreferenceSelector from '../components/PreferenceSelector';

const Preferences = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { preferences } = useSelector((state) => state.meals);

  const [foodTypes, setFoodTypes] = useState(preferences.foodTypes);
  const [dietaryRestrictions, setDietaryRestrictions] = useState(preferences.dietaryRestrictions);
  const [success, setSuccess] = useState(false);

  const handleFoodTypeToggle = (type) => {
    setFoodTypes(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const handleSave = (e) => {
    e.preventDefault();
    dispatch(savePreferences({ foodTypes, dietaryRestrictions }));
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      navigate('/');
    }, 1200);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div className="space-y-1">
        <span className="text-[10px] font-black tracking-widest text-[#FF5C00] block uppercase">Buddy's Diet Profile</span>
        <h2 className="text-xl font-extrabold text-text-dark">Meal Dietary Preferences</h2>
      </div>

      <form onSubmit={handleSave} className="bg-pet-pink rounded-3xl p-6 border border-pet-border/60 space-y-6">
        {success && (
          <div className="bg-emerald-50 text-emerald-800 text-xs font-bold p-4 rounded-2xl border border-emerald-200 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
            Diet preferences saved successfully!
          </div>
        )}

        <PreferenceSelector
          label="Food Types Swaps"
          options={['Dry Food', 'Wet Food', 'Cooked Food', 'Organic Treats']}
          selectedOptions={foodTypes}
          onToggle={handleFoodTypeToggle}
        />

        <div className="space-y-1">
          <label className="text-[10px] text-text-muted font-black uppercase block">Dietary Restrictions / Allergies</label>
          <textarea
            value={dietaryRestrictions}
            onChange={(e) => setDietaryRestrictions(e.target.value)}
            placeholder="List any food allergy notes..."
            rows="3"
            className="w-full text-xs font-bold text-text-dark p-3 rounded-xl border border-pet-border bg-pet-cream focus:outline-none resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-orange-400 to-[#FF5C00] text-white rounded-xl text-[10px] font-black shadow-md flex items-center justify-center gap-1.5 cursor-pointer transition-all"
        >
          <Save className="w-4 h-4" /> Save Profile Preferences
        </button>
      </form>
    </div>
  );
};

export default Preferences;
