import React from 'react';

const StatusBadge = ({ status }) => {
  const getBadgeStyle = (state) => {
    switch (state.toLowerCase()) {
      case 'active':
      case 'confirmed':
      case 'delivered':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'paused':
      case 'processing':
      case 'pending':
      case 'in transit':
      case 'shipped':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'cancelled':
      case 'failed':
      case 'returned':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <span className={`px-2.5 py-1 text-[10px] font-black tracking-wider uppercase rounded-full border ${getBadgeStyle(status)}`}>
      {status}
    </span>
  );
};

export default StatusBadge;
