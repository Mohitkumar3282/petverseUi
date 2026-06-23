import React, { useState, useEffect } from 'react';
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
import EmptyState from '../../../shared/components/EmptyState';
import StatusBadge from '../../../shared/components/StatusBadge';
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
