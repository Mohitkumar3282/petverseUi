import React, { useState } from 'react';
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
import StatusBadge from '../../../shared/components/StatusBadge';
import EmptyState from '../../../shared/components/EmptyState';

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
