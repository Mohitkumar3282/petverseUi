import os

meals_comp_dir = r"c:\Users\SYSTEMS\Documents\GitHub\petverseUi\frontend\users\PetVerse\modules\meals\components"
meals_screens_dir = r"c:\Users\SYSTEMS\Documents\GitHub\petverseUi\frontend\users\PetVerse\modules\meals\screens"
os.makedirs(meals_comp_dir, exist_ok=True)
os.makedirs(meals_screens_dir, exist_ok=True)

# Components:
# 1. MealCard.jsx
meal_card_code = """import React from 'react';
import { Check } from 'lucide-react';

const MealCard = ({ meal, selected, onSelect }) => {
  return (
    <div
      onClick={onSelect}
      className={`p-4 rounded-3xl border-2 cursor-pointer transition-all flex flex-col justify-between h-48 relative overflow-hidden ${
        selected
          ? 'border-primary bg-pet-accent/35 shadow-xs scale-102'
          : 'border-pet-border bg-white hover:border-text-muted hover:shadow-xs'
      }`}
    >
      <div className="space-y-2">
        <div className="w-10 h-10 rounded-2xl bg-pet-pink flex items-center justify-center text-2xl select-none border border-pet-border/40">
          {meal.icon}
        </div>
        <h4 className="text-xs font-black text-text-dark">{meal.name}</h4>
        <p className="text-[10px] text-text-muted leading-tight font-medium">
          {meal.desc}
        </p>
      </div>

      <div className="border-t border-pet-border/20 pt-2 flex items-center justify-between text-[9px] font-black uppercase text-primary">
        <span>{meal.benefit}</span>
        {selected && (
          <span className="w-4 h-4 rounded-full bg-primary text-white flex items-center justify-center text-[8px]">
            ✓
          </span>
        )}
      </div>
    </div>
  );
};

export default MealCard;
"""

# 2. SubscriptionCard.jsx
sub_card_code = """import React from 'react';
import { Calendar, Trash2, Pause, Play, RefreshCw, Sparkles } from 'lucide-react';
import StatusBadge from '../../../shared/components/StatusBadge';

const SubscriptionCard = ({ sub, onPause, onResume, onCancel, onSkip, onShipNow }) => {
  const isActive = sub.status === 'active';
  const isPaused = sub.status === 'paused';

  return (
    <div className="bg-pet-pink rounded-3xl p-5 border border-pet-border/60 shadow-sm space-y-4">
      <div className="flex justify-between items-center border-b border-pet-border pb-3">
        <div>
          <span className="text-[9px] text-text-muted font-bold block">AUTOSHIP PLAN</span>
          <h4 className="text-xs font-black text-text-dark">{sub.planName}</h4>
        </div>
        <StatusBadge status={sub.status} />
      </div>

      <div className="grid grid-cols-2 gap-3.5 text-[10px] font-semibold text-text-muted">
        <div>
          <span>Pet Name:</span>
          <span className="block font-black text-text-dark mt-0.5">{sub.petName} ({sub.petBreed})</span>
        </div>
        <div>
          <span>Remaining:</span>
          <span className="block font-black text-text-dark mt-0.5">{sub.remainingDays} Days Left</span>
        </div>
        <div>
          <span>Next Shipment:</span>
          <span className="block font-black text-text-dark mt-0.5">{sub.nextDeliveryDate}</span>
        </div>
        <div>
          <span>Price Rate:</span>
          <span className="block font-black text-primary mt-0.5">₹{sub.price} / Month</span>
        </div>
      </div>

      {isActive && (
        <div className="grid grid-cols-2 gap-2 border-t border-pet-border/30 pt-3">
          <button
            onClick={onSkip}
            className="py-2.5 bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200 text-[10px] font-black rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-all"
          >
            <Calendar className="w-3.5 h-3.5" /> Skip Shipment
          </button>
          <button
            onClick={onShipNow}
            className="py-2.5 bg-teal-50 hover:bg-teal-100 text-primary border border-teal-200 text-[10px] font-black rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" /> Ship Now
          </button>
        </div>
      )}

      <div className="flex gap-2 pt-1">
        {isPaused ? (
          <button
            onClick={onResume}
            className="flex-1 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-[10px] font-bold rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-all shadow-xs"
          >
            <Play className="w-3.5 h-3.5" /> Resume Autoship
          </button>
        ) : isActive ? (
          <button
            onClick={onPause}
            className="flex-1 py-2 bg-amber-500 hover:bg-amber-600 text-white text-[10px] font-bold rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-all shadow-xs"
          >
            <Pause className="w-3.5 h-3.5" /> Pause Autoship
          </button>
        ) : null}

        {sub.status !== 'cancelled' && (
          <button
            onClick={onCancel}
            className="py-2 px-3 bg-white hover:bg-red-50 text-text-muted hover:text-red-600 border border-pet-border rounded-xl text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-all"
          >
            <Trash2 className="w-3.5 h-3.5" /> Cancel
          </button>
        )}
      </div>
    </div>
  );
};

export default SubscriptionCard;
"""

# 3. DeliveryCard.jsx
delivery_card_code = """import React from 'react';
import { Phone, CheckCircle, Truck } from 'lucide-react';
import StatusBadge from '../../../shared/components/StatusBadge';

const DeliveryCard = ({ activeDelivery, onSimulateProgress }) => {
  if (!activeDelivery) return null;

  return (
    <div className="bg-pet-pink rounded-3xl p-5 border border-pet-border/60 shadow-sm space-y-4">
      <div className="flex justify-between items-start border-b border-pet-border pb-3">
        <div>
          <span className="text-[9px] text-text-muted block">ETA - TODAY</span>
          <span className="text-base font-extrabold text-text-dark">{activeDelivery.eta}</span>
        </div>
        <StatusBadge status={activeDelivery.status} />
      </div>

      {/* Progress Bar */}
      <div className="space-y-1">
        <div className="w-full bg-pet-accent rounded-full h-1.5">
          <div
            className="bg-primary h-1.5 rounded-full transition-all duration-500"
            style={{ width: `${activeDelivery.progressBar}%` }}
          />
        </div>
        <div className="flex justify-between items-center text-[9px] text-text-muted font-bold">
          <span>Preparing</span>
          <span className={activeDelivery.progressBar >= 65 ? 'text-primary font-black' : ''}>Out For Delivery</span>
          <span>Delivered</span>
        </div>
      </div>

      {/* Courier details */}
      <div className="flex justify-between items-center bg-white/40 p-3 rounded-2xl border border-pet-border/40 text-xs">
        <div className="flex gap-2.5 items-center">
          <div className="w-9 h-9 rounded-full bg-pet-sky flex items-center justify-center text-lg shrink-0">
            🛵
          </div>
          <div>
            <h5 className="font-extrabold text-text-dark">{activeDelivery.deliveryPartner.name}</h5>
            <span className="text-[9px] text-text-muted font-bold block">{activeDelivery.deliveryPartner.vehicle}</span>
          </div>
        </div>
        <a
          href={`tel:${activeDelivery.deliveryPartner.phone}`}
          className="p-2 bg-white hover:bg-pet-sky text-text-dark hover:text-primary rounded-xl border border-pet-border transition-all"
        >
          <Phone className="w-4 h-4" />
        </a>
      </div>

      {/* Items list */}
      <div className="space-y-2">
        <span className="text-[9px] text-text-muted font-black uppercase tracking-wider block">Items In Transit</span>
        <div className="space-y-1.5">
          {activeDelivery.items.map((item, idx) => (
            <div key={idx} className="flex justify-between items-center text-[10px] font-bold text-text-dark bg-white/30 p-2 rounded-lg border border-pet-border/20">
              <span>🍲 {item.name}</span>
              <span className="text-text-muted">Qty: {item.qty}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Simulation triggers */}
      <div className="bg-orange-50/50 p-3 rounded-2xl border border-orange-100 flex items-center justify-between text-[10px]">
        <span className="text-orange-800 font-bold">Progress Simulator:</span>
        <div className="flex gap-1.5">
          <button
            onClick={() => onSimulateProgress(65, 'Out For Delivery')}
            className="px-2.5 py-1 bg-white hover:bg-orange-100 border border-orange-200 rounded-md text-orange-950 font-bold cursor-pointer"
          >
            Out for Del
          </button>
          <button
            onClick={() => onSimulateProgress(100, 'Delivered', 'Delivered')}
            className="px-2.5 py-1 bg-primary text-white rounded-md font-bold cursor-pointer hover:bg-primary-dark"
          >
            Delivered
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeliveryCard;
"""

# 4. Timeline.jsx
timeline_code = """import React from 'react';

const Timeline = ({ currentStatus }) => {
  const steps = [
    { name: 'Preparing', desc: 'Sourcing organic fresh ingredients.', time: '06:00 AM' },
    { name: 'Shipped', desc: 'Insulated package dispatched.', time: '07:30 AM' },
    { name: 'Out For Delivery', desc: 'Ramesh is nearby your sector.', time: '08:15 AM' },
    { name: 'Delivered', desc: 'Safe placement done at gate.', time: '08:45 AM' }
  ];

  const getStepIndex = (status) => {
    const idx = steps.findIndex(s => s.name.toLowerCase() === status.toLowerCase());
    return idx === -1 ? 0 : idx;
  };

  const currentIdx = getStepIndex(currentStatus);

  return (
    <div className="space-y-6 relative pl-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-pet-border/60">
      {steps.map((step, idx) => {
        const isCompleted = idx <= currentIdx;
        const isCurrent = idx === currentIdx;

        return (
          <div key={step.name} className="relative space-y-0.5">
            <span className={`absolute -left-[27px] top-1.5 w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center text-[7px] font-black transition-all ${
              isCurrent
                ? 'border-primary bg-white ring-4 ring-teal-50 scale-110 text-primary'
                : isCompleted
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-600'
                  : 'border-pet-border bg-white text-text-muted'
            }`}>
              {isCompleted && '✓'}
            </span>
            <div className="flex justify-between items-baseline">
              <h4 className={`text-xs font-black ${isCurrent ? 'text-primary' : isCompleted ? 'text-text-dark' : 'text-text-muted'}`}>
                {step.name}
              </h4>
              <span className="text-[8px] text-text-muted font-semibold">{step.time}</span>
            </div>
            <p className="text-[10px] text-text-muted font-medium leading-tight">
              {step.desc}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default Timeline;
"""

# 5. SkeletonLoader.jsx
skeleton_code = """import React from 'react';

const SkeletonLoader = ({ type }) => {
  return (
    <div className="space-y-4 animate-pulse">
      {type === 'dashboard' ? (
        <div className="space-y-6">
          <div className="h-24 bg-gray-200 rounded-3xl"></div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 h-72 bg-gray-200 rounded-3xl"></div>
            <div className="h-72 bg-gray-200 rounded-3xl"></div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-48 bg-gray-200 rounded-3xl"></div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SkeletonLoader;
"""

# 6. PlanCard.jsx
plan_card_code = """import React from 'react';
import { Check } from 'lucide-react';

const PlanCard = ({ plan, selected, onSelect }) => {
  return (
    <div
      onClick={onSelect}
      className={`bg-pet-pink rounded-3xl p-6 border-2 cursor-pointer transition-all flex flex-col justify-between h-[360px] relative overflow-hidden ${
        selected
          ? 'border-primary bg-pet-accent/35 shadow-md scale-102'
          : 'border-pet-border bg-white hover:border-text-muted hover:shadow-xs'
      }`}
    >
      {plan.recommended && (
        <span className="absolute top-0 right-0 bg-primary text-white text-[8px] font-black tracking-widest px-3 py-1 uppercase rounded-bl">
          Recommended
        </span>
      )}

      <div className="space-y-4">
        <div>
          <span className="text-[9px] uppercase font-black tracking-wider text-text-muted">{plan.category}</span>
          <h4 className="text-sm font-black text-text-dark mt-1">{plan.name}</h4>
        </div>

        <div className="flex items-baseline gap-1">
          <span className="text-xl font-black text-text-dark">₹{plan.price}</span>
          <span className="text-[10px] text-text-muted font-bold">/ Month</span>
        </div>

        <ul className="space-y-2 border-t border-pet-border/40 pt-4 text-[10px] text-text-muted font-semibold leading-relaxed">
          {plan.features.map((feat, idx) => (
            <li key={idx} className="flex gap-2">
              <Check className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <button className={`w-full py-2.5 rounded-xl text-[10px] font-black transition-all ${
        selected
          ? 'bg-primary text-white shadow-xs'
          : 'bg-white border border-pet-border text-text-dark hover:bg-pet-sky'
      }`}>
        {selected ? 'Plan Selected' : 'Choose Plan'}
      </button>
    </div>
  );
};

export default PlanCard;
"""

# 7. PreferenceSelector.jsx
pref_selector_code = """import React from 'react';

const PreferenceSelector = ({ label, options, selectedOptions, onToggle }) => {
  return (
    <div className="space-y-2">
      <label className="text-[10px] text-text-muted font-black uppercase tracking-wider">{label}</label>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const isSelected = selectedOptions.includes(opt);
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onToggle(opt)}
              className={`px-3 py-2 text-[10px] font-black rounded-xl border transition-all cursor-pointer ${
                isSelected
                  ? 'border-primary bg-pet-accent/35 text-primary shadow-xs'
                  : 'border-pet-border bg-white text-text-dark hover:border-text-muted'
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default PreferenceSelector;
"""

# Screens:
# 1. Dashboard.jsx
dashboard_code = """import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Heart, ArrowRight, Smile } from 'lucide-react';
import { 
  updateSubscriptionStatus, 
  cancelSubscription, 
  simulateDeliveryProgress,
  skipNextShipment,
  shipNow
} from '../../../store/mealSlice';
import SubscriptionCard from '../components/SubscriptionCard';
import EmptyState from '../../../../shared/components/EmptyState';
import StatusBadge from '../../../../shared/components/StatusBadge';
import SkeletonLoader from '../components/SkeletonLoader';

const Dashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { subscription, activeDelivery } = useSelector((state) => state.meals);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const handlePause = () => {
    dispatch(updateSubscriptionStatus({ status: 'paused' }));
  };

  const handleResume = () => {
    dispatch(updateSubscriptionStatus({ status: 'active' }));
  };

  const handleCancel = () => {
    if (window.confirm('Are you sure you want to cancel your pet subscription?')) {
      dispatch(cancelSubscription());
    }
  };

  const handleSkip = () => {
    dispatch(skipNextShipment());
    alert('Autoship shipment skipped. Scheduled date pushed forward by 7 days.');
  };

  const handleShipNow = () => {
    dispatch(shipNow());
    alert('Order placed successfully! Delivery partner is preparing your package.');
  };

  const handleSimulateDelivery = (progress, status, eta) => {
    dispatch(simulateDeliveryProgress({ progress, status, eta }));
  };

  if (loading) {
    return (
      <div className="p-6 max-w-5xl mx-auto space-y-6">
        <SkeletonLoader type="dashboard" />
      </div>
    );
  }

  const hasSubscription = subscription && subscription.status !== 'none';

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8">
      {/* Welcome Hero header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-pet-sky rounded-3xl p-6 border border-pet-border">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-primary block">AUTOSHIP & SAVE</span>
          <h2 className="text-xl font-extrabold text-text-dark mt-0.5">
            {hasSubscription ? `Healthy meals for ${subscription.petName}! 🐾` : 'Nourish Your Pet Today 🐾'}
          </h2>
          <p className="text-xs text-text-muted mt-1 font-medium">
            {hasSubscription 
              ? 'Save 35% on your first Autoship and 5% on repeat deliveries.' 
              : 'Sign up for custom meal plans curated by certified veterinary nutritionists.'}
          </p>
        </div>
        {!hasSubscription && (
          <button
            onClick={() => navigate('/plans')}
            className="py-3 px-5 bg-primary text-white rounded-xl text-xs font-bold shadow-md shadow-primary/10 flex items-center gap-1.5 transition-all cursor-pointer"
          >
            Explore Plans & Save <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Subscription section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-extrabold tracking-tight text-text-dark uppercase">Autoship Manager</h3>
            {hasSubscription && (
              <button 
                onClick={() => navigate('/manage')} 
                className="text-[11px] font-bold text-primary hover:underline"
              >
                Detailed Settings
              </button>
            )}
          </div>

          {hasSubscription ? (
            <SubscriptionCard
              sub={subscription}
              onPause={handlePause}
              onResume={handleResume}
              onCancel={handleCancel}
              onSkip={handleSkip}
              onShipNow={handleShipNow}
            />
          ) : (
            <EmptyState
              type="no-subscription"
              title="No Active Autoship"
              description="Your pet hasn't been signed up for a subscription meal plan yet. Claim a free trial or select a plan to start."
              actionText="Claim Free Trial Meal"
              onAction={() => navigate('/free-trial')}
            />
          )}

          {/* Pet Profile Card */}
          {hasSubscription && (
            <div className="bg-pet-pink rounded-3xl p-5 border border-pet-border/60 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4 w-full md:w-auto">
                <div className="w-14 h-14 rounded-full bg-orange-100 flex items-center justify-center text-2xl border border-orange-200">
                  🐶
                </div>
                <div>
                  <h4 className="text-sm font-black text-text-dark flex items-center gap-1.5">
                    {subscription.petName}'s Profile 
                    <span className="text-[9px] font-bold text-orange-600 bg-orange-50 border border-orange-200 px-2 py-0.5 rounded-full uppercase tracking-wider">
                      Autoship Active
                    </span>
                  </h4>
                  <p className="text-[11px] text-text-muted mt-0.5 font-medium">
                    {subscription.petBreed} • 2.5 Years Old • 28 Kg Weight
                  </p>
                </div>
              </div>
              
              <div className="flex gap-2 w-full md:w-auto">
                <button 
                  onClick={() => navigate('/preferences')} 
                  className="flex-1 md:flex-initial py-2 px-4 bg-pet-cream border border-pet-border text-text-dark text-[10px] font-bold rounded-xl hover:bg-pet-sky hover:text-primary transition-all cursor-pointer"
                >
                  Edit Diets
                </button>
                <button 
                  onClick={() => navigate('/configure')} 
                  className="flex-1 md:flex-initial py-2 px-4 bg-primary text-white text-[10px] font-bold rounded-xl hover:bg-primary-dark transition-all cursor-pointer"
                >
                  Configure Portions
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar/Delivery tracking section */}
        <div className="space-y-6">
          <h3 className="text-sm font-extrabold tracking-tight text-text-dark uppercase">Live Delivery</h3>

          {hasSubscription && activeDelivery && activeDelivery.status !== 'Delivered' && activeDelivery.status !== 'Failed' ? (
            <div className="space-y-4">
              <div className="bg-pet-pink rounded-3xl p-5 border border-pet-border shadow-sm space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[9px] text-text-muted block">ETA - TODAY</span>
                    <span className="text-base font-extrabold text-text-dark">{activeDelivery.eta}</span>
                  </div>
                  <StatusBadge status={activeDelivery.status} />
                </div>
                
                <div className="w-full bg-pet-accent rounded-full h-1.5 mt-2">
                  <div 
                    className="bg-primary h-1.5 rounded-full transition-all duration-500" 
                    style={{ width: `${activeDelivery.progressBar}%` }}
                  />
                </div>

                <div className="flex justify-between items-center text-[10px] text-text-muted font-medium">
                  <span>Preparing</span>
                  <span className={activeDelivery.progressBar >= 65 ? 'text-primary font-bold' : ''}>Out For Delivery</span>
                  <span>Delivered</span>
                </div>

                <button
                  onClick={() => navigate('/track')}
                  className="w-full py-2 px-4 rounded-xl bg-pet-cream hover:bg-pet-sky text-text-dark text-xs font-bold border border-pet-border/60 transition-all text-center block cursor-pointer"
                >
                  Track Live Delivery
                </button>
              </div>

              {/* Simulation helper */}
              <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100 flex items-center justify-between text-[10px]">
                <span className="text-orange-800 font-bold">Simulator:</span>
                <div className="flex gap-1.5">
                  <button 
                    onClick={() => handleSimulateDelivery(85, 'Out For Delivery')}
                    className="px-2 py-1 bg-white hover:bg-orange-100 border border-orange-200 rounded text-orange-900 font-bold cursor-pointer"
                  >
                    Out
                  </button>
                  <button 
                    onClick={() => handleSimulateDelivery(100, 'Delivered')}
                    className="px-2 py-1 bg-primary text-white rounded font-bold cursor-pointer"
                  >
                    Delivered
                  </button>
                </div>
              </div>
            </div>
          ) : hasSubscription && activeDelivery && activeDelivery.status === 'Delivered' ? (
            <div className="bg-pet-pink rounded-3xl p-5 border border-pet-border/60 text-center space-y-4 shadow-sm">
              <div className="w-12 h-12 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto">
                <Smile className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-extrabold text-text-dark">Meal Delivered!</h4>
                <p className="text-[10px] text-text-muted font-medium">
                  Buddy's fresh meals have been successfully placed at your door.
                </p>
              </div>
              <button
                onClick={() => navigate(`/feedback/${activeDelivery.id}`)}
                className="w-full py-2 bg-gradient-to-r from-teal-400 to-emerald-500 hover:from-teal-500 hover:to-emerald-600 text-white rounded-xl text-[11px] font-bold shadow-sm transition-all cursor-pointer"
              >
                Leave Delivery Feedback
              </button>
            </div>
          ) : (
            <EmptyState
              type="no-deliveries"
              title="No Deliveries Scheduled"
              description="No active delivery is currently en-route. Select a meal plan to schedule your first fresh shipment."
              actionText="Browse Meal Plans"
              onAction={() => navigate('/plans')}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
"""

# 2. FreeTrial.jsx
freetrial_code = """import React, { useState } from 'react';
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
"""

# 3. Plans.jsx
plans_code = """import React from 'react';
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
"""

# 4. ConfigureMeal.jsx
configure_code = """import React, { useState } from 'react';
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
"""

# 5. Preferences.jsx
pref_code = """import React, { useState } from 'react';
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
"""

# 6. ManageSubscription.jsx
manage_sub_code = """import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, Pause, Trash2, CalendarDays, RefreshCw } from 'lucide-react';
import { 
  updateSubscriptionStatus, 
  cancelSubscription, 
  clearSubscription,
  skipNextShipment,
  shipNow
} from '../../../store/mealSlice';
import StatusBadge from '../../../../shared/components/StatusBadge';
import EmptyState from '../../../../shared/components/EmptyState';

const ManageSubscription = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { subscription } = useSelector((state) => state.meals);

  const [simulatedTimeline, setSimulatedTimeline] = useState([
    { title: 'Billing Cycle Started', date: '2026-06-10', desc: 'Paid ₹3,499 for Monthly Deluxe Plan.' },
    { title: 'Subscription Activated', date: '2026-06-10', desc: 'Buddy profile linked.' }
  ]);

  const handlePause = () => {
    dispatch(updateSubscriptionStatus({ status: 'paused' }));
  };

  const handleResume = () => {
    dispatch(updateSubscriptionStatus({ status: 'active' }));
  };

  const handleCancel = () => {
    if (window.confirm('Are you sure you want to cancel?')) {
      dispatch(cancelSubscription());
    }
  };

  const handleSkip = () => {
    dispatch(skipNextShipment());
    setSimulatedTimeline(prev => [
      { title: 'Shipment Skipped', date: new Date().toISOString().split('T')[0], desc: 'Next scheduled package pushed forward.' },
      ...prev
    ]);
  };

  const handleShipNow = () => {
    dispatch(shipNow());
    alert('Immediate order placed! Check Live Tracking.');
    navigate('/track');
  };

  if (!subscription || subscription.status === 'none') {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <EmptyState
          type="no-subscription"
          title="No Subscription Active"
          description="Explore our tailored veterinarian plans to nourish your pet."
          actionText="Browse Plans"
          onAction={() => navigate('/plans')}
        />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button 
          onClick={() => navigate('/')}
          className="p-2 rounded-xl border border-pet-border bg-white text-text-muted hover:bg-pet-sky hover:text-primary transition-all duration-300 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#FF5C00] block">Autoship Settings</span>
          <h2 className="text-xl font-extrabold text-text-dark">Subscription Management</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-pet-pink rounded-3xl p-6 border border-pet-border/60 shadow-sm space-y-5">
            <div className="flex justify-between items-center border-b border-pet-border pb-4">
              <div>
                <span className="text-[9px] text-text-muted block">ID: {subscription.id}</span>
                <h3 className="text-sm font-bold text-text-dark">{subscription.planName}</h3>
              </div>
              <StatusBadge status={subscription.status} />
            </div>

            {subscription.status === 'active' && (
              <div className="grid grid-cols-2 gap-3 border-t border-pet-border/30 pt-4">
                <button
                  onClick={handleSkip}
                  className="py-3 px-4 bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CalendarDays className="w-4 h-4" /> Skip Next Box
                </button>
                <button
                  onClick={handleShipNow}
                  className="py-3 px-4 bg-teal-50 hover:bg-teal-100 text-primary border border-teal-200 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" /> Ship Now
                </button>
              </div>
            )}

            <div className="border-t border-pet-border/30 pt-4 flex gap-3">
              {subscription.status === 'paused' ? (
                <button
                  onClick={handleResume}
                  className="flex-1 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Play className="w-4 h-4" /> Resume Subscription
                </button>
              ) : subscription.status === 'active' ? (
                <button
                  onClick={handlePause}
                  className="flex-1 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Pause className="w-4 h-4" /> Pause Subscription
                </button>
              ) : null}

              {subscription.status !== 'cancelled' && (
                <button
                  onClick={handleCancel}
                  className="flex-1 py-3 bg-white hover:bg-red-50 border border-red-200 text-red-600 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" /> Cancel Subscription
                </button>
              )}
            </div>
          </div>

          <div className="bg-pet-pink rounded-3xl p-6 border border-pet-border/60 shadow-sm space-y-4">
            <h3 className="text-xs font-extrabold text-text-dark uppercase tracking-wider">Audit History Logs</h3>
            <div className="relative pl-6 border-l border-pet-border/80 space-y-5 ml-2 py-1">
              {simulatedTimeline.map((item, idx) => (
                <div key={idx} className="relative">
                  <span className="absolute -left-[29px] top-0.5 w-2.5 h-2.5 rounded-full bg-primary border-2 border-white"></span>
                  <div className="text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-text-dark">{item.title}</span>
                      <span className="text-[9px] text-text-muted bg-pet-cream px-1.5 py-0.5 rounded border border-pet-border/50">
                        {item.date}
                      </span>
                    </div>
                    <p className="text-[10px] text-text-muted mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageSubscription;
"""

# 7. Tracking.jsx
tracking_code = """import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { simulateDeliveryProgress } from '../../../store/mealSlice';
import DeliveryCard from '../components/DeliveryCard';
import Timeline from '../components/Timeline';
import EmptyState from '../../../../shared/components/EmptyState';

const Tracking = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { activeDelivery, subscription } = useSelector((state) => state.meals);

  const handleSimulate = (progress, status, eta) => {
    dispatch(simulateDeliveryProgress({ progress, status, eta }));
  };

  const hasSubscription = subscription && subscription.status !== 'none';
  const hasActiveDelivery = activeDelivery && activeDelivery.status !== 'none';

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('/')}
            className="p-2 rounded-xl border border-pet-border bg-white text-text-muted hover:bg-pet-sky hover:text-primary transition-all duration-300 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-primary block">Live Tracker</span>
            <h2 className="text-xl font-extrabold text-text-dark">Track Delivery</h2>
          </div>
        </div>
      </div>

      {!hasSubscription ? (
        <EmptyState
          type="no-subscription"
          title="No Subscription Active"
          description="Please activate a subscription plan to start tracking gourmet meal deliveries."
          actionText="Browse Plans"
          onAction={() => navigate('/plans')}
        />
      ) : !hasActiveDelivery ? (
        <EmptyState
          type="no-deliveries"
          title="No Active Orders"
          description="There is no delivery active right now."
          actionText="Go to Dashboard"
          onAction={() => navigate('/')}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="bg-pet-pink rounded-3xl p-6 border border-pet-border/60 shadow-sm space-y-5">
            <h3 className="text-xs font-extrabold text-text-dark uppercase tracking-wider border-b border-pet-border pb-3">
              Delivery Steps
            </h3>
            
            <Timeline currentStatus={activeDelivery.status} />
          </div>

          <div className="lg:col-span-2 space-y-6">
            <DeliveryCard 
              activeDelivery={activeDelivery} 
              onSimulateProgress={handleSimulate}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Tracking;
"""

# 8. History.jsx
history_code = """import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar } from 'lucide-react';
import StatusBadge from '../../../../shared/components/StatusBadge';

const History = () => {
  const navigate = useNavigate();
  const { history } = useSelector((state) => state.meals);

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button 
          onClick={() => navigate('/')}
          className="p-2 rounded-xl border border-pet-border bg-white text-text-muted hover:bg-pet-sky hover:text-primary transition-all duration-300 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#FF5C00] block">Delivered Orders</span>
          <h2 className="text-xl font-extrabold text-text-dark">Meal History Logs</h2>
        </div>
      </div>

      <div className="space-y-4">
        {history.map((record) => (
          <div key={record.id} className="bg-pet-pink rounded-3xl p-5 border border-pet-border/60 flex flex-col md:flex-row justify-between gap-4 items-start md:items-center shadow-xs">
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl bg-pet-accent flex items-center justify-center text-2xl select-none shrink-0 border border-pet-border/50">
                📦
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-black text-text-dark">Delivery ID: {record.id}</h4>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {record.items.map((it, idx) => (
                    <span key={idx} className="text-[9px] font-bold text-text-muted bg-white border border-pet-border px-1.5 py-0.5 rounded">
                      {it.name} (Qty: {it.qty})
                    </span>
                  ))}
                </div>
                <p className="text-[10px] text-text-muted font-bold">Cost Rate: ₹{record.cost} • Delivery Date: {record.date}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto border-t md:border-t-0 border-pet-border/30 pt-3 md:pt-0 justify-between md:justify-end">
              <StatusBadge status={record.status} />
              {!record.feedbackSubmitted ? (
                <button
                  onClick={() => navigate(`/feedback/${record.id}`)}
                  className="px-3 py-1.5 bg-primary text-white text-[10px] font-black rounded-lg hover:bg-primary-dark cursor-pointer transition-all shadow-xs"
                >
                  Leave Review
                </button>
              ) : (
                <div className="text-right">
                  <span className="text-[9px] text-emerald-600 font-extrabold block">Review Logged</span>
                  <span className="text-[10px] text-text-muted">⭐ {record.rating}.0</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;
"""

# 9. Feedback.jsx
feedback_code = """import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import { submitFeedback } from '../../../store/mealSlice';
import RatingStars from '../../../../shared/components/RatingStars';

const Feedback = () => {
  const { deliveryId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [rating, setRating] = useState(5);
  const [comments, setComments] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      dispatch(submitFeedback({ deliveryId, rating, comments }));
      setSubmitting(false);
      navigate('/history');
    }, 1000);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button 
          onClick={() => navigate('/history')}
          className="p-2 rounded-xl border border-pet-border bg-white text-text-muted hover:bg-pet-sky hover:text-primary transition-all duration-300 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#FF5C00] block">Review Submission</span>
          <h2 className="text-xl font-extrabold text-text-dark">Order Review</h2>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-pet-pink rounded-3xl p-6 border border-pet-border/60 space-y-5">
        <div className="space-y-2">
          <label className="text-[10px] text-text-muted font-black uppercase tracking-wider block">Star Rating</label>
          <div className="flex gap-1.5 items-center">
            {[1, 2, 3, 4, 5].map(val => (
              <button
                key={val}
                type="button"
                onClick={() => setRating(val)}
                className="text-2xl cursor-pointer hover:scale-110 transition-transform"
              >
                {val <= rating ? '⭐' : '☆'}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] text-text-muted font-black uppercase block">Feedback Comments</label>
          <textarea
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            placeholder="Tell us what Buddy loved about this fresh food shipment..."
            rows="4"
            className="w-full text-xs font-bold text-text-dark p-3 rounded-xl border border-pet-border bg-pet-cream focus:outline-none resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-orange-400 to-[#FF5C00] text-white rounded-xl text-[10px] font-black shadow-md flex items-center justify-center gap-1.5 cursor-pointer transition-all"
        >
          <Send className="w-4 h-4" /> Submit Feedback Review
        </button>
      </form>
    </div>
  );
};

export default Feedback;
"""

# Write all meals components
with open(os.path.join(meals_comp_dir, "MealCard.jsx"), "w", encoding="utf-8") as f:
    f.write(meal_card_code)
with open(os.path.join(meals_comp_dir, "SubscriptionCard.jsx"), "w", encoding="utf-8") as f:
    f.write(sub_card_code)
with open(os.path.join(meals_comp_dir, "DeliveryCard.jsx"), "w", encoding="utf-8") as f:
    f.write(delivery_card_code)
with open(os.path.join(meals_comp_dir, "Timeline.jsx"), "w", encoding="utf-8") as f:
    f.write(timeline_code)
with open(os.path.join(meals_comp_dir, "SkeletonLoader.jsx"), "w", encoding="utf-8") as f:
    f.write(skeleton_code)
with open(os.path.join(meals_comp_dir, "PlanCard.jsx"), "w", encoding="utf-8") as f:
    f.write(plan_card_code)
with open(os.path.join(meals_comp_dir, "PreferenceSelector.jsx"), "w", encoding="utf-8") as f:
    f.write(pref_selector_code)

# Write all meals screens
with open(os.path.join(meals_screens_dir, "Dashboard.jsx"), "w", encoding="utf-8") as f:
    f.write(dashboard_code)
with open(os.path.join(meals_screens_dir, "FreeTrial.jsx"), "w", encoding="utf-8") as f:
    f.write(freetrial_code)
with open(os.path.join(meals_screens_dir, "Plans.jsx"), "w", encoding="utf-8") as f:
    f.write(plans_code)
with open(os.path.join(meals_screens_dir, "ConfigureMeal.jsx"), "w", encoding="utf-8") as f:
    f.write(configure_code)
with open(os.path.join(meals_screens_dir, "Preferences.jsx"), "w", encoding="utf-8") as f:
    f.write(pref_code)
with open(os.path.join(meals_screens_dir, "ManageSubscription.jsx"), "w", encoding="utf-8") as f:
    f.write(manage_sub_code)
with open(os.path.join(meals_screens_dir, "Tracking.jsx"), "w", encoding="utf-8") as f:
    f.write(tracking_code)
with open(os.path.join(meals_screens_dir, "History.jsx"), "w", encoding="utf-8") as f:
    f.write(history_code)
with open(os.path.join(meals_screens_dir, "Feedback.jsx"), "w", encoding="utf-8") as f:
    f.write(feedback_code)

print("Meals components and screens written successfully.")
