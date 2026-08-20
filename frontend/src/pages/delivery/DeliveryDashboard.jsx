import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { deliveryService } from '../../services/deliveryService';
import { useNotifications } from '../../context/NotificationContext';
import DashboardHero from '../../components/common/DashboardHero';
import StatCard from '../../components/common/StatCard';
import DashboardSkeleton from '../../components/common/DashboardSkeleton';
import DeliveryProgress from '../../components/delivery/DeliveryProgress';
import EmptyState from '../../components/common/EmptyState';
import {
  Truck,
  MapPin,
  CheckCircle2,
  DollarSign,
  ArrowRight,
  Navigation,
  Clock,
  ShieldCheck,
  Package,
  Sparkles
} from 'lucide-react';

export const DeliveryDashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [activeTask, setActiveTask] = useState(null);
  const [earningsData, setEarningsData] = useState({ totalEarnings: 0, totalDeliveries: 0, totalDistance: 0 });
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const { addToast } = useNotifications();

  const loadDeliveryData = async () => {
    try {
      const [taskRes, activeRes, earnRes, histRes] = await Promise.all([
        deliveryService.getAvailableTasks(),
        deliveryService.getActiveDelivery(),
        deliveryService.getEarnings(),
        deliveryService.getHistory()
      ]);
      if (taskRes.success) setTasks(taskRes.data || []);
      if (activeRes.success) setActiveTask(activeRes.data || null);
      if (earnRes.success) setEarningsData(earnRes.data || { totalEarnings: 0, totalDeliveries: 0, totalDistance: 0 });
      if (histRes.success) setHistory(histRes.data || []);
    } catch (err) {
      console.error(err);
      addToast('Failed to load delivery telemetry.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDeliveryData();
  }, []);

  const handleAcceptTask = async (taskId) => {
    setActionLoading(true);
    try {
      const res = await deliveryService.acceptTask(taskId);
      if (res.success) {
        addToast('Delivery task accepted! Check your active tracker below.', 'success');
        loadDeliveryData();
      }
    } catch (err) {
      addToast(err.message || 'Failed to accept task.', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  const handleStartPickup = async (taskId) => {
    setActionLoading(true);
    try {
      const res = await deliveryService.startPickup(taskId);
      if (res.success) {
        addToast('Pickup trip started! Heading to provider.', 'info');
        loadDeliveryData();
      }
    } catch (err) {
      addToast(err.message || 'Failed to start pickup trip.', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  const handleConfirmPickup = async (taskId, otp) => {
    setActionLoading(true);
    try {
      const res = await deliveryService.confirmPickup(taskId, otp);
      if (res.success) {
        addToast('Pickup OTP verified! Item collected. Now deliver to recipient.', 'success');
        loadDeliveryData();
      }
    } catch (err) {
      addToast(err.message || 'Invalid Provider Pickup OTP.', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  const handleConfirmDelivery = async (taskId, otp) => {
    setActionLoading(true);
    try {
      const res = await deliveryService.confirmDelivery(taskId, otp);
      if (res.success) {
        addToast('Delivery completed successfully! Transport fee added to your earnings.', 'success');
        loadDeliveryData();
      }
    } catch (err) {
      addToast(err.message || 'Invalid Recipient Delivery OTP.', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <DashboardSkeleton statCardsCount={4} />;

  return (
    <div className="space-y-8 min-w-0">
      {/* 1. Delivery Partner Hero */}
      <DashboardHero
        name={user?.name || 'Partner'}
        roleLabel="Delivery & Logistics Portal"
        organizationName={`Vehicle: ${user?.vehicleDetails?.vehicleType || 'Two Wheeler'} (${user?.vehicleDetails?.vehicleNumber || 'Verified'})`}
        subtitle="Transport surplus items from providers to beneficiaries and earn fair compensation for your valuable community service."
        icon={Truck}
        isVerified={user?.isVerified}
        verificationStatus={user?.verificationStatus}
        primaryAction={{
          label: 'Find Delivery Tasks',
          to: '/delivery/tasks',
          icon: Navigation
        }}
        secondaryAction={{
          label: 'Earnings Summary',
          to: '/delivery/earnings',
          icon: DollarSign
        }}
        gradient="from-blue-700 via-indigo-800 to-slate-900"
      />

      {/* 2. Delivery KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 min-w-0">
        <StatCard
          title="Available Tasks"
          value={tasks.length}
          subtext="Nearby transportation jobs"
          icon={Truck}
          color="blue"
          to="/delivery/tasks"
          highlight={tasks.length > 0 && !activeTask}
        />

        <StatCard
          title="Active Transit"
          value={activeTask ? 1 : 0}
          subtext={activeTask ? 'In progress right now' : 'No active deliveries'}
          icon={Navigation}
          color="amber"
          to="/delivery/active"
          trend={activeTask ? 'Active' : null}
          highlight={!!activeTask}
        />

        <StatCard
          title="Completed Trips"
          value={earningsData.totalDeliveries}
          subtext={`${earningsData.totalDistance || 0} km covered`}
          icon={CheckCircle2}
          color="purple"
          to="/delivery/history"
        />

        <StatCard
          title="Transport Earnings"
          value={`₹${earningsData.totalEarnings.toLocaleString()}`}
          subtext="Direct delivery compensation"
          icon={DollarSign}
          color="emerald"
          to="/delivery/earnings"
          trend="Payout"
        />
      </div>

      {/* 3. Live Active Delivery Stepper Card (If task is in progress) */}
      {activeTask && (
        <div className="space-y-3 min-w-0">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
            Current Live Delivery Tracker
          </h3>
          <DeliveryProgress
            task={activeTask}
            onStartPickup={handleStartPickup}
            onConfirmPickup={handleConfirmPickup}
            onConfirmDelivery={handleConfirmDelivery}
            loadingAction={actionLoading}
          />
        </div>
      )}

      {/* 4. Nearby Delivery Opportunities */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-5 sm:p-7 shadow-xs space-y-4 min-w-0">
        <div className="flex justify-between items-center border-b border-slate-100 pb-4 gap-2 min-w-0">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Navigation className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <span>Nearby Delivery Opportunities</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Available transportation jobs in your service area.
            </p>
          </div>

          <Link
            to="/delivery/tasks"
            className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1 flex-shrink-0"
          >
            <span>View All ({tasks.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {tasks.length === 0 ? (
          <div className="p-8 text-center space-y-2 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <p className="text-sm font-bold text-slate-700">No open delivery requests in your area right now.</p>
            <p className="text-xs text-slate-400">
              When community members request delivery for listed resources, tasks will appear here in real-time.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {tasks.slice(0, 4).map((task) => (
              <div
                key={task._id}
                className="p-4 bg-slate-50 border border-slate-200/90 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 min-w-0 hover:bg-white hover:shadow-xs transition-all"
              >
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-blue-100 text-blue-800">
                      {task.request?.resource?.category || 'General'}
                    </span>
                    <span className="text-xs text-slate-500 font-semibold">
                      Estimated Distance: {task.distance || 3.5} km
                    </span>
                  </div>

                  <h4 className="text-sm font-extrabold text-slate-900 truncate" title={task.request?.resource?.title}>
                    {task.request?.resource?.title || 'Resource Package'}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 pt-1">
                    <p className="truncate">
                      <strong>Pickup:</strong> {task.pickupLocation?.address || 'Pickup Point'}
                    </p>
                    <p className="truncate">
                      <strong>Drop-off:</strong> {task.deliveryLocation?.address || 'Delivery Point'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 flex-shrink-0 w-full md:w-auto justify-between md:justify-end pt-2 md:pt-0 border-t md:border-t-0 border-slate-100">
                  <div className="text-left md:text-right">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Compensation</span>
                    <span className="text-lg font-black text-emerald-600">₹{task.deliveryFee}</span>
                  </div>

                  <button
                    onClick={() => handleAcceptTask(task._id)}
                    disabled={actionLoading || !!activeTask}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow-xs transition-colors disabled:opacity-50 flex items-center gap-1.5"
                  >
                    <Truck className="w-4 h-4" />
                    <span>Accept Job</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 5. Recent Delivery History */}
      {history.length > 0 && (
        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 sm:p-7 shadow-xs space-y-4 min-w-0">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3 gap-2 min-w-0">
            <h2 className="text-base font-extrabold text-slate-900 truncate">Recent Completed Deliveries</h2>
            <Link to="/delivery/history" className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1 flex-shrink-0">
              <span>View Full History</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {history.slice(0, 3).map((item) => (
              <div key={item._id} className="py-3 first:pt-0 last:pb-0 flex justify-between items-center text-xs min-w-0">
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-slate-900 truncate">{item.request?.resource?.title || 'Delivered Package'}</p>
                  <p className="text-slate-400 mt-0.5">{new Date(item.updatedAt).toLocaleDateString()}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className="font-extrabold text-emerald-600 text-sm">+₹{item.deliveryFee}</span>
                  <span className="block text-[10px] text-slate-400 font-semibold">Credited</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DeliveryDashboard;
