import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { deliveryService } from '../../services/deliveryService';
import { useNotifications } from '../../context/NotificationContext';
import Badge from '../../components/common/Badge';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { Truck, MapPin, Key, CheckCircle2, ArrowRight } from 'lucide-react';

export const ActiveDelivery = () => {
  const [activeTask, setActiveTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [pickupOtpInput, setPickupOtpInput] = useState('');
  const [deliveryOtpInput, setDeliveryOtpInput] = useState('');
  const [verifying, setVerifying] = useState(false);

  const { addToast } = useNotifications();
  const navigate = useNavigate();

  const fetchActive = async () => {
    setLoading(true);
    try {
      const res = await deliveryService.getActiveDelivery();
      if (res.success) {
        setActiveTask(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActive();
  }, []);

  const handleStartPickup = async () => {
    try {
      const res = await deliveryService.startPickup(activeTask._id);
      if (res.success) {
        addToast('Status updated: En route to Provider Pickup Location!', 'info');
        fetchActive();
      }
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleVerifyPickup = async (e) => {
    e.preventDefault();
    if (!pickupOtpInput.trim()) return;
    setVerifying(true);
    try {
      const res = await deliveryService.confirmPickup(activeTask._id, pickupOtpInput.trim());
      if (res.success) {
        addToast('Pickup confirmed! Resource package picked up.', 'success');
        setPickupOtpInput('');
        fetchActive();
      }
    } catch (err) {
      addToast(err.message || 'Invalid Pickup OTP', 'error');
    } finally {
      setVerifying(false);
    }
  };

  const handleVerifyDelivery = async (e) => {
    e.preventDefault();
    if (!deliveryOtpInput.trim()) return;
    setVerifying(true);
    try {
      const res = await deliveryService.confirmDelivery(activeTask._id, deliveryOtpInput.trim());
      if (res.success) {
        addToast('Delivery completed! Earnings added to your account.', 'success');
        setDeliveryOtpInput('');
        navigate('/delivery/earnings');
      }
    } catch (err) {
      addToast(err.message || 'Invalid Delivery OTP', 'error');
    } finally {
      setVerifying(false);
    }
  };

  if (loading) return <Loader label="Fetching active transit status..." />;

  if (!activeTask) {
    return (
      <EmptyState
        title="No active delivery task in transit"
        description="Accept a task from the available list to start a pickup and delivery run."
        actionText="View Available Tasks"
        onAction={() => navigate('/delivery/tasks')}
      />
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <Truck className="w-6 h-6 text-blue-600" />
          Active Delivery Transit Tracker
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Perform OTP handshakes with the Provider and Recipient to complete the delivery task.
        </p>
      </div>

      {/* Task Summary Card */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-md">
              Task #{activeTask._id.slice(-6)}
            </span>
            <h3 className="text-base font-bold text-slate-900 mt-1">
              {activeTask.request?.resource?.title || 'Resource Package'}
            </h3>
          </div>
          <Badge type={activeTask.status} />
        </div>

        {/* Locations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
            <span className="font-bold text-slate-900 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-amber-500" />
              1. PICKUP FROM PROVIDER
            </span>
            <p className="font-bold text-slate-900">{activeTask.provider?.name}</p>
            <p className="text-slate-500">{activeTask.pickupLocation?.address}</p>
            <p className="text-slate-500 font-semibold pt-1">Phone: {activeTask.provider?.phone}</p>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
            <span className="font-bold text-slate-900 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-500" />
              2. DELIVER TO RECIPIENT
            </span>
            <p className="font-bold text-slate-900">{activeTask.recipient?.name}</p>
            <p className="text-slate-500">{activeTask.deliveryLocation?.address}</p>
            <p className="text-slate-500 font-semibold pt-1">Phone: {activeTask.recipient?.phone}</p>
          </div>
        </div>

        {/* Step 1: Start Pickup */}
        {activeTask.status === 'ASSIGNED' && (
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl text-center space-y-3">
            <p className="text-xs font-bold text-blue-900">
              Ready to start your pickup journey to the Provider location?
            </p>
            <button
              onClick={handleStartPickup}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow-md"
            >
              START PICKUP JOURNEY
            </button>
          </div>
        )}

        {/* Step 2: Pickup OTP Verification */}
        {activeTask.status === 'PICKUP_STARTED' && (
          <form onSubmit={handleVerifyPickup} className="p-4 bg-amber-50 border border-amber-200 rounded-xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
              <Key className="w-4 h-4 text-amber-600" />
              <span>Enter Provider's 4-Digit Pickup OTP:</span>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                maxLength={4}
                required
                value={pickupOtpInput}
                onChange={(e) => setPickupOtpInput(e.target.value)}
                placeholder="1234"
                className="w-32 px-4 py-2 bg-white border border-amber-300 font-mono font-extrabold text-base tracking-widest rounded-xl text-center outline-none"
              />
              <button
                type="submit"
                disabled={verifying}
                className="px-6 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-md disabled:opacity-50"
              >
                {verifying ? 'Verifying...' : 'VERIFY PICKUP OTP'}
              </button>
            </div>
            <p className="text-[11px] text-amber-700">
              * Ask the Provider for their 4-digit Pickup OTP displayed on their request management dashboard.
            </p>
          </form>
        )}

        {/* Step 3: Delivery OTP Verification */}
        {activeTask.status === 'PICKED_UP' && (
          <form onSubmit={handleVerifyDelivery} className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
              <Key className="w-4 h-4 text-emerald-600" />
              <span>Enter Recipient's 4-Digit Delivery OTP:</span>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                maxLength={4}
                required
                value={deliveryOtpInput}
                onChange={(e) => setDeliveryOtpInput(e.target.value)}
                placeholder="5678"
                className="w-32 px-4 py-2 bg-white border border-emerald-300 font-mono font-extrabold text-base tracking-widest rounded-xl text-center outline-none"
              />
              <button
                type="submit"
                disabled={verifying}
                className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md disabled:opacity-50"
              >
                {verifying ? 'Verifying...' : 'VERIFY DELIVERY OTP'}
              </button>
            </div>
            <p className="text-[11px] text-emerald-700">
              * Ask the Recipient for their 4-digit Delivery OTP upon handing over the resource package.
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default ActiveDelivery;
