import React from 'react';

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
