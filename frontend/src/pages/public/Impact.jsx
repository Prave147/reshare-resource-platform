import React from 'react';
import { BarChart3, Users, Building2, PackageCheck } from 'lucide-react';

export const Impact = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold uppercase">
          <BarChart3 className="w-4 h-4" />
          Community Impact Metrics
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900">
          ReShare Platform Impact
        </h1>
        <p className="text-xs text-slate-500 max-w-lg mx-auto">
          Empowering communities, supporting NGOs, and preventing reusable resources from reaching landfills.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
        <div className="p-8 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-2">
          <PackageCheck className="w-8 h-8 text-emerald-600 mx-auto" />
          <div className="text-3xl font-extrabold text-slate-900">2,450+</div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Resources Reused</p>
        </div>

        <div className="p-8 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-2">
          <Users className="w-8 h-8 text-emerald-600 mx-auto" />
          <div className="text-3xl font-extrabold text-slate-900">1,280+</div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">People Supported</p>
        </div>

        <div className="p-8 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-2">
          <Building2 className="w-8 h-8 text-emerald-600 mx-auto" />
          <div className="text-3xl font-extrabold text-slate-900">320+</div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Organizations Helped</p>
        </div>
      </div>
    </div>
  );
};

export default Impact;
