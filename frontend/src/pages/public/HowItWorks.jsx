import React from 'react';
import { Link } from 'react-router-dom';
import { Gift, Tag, Truck, ShieldCheck, ArrowRight } from 'lucide-react';

export const HowItWorks = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          How ReShare Works
        </h1>
        <p className="text-slate-500 text-sm max-w-xl mx-auto">
          ReShare bridges community providers with individuals, NGOs, schools, and delivery partners for sustainable resource reuse.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-6 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-3">
          <div className="w-10 h-10 bg-emerald-100 text-emerald-700 font-bold rounded-xl flex items-center justify-center text-lg">
            🎁
          </div>
          <h3 className="text-lg font-bold text-slate-900">1. Free Resource Redistribution</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Providers list usable items at <strong>₹0 price</strong> (books, school bags, furniture, food, clothes). Recipients pay ₹0 for the resource itself.
          </p>
        </div>

        <div className="p-6 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-3">
          <div className="w-10 h-10 bg-amber-100 text-amber-700 font-bold rounded-xl flex items-center justify-center text-lg">
            🏷️
          </div>
          <h3 className="text-lg font-bold text-slate-900">2. Affordable Second-Hand Exchange</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Usable second-hand items like laptops, monitors, or study desks can be listed at reasonable prices. The provider receives the resource amount.
          </p>
        </div>

        <div className="p-6 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-3">
          <div className="w-10 h-10 bg-blue-100 text-blue-700 font-bold rounded-xl flex items-center justify-center text-lg">
            🚚
          </div>
          <h3 className="text-lg font-bold text-slate-900">3. Self Pickup vs Delivery</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Recipients choose between <strong>Self Pickup</strong> (₹0 delivery fee) or <strong>Request Delivery</strong>. Resource price and delivery fee are always displayed separately.
          </p>
        </div>

        <div className="p-6 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-3">
          <div className="w-10 h-10 bg-purple-100 text-purple-700 font-bold rounded-xl flex items-center justify-center text-lg">
            🤝
          </div>
          <h3 className="text-lg font-bold text-slate-900">4. Delivery Partners & OTP Verification</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Verified Delivery Partners pick up items using a 4-digit Provider OTP and complete delivery using a Recipient OTP.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
