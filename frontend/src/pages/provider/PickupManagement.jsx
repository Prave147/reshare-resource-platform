import React, { useState, useEffect } from 'react';
import { requestService } from '../../services/requestService';
import Loader from '../../components/common/Loader';
import { Truck, Key, CheckCircle2 } from 'lucide-react';

export const PickupManagement = () => {
  const [pickups, setPickups] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPickups = async () => {
      try {
        const res = await requestService.getProviderRequests();
        if (res.success) {
          const acceptedList = res.data.filter((r) => ['ACCEPTED', 'PICKUP_SCHEDULED', 'OUT_FOR_DELIVERY', 'PICKED_UP'].includes(r.status));
          setPickups(acceptedList);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPickups();
  }, []);

  if (loading) return <Loader label="Loading pickup tasks..." />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <Truck className="w-6 h-6 text-emerald-600" />
          Pickup Management & OTP Handshake
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Provide your 4-digit Pickup OTP when the assigned Delivery Partner arrives at your address.
        </p>
      </div>

      {pickups.length === 0 ? (
        <div className="p-8 bg-white border border-slate-200/80 rounded-2xl text-center text-xs text-slate-500">
          No active pickups scheduled. Accepted requests requiring delivery or pickup will appear here.
        </div>
      ) : (
        <div className="space-y-4">
          {pickups.map((p) => (
            <div key={p._id} className="p-6 bg-white border border-slate-200/80 rounded-2xl space-y-3 shadow-xs">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-slate-900">{p.resource?.title}</h3>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full uppercase">
                  {p.status}
                </span>
              </div>
              <p className="text-xs text-slate-500">Recipient: {p.requester?.name} • Qty: {p.requestedQuantity}</p>
              {p.pickupOtp && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-2 text-xs font-bold text-amber-900">
                  <Key className="w-4 h-4 text-amber-600" />
                  <span>Your Pickup Verification OTP: <strong className="text-sm font-extrabold text-amber-800">{p.pickupOtp}</strong></span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PickupManagement;
