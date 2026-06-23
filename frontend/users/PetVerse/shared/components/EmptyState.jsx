import React from 'react';
import { HelpCircle, ShoppingBag, Calendar, Video, RefreshCw } from 'lucide-react';

const EmptyState = ({ type, title, description, actionText, onAction }) => {
  const getIcon = () => {
    switch (type) {
      case 'cart':
        return <ShoppingBag className="w-10 h-10 text-primary" />;
      case 'calendar':
      case 'appointments':
        return <Calendar className="w-10 h-10 text-primary" />;
      case 'video':
        return <Video className="w-10 h-10 text-primary" />;
      case 'returns':
      case 'refunds':
        return <RefreshCw className="w-10 h-10 text-primary" />;
      default:
        return <HelpCircle className="w-10 h-10 text-primary" />;
    }
  };

  return (
    <div className="bg-pet-pink rounded-3xl p-8 border border-pet-border/60 text-center flex flex-col items-center justify-center space-y-4 max-w-lg mx-auto shadow-xs">
      <div className="w-16 h-16 rounded-full bg-white border border-pet-border/50 flex items-center justify-center shadow-xs">
        {getIcon()}
      </div>
      <div className="space-y-1">
        <h3 className="text-sm font-black text-text-dark">{title}</h3>
        <p className="text-[11px] text-text-muted leading-relaxed font-semibold max-w-sm mx-auto">
          {description}
        </p>
      </div>
      {actionText && (
        <button
          onClick={onAction}
          className="px-5 py-2.5 bg-primary text-white text-[10px] font-black rounded-xl hover:bg-primary-dark shadow-sm transition-all cursor-pointer"
        >
          {actionText}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
