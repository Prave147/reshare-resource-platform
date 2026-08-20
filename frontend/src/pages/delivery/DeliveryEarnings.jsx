import React, { useState, useEffect } from 'react';
import { deliveryService } from '../../services/deliveryService';
import Loader from '../../components/common/Loader';
import { DollarSign, Truck, Route } from 'lucide-react';

export const DeliveryEarnings = () => {
  const [data, setData] = useState({ totalEarnings: 0, totalDeliveries: 0, totalDistance: 0, tasks: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEarnings = async () => {
      try {
        const res = await deliveryService.getEarnings();
        if (res.success) setData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchEarnings();
  }, []);

  if (loading) return <Loader label="Calculating partner earnings..." />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <DollarSign className="w-6 h-6 text-emerald-600" />
          Delivery Partner Earnings & Settlement
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Detailed breakdown of total delivery fees earned through completed resource transport.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
        <div className="p-6 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1">
          <DollarSign className="w-8 h-8 text-emerald-600 mx-auto" />
          <div className="text-3xl font-extrabold text-emerald-600">₹{data.totalEarnings}</div>
          <p className="text-xs font-bold text-slate-500 uppercase">Total Earnings</p>
        </div>

        <div className="p-6 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1">
          <Truck className="w-8 h-8 text-blue-600 mx-auto" />
          <div className="text-3xl font-extrabold text-slate-900">{data.totalDeliveries}</div>
          <p className="text-xs font-bold text-slate-500 uppercase">Completed Deliveries</p>
        </div>

        <div className="p-6 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1">
          <Route className="w-8 h-8 text-amber-500 mx-auto" />
          <div className="text-3xl font-extrabold text-slate-900">{data.totalDistance} km</div>
          <p className="text-xs font-bold text-slate-500 uppercase">Total Distance</p>
        </div>
      </div>
    </div>
  );
};

export default DeliveryEarnings;
