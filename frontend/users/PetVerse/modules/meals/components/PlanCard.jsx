import React from 'react';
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
