import React from 'react';

const CategoryBar = ({ selected, onSelect }) => {
  const categories = [
    { name: 'All', icon: '🐾' },
    { name: 'Pet Food', icon: '🥩' },
    { name: 'Treats', icon: '🦴' },
    { name: 'Supplements', icon: '🧴' },
    { name: 'Accessories', icon: '🛏️' },
    { name: 'Toys', icon: '🧸' },
    { name: 'Grooming', icon: '🧼' },
    { name: 'Medicines', icon: '💊' }
  ];

  return (
    <div className="flex gap-3 overflow-x-auto py-2 px-1 scrollbar-thin scrollbar-thumb-pet-sky scrollbar-track-transparent">
      {categories.map((cat) => {
        const isSelected = selected === cat.name;
        return (
          <button
            key={cat.name}
            onClick={() => onSelect(cat.name)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-black whitespace-nowrap border transition-all cursor-pointer ${
              isSelected
                ? 'bg-primary text-white border-primary shadow-sm scale-102'
                : 'bg-white text-text-dark border-pet-border hover:border-text-muted hover:bg-pet-sky/20'
            }`}
          >
            <span>{cat.icon}</span>
            <span>{cat.name}</span>
          </button>
        );
      })}
    </div>
  );
};

export default CategoryBar;
