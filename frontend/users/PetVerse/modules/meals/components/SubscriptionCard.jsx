import React from 'react';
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
