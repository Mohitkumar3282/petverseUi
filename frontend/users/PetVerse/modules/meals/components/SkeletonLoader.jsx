import React from 'react';

const SkeletonLoader = ({ type }) => {
  return (
    <div className="space-y-4 animate-pulse">
      {type === 'dashboard' ? (
        <div className="space-y-6">
          <div className="h-24 bg-gray-200 rounded-3xl"></div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 h-72 bg-gray-200 rounded-3xl"></div>
            <div className="h-72 bg-gray-200 rounded-3xl"></div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-48 bg-gray-200 rounded-3xl"></div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SkeletonLoader;
