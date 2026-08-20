import React, { useState } from 'react';
import { MapPin, Navigation, CheckCircle2, Key, Truck, ShieldCheck, ArrowRight } from 'lucide-react';

const STAGES = [
  { key: 'ASSIGNED', label: 'Assigned', step: 1 },
  { key: 'PICKUP_STARTED', label: 'Heading to Pickup', step: 2 },
  { key: 'PICKED_UP', label: 'In Transit', step: 3 },
  { key: 'DELIVERED', label: 'Delivered', step: 4 },
  { key: 'COMPLETED', label: 'Completed', step: 5 }
];

export const DeliveryProgress = ({
  task,
  onStartPickup,
  onConfirmPickup,
  onConfirmDelivery,
  loadingAction
}) => {
  const [otpInput, setOtpInput] = useState('');
  const [otpError, setOtpError] = useState('');

  if (!task) return null;

  const currentStatus = task.status;
  const currentStageIndex = STAGES.findIndex((s) => s.key === currentStatus);
  const activeStep = currentStageIndex !== -1 ? currentStageIndex + 1 : 1;

  const handleOtpSubmit = (e, type) => {
    e.preventDefault();
    if (!otpInput.trim() || otpInput.trim().length !== 6) {
      setOtpError('Please enter a valid 6-digit OTP code.');
      return;
    }
    setOtpError('');
    if (type === 'pickup') {
      onConfirmPickup(task._id, otpInput.trim());
    } else {
      onConfirmDelivery(task._id, otpInput.trim());
    }
    setOtpInput('');
  };

  return (
    <div className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-7 shadow-lg space-y-6 min-w-0">
      {/* Header with Title & Compensation Badge */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-4 border-b border-slate-100 min-w-0">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-extrabold uppercase tracking-wider">
              🚚 Active Transportation Job
            </span>
            <span className="text-xs text-slate-400 font-medium">Task #{task._id.slice(-6)}</span>
          </div>
          <h3 className="text-lg font-extrabold text-slate-900 mt-1 truncate" title={task.request?.resource?.title || 'Resource'}>
            {task.request?.resource?.title || 'Resource Package'}
          </h3>
        </div>

        <div className="flex items-baseline gap-2 bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-2xl flex-shrink-0">
          <span className="text-xs font-bold text-emerald-800 uppercase">Your Payout:</span>
          <span className="text-xl font-black text-emerald-600">₹{task.deliveryFee}</span>
        </div>
      </div>

      {/* Visual Stepper Tracker */}
      <div className="relative py-2">
        <div className="hidden sm:block absolute top-1/2 left-0 right-0 h-1 bg-slate-100 -translate-y-1/2 z-0" />
        <div
          className="hidden sm:block absolute top-1/2 left-0 h-1 bg-emerald-500 -translate-y-1/2 z-0 transition-all duration-500"
          style={{ width: `${((Math.max(activeStep, 1) - 1) / (STAGES.length - 1)) * 100}%` }}
        />

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 relative z-10">
          {STAGES.map((stage, idx) => {
            const isCompleted = activeStep > stage.step;
            const isCurrent = activeStep === stage.step;

            return (
              <div key={stage.key} className="flex flex-col sm:items-center text-left sm:text-center gap-1.5 min-w-0">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-extrabold text-xs transition-all duration-300 ${
                    isCompleted
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                      : isCurrent
                      ? 'bg-blue-600 text-white ring-4 ring-blue-100 shadow-md'
                      : 'bg-slate-100 text-slate-400 border border-slate-200'
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : stage.step}
                </div>
                <span
                  className={`text-[11px] font-bold truncate ${
                    isCurrent ? 'text-blue-700' : isCompleted ? 'text-slate-800' : 'text-slate-400'
                  }`}
                >
                  {stage.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pickup & Destination Details Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-slate-50 border border-slate-200/80 rounded-2xl text-xs">
        <div className="space-y-1.5 min-w-0">
          <div className="flex items-center gap-1.5 font-bold text-slate-700 uppercase tracking-wider text-[10px]">
            <MapPin className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
            <span>1. Pickup Location</span>
          </div>
          <p className="font-extrabold text-slate-900 truncate">{task.provider?.name || 'Provider'}</p>
          <p className="text-slate-600 truncate">{task.pickupLocation?.address || 'Pickup Address'}</p>
          <p className="text-slate-500 font-medium">{task.pickupLocation?.city}, {task.pickupLocation?.state}</p>
        </div>

        <div className="space-y-1.5 min-w-0 md:border-l md:border-slate-200 md:pl-4">
          <div className="flex items-center gap-1.5 font-bold text-slate-700 uppercase tracking-wider text-[10px]">
            <Navigation className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
            <span>2. Delivery Destination</span>
          </div>
          <p className="font-extrabold text-slate-900 truncate">{task.recipient?.name || 'Recipient'}</p>
          <p className="text-slate-600 truncate">{task.deliveryLocation?.address || 'Delivery Address'}</p>
          <p className="text-slate-500 font-medium">{task.deliveryLocation?.city}, {task.deliveryLocation?.state}</p>
        </div>
      </div>

      {/* Stage-Aware Actions & OTP Handshake Form */}
      <div className="p-4 bg-blue-50/70 border border-blue-200/80 rounded-2xl space-y-3">
        {currentStatus === 'ASSIGNED' && (
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <h4 className="text-sm font-bold text-blue-950">Step 1: Start Moving to Pickup Location</h4>
              <p className="text-xs text-blue-700 mt-0.5">
                Notify the Provider ({task.provider?.name}) that you are on the way.
              </p>
            </div>
            <button
              onClick={() => onStartPickup(task._id)}
              disabled={loadingAction}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow-md transition-all whitespace-nowrap disabled:opacity-50 flex items-center gap-1.5"
            >
              <Truck className="w-4 h-4" />
              <span>Start Pickup Trip</span>
            </button>
          </div>
        )}

        {currentStatus === 'PICKUP_STARTED' && (
          <form onSubmit={(e) => handleOtpSubmit(e, 'pickup')} className="space-y-3">
            <div>
              <h4 className="text-sm font-bold text-blue-950">Step 2: Collect Item & Verify Pickup OTP</h4>
              <p className="text-xs text-blue-700 mt-0.5">
                Ask the provider for their 6-digit Provider OTP to confirm you received the item.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 max-w-md">
              <div className="relative flex-1">
                <Key className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  maxLength={6}
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter 6-digit Pickup OTP"
                  className="w-full pl-9 pr-3 py-2 bg-white border border-blue-300 rounded-xl text-xs font-mono font-bold tracking-widest text-slate-900 outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={loadingAction || otpInput.length !== 6}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-xs transition-colors disabled:opacity-50 flex items-center justify-center gap-1"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Confirm Pickup</span>
              </button>
            </div>
            {otpError && <p className="text-xs text-red-600 font-bold">{otpError}</p>}
          </form>
        )}

        {currentStatus === 'PICKED_UP' && (
          <form onSubmit={(e) => handleOtpSubmit(e, 'delivery')} className="space-y-3">
            <div>
              <h4 className="text-sm font-bold text-blue-950">Step 3: Handover to Recipient & Enter Delivery OTP</h4>
              <p className="text-xs text-blue-700 mt-0.5">
                Hand over the package to {task.recipient?.name} and enter the 6-digit Delivery OTP sent to them.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 max-w-md">
              <div className="relative flex-1">
                <Key className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  maxLength={6}
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter 6-digit Delivery OTP"
                  className="w-full pl-9 pr-3 py-2 bg-white border border-blue-300 rounded-xl text-xs font-mono font-bold tracking-widest text-slate-900 outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={loadingAction || otpInput.length !== 6}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-xs transition-colors disabled:opacity-50 flex items-center justify-center gap-1"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Complete Delivery</span>
              </button>
            </div>
            {otpError && <p className="text-xs text-red-600 font-bold">{otpError}</p>}
          </form>
        )}

        {currentStatus === 'DELIVERED' && (
          <div className="flex items-center gap-3 text-emerald-900 text-xs font-medium">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            <span>
              Package delivered! Waiting for recipient final confirmation. Your earnings (₹{task.deliveryFee}) are logged.
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeliveryProgress;
