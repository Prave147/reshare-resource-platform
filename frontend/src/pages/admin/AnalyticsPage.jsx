import React from 'react';
import { BarChart3, TrendingUp, Users, Package } from 'lucide-react';

export const AnalyticsPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-emerald-600" />
          Platform Analytics & System Trends
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Detailed metrics on resource growth, free vs affordable breakdown, and monthly redistributions.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            Category Redistribution Breakdown
          </h3>
          <div className="space-y-3 text-xs">
            <div>
              <div className="flex justify-between font-bold mb-1"><span>BOOKS & EDUCATION</span><span>40%</span></div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-[40%]"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between font-bold mb-1"><span>ELECTRONICS & DEVICES</span><span>25%</span></div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 w-[25%]"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between font-bold mb-1"><span>FOOD & GROCERIES</span><span>20%</span></div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 w-[20%]"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-4">
          <h3 className="text-base font-bold text-slate-900">Exchange Model Split</h3>
          <div className="flex justify-around items-center pt-4">
            <div className="text-center">
              <div className="text-3xl font-extrabold text-emerald-600">65%</div>
              <span className="text-xs font-bold text-slate-500">FREE ₹0 ITEMS</span>
            </div>
            <div className="text-center">
              <div className="text-3xl font-extrabold text-amber-500">35%</div>
              <span className="text-xs font-bold text-slate-500">AFFORDABLE</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
