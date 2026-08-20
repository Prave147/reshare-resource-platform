import React from 'react';
import { BarChart3, Users, Building2 } from 'lucide-react';

export const NgoImpact = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-purple-600" />
          NGO Community Aid Impact
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Empowering community members and educational projects through resource redistribution.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
        <div className="p-6 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-2">
          <Users className="w-8 h-8 text-purple-600 mx-auto" />
          <div className="text-3xl font-extrabold text-slate-900">350+</div>
          <p className="text-xs font-bold text-slate-500 uppercase">Children Supported</p>
        </div>

        <div className="p-6 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-2">
          <Building2 className="w-8 h-8 text-emerald-600 mx-auto" />
          <div className="text-3xl font-extrabold text-slate-900">12</div>
          <p className="text-xs font-bold text-slate-500 uppercase">Drives Conducted</p>
        </div>

        <div className="p-6 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-2">
          <div className="text-3xl font-extrabold text-amber-600">₹45,000</div>
          <p className="text-xs font-bold text-slate-500 uppercase">Value of Goods Reused</p>
        </div>
      </div>
    </div>
  );
};

export default NgoImpact;
