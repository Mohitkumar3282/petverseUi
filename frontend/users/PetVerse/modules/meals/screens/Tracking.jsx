import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { simulateDeliveryProgress } from '../../../store/mealSlice';
import DeliveryCard from '../components/DeliveryCard';
import Timeline from '../components/Timeline';
import EmptyState from '../../../shared/components/EmptyState';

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
