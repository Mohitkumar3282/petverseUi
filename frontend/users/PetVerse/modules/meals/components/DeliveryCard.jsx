import React from 'react';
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
