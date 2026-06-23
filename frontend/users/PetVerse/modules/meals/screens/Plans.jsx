import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { selectPlan } from '../../../store/mealSlice';
import PlanCard from '../components/PlanCard';

const Plans = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedPlan } = useSelector((state) => state.meals);

  const planOptions = [
    {
      id: 'trial',
      category: 'FREE DEMO',
      name: '7-Day Free Trial Pack',
      price: 0,
      features: ['7 days of customized recipes', 'Pre-portioned single bags', 'Insulated cold delivery', 'Email consultation support'],
      recommended: false
    },
    {
      id: 'monthly',
      category: 'MOST POPULAR',
      name: 'Monthly Deluxe Plan',
      price: 3499,
      features: ['30 days of custom veterinarian diets', 'Portions tailored to pet breed/weight', 'Flexible skips & freeze dates', '24/7 Veterinary dietitian line', 'Free delivery on all shipments'],
      recommended: true
    },
    {
      id: 'custom',
      category: 'ULTIMATE CARE',
      name: 'Custom Chef Blend Plan',
      price: 4999,
      features: ['Chef curated organic recipes', 'Allergy-specific ingredients swaps', 'Tailored daily portion timing', '1-on-1 monthly video reviews', '24/7 dedicated support desk'],
      recommended: false
    }
  ];

  const handleSelect = (id) => {
    dispatch(selectPlan(id));
    if (id === 'trial') {
      navigate('/free-trial');
    } else {
      navigate('/configure');
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="space-y-1 text-center">
        <span className="text-[10px] font-black tracking-widest text-primary uppercase block">Ecosystem Subscription</span>
        <h2 className="text-xl font-extrabold text-text-dark">Select Gourmet Plan</h2>
        <p className="text-xs text-text-muted font-medium max-w-md mx-auto">
          Choose a tailored nutrition plan for Buddy. Change recipes, pause delivery, or cancel anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {planOptions.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            selected={selectedPlan === plan.id}
            onSelect={() => handleSelect(plan.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default Plans;
