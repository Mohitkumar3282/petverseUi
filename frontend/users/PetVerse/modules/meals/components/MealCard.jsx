import React from 'react';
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
