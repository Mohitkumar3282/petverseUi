import React from 'react';
import { Star } from 'lucide-react';

const RatingStars = ({ rating, size = 'sm', max = 5 }) => {
  const stars = [];
  const sizeClasses = {
    xs: 'w-3 h-3',
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };
  const currentSizeClass = sizeClasses[size] || sizeClasses.sm;

  for (let i = 1; i <= max; i++) {
    if (i <= rating) {
      stars.push(<Star key={i} className={`${currentSizeClass} text-amber-400 fill-amber-400`} />);
    } else if (i - 0.5 <= rating) {
      stars.push(
        <div key={i} className="relative inline-block">
          <Star className={`${currentSizeClass} text-gray-200 fill-gray-200`} />
          <div className="absolute top-0 left-0 overflow-hidden w-1/2">
            <Star className={`${currentSizeClass} text-amber-400 fill-amber-400`} />
          </div>
        </div>
      );
    } else {
      stars.push(<Star key={i} className={`${currentSizeClass} text-gray-200 fill-gray-200`} />);
    }
  }

  return <div className="flex items-center gap-0.5">{stars}</div>;
};

export default RatingStars;
