import React from 'react';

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
