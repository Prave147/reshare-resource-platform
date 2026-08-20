import React from 'react';

export const DashboardSkeleton = ({ statCardsCount = 4 }) => {
  return (
    <div className="space-y-6 sm:space-y-8 animate-pulse min-w-0">
      {/* Hero Skeleton */}
      <div className="h-48 sm:h-56 bg-slate-200/80 rounded-3xl w-full" />

      {/* KPI Stats Grid Skeleton */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: statCardsCount }).map((_, idx) => (
          <div key={idx} className="h-32 bg-slate-200/80 rounded-2xl p-5 space-y-3">
            <div className="h-4 bg-slate-300 rounded w-1/2" />
            <div className="h-8 bg-slate-300 rounded w-3/4" />
            <div className="h-3 bg-slate-300 rounded w-1/3" />
          </div>
        ))}
      </div>

      {/* Quick Actions / Content Section Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="h-24 bg-slate-200/80 rounded-2xl" />
        <div className="h-24 bg-slate-200/80 rounded-2xl" />
        <div className="h-24 bg-slate-200/80 rounded-2xl" />
      </div>

      {/* Main Section Skeleton */}
      <div className="h-64 bg-slate-200/80 rounded-2xl p-6" />
    </div>
  );
};

export default DashboardSkeleton;
