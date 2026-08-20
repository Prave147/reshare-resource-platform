import React from 'react';
import { BarChart3, Heart, Users, Repeat } from 'lucide-react';

export const ProviderImpact = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-emerald-600" />
          Provider Impact Analytics
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Track the environmental and social contribution of your shared resources.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
        <div className="p-6 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-2">
          <Repeat className="w-8 h-8 text-emerald-600 mx-auto" />
          <div className="text-3xl font-extrabold text-slate-900">42</div>
          <p className="text-xs font-bold text-slate-500 uppercase">Items Redistributed</p>
        </div>

        <div className="p-6 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-2">
          <Users className="w-8 h-8 text-blue-600 mx-auto" />
          <div className="text-3xl font-extrabold text-slate-900">128</div>
          <p className="text-xs font-bold text-slate-500 uppercase">People Impacted</p>
        </div>

        <div className="p-6 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-2">
          <Heart className="w-8 h-8 text-red-500 mx-auto" />
          <div className="text-3xl font-extrabold text-slate-900">15</div>
          <p className="text-xs font-bold text-slate-500 uppercase">NGO Drives Supported</p>
        </div>
      </div>
    </div>
  );
};

export default ProviderImpact;
