import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { deliveryService } from '../../services/deliveryService';
import Badge from '../../components/common/Badge';
import Loader from '../../components/common/Loader';
import { Truck, DollarSign, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';

export const DeliveryDashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [activeTask, setActiveTask] = useState(null);
  const [earningsData, setEarningsData] = useState({ totalEarnings: 0, totalDeliveries: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDeliveryData = async () => {
      try {
        const [taskRes, activeRes, earnRes] = await Promise.all([
          deliveryService.getAvailableTasks(),
          deliveryService.getActiveDelivery(),
          deliveryService.getEarnings()
        ]);
        if (taskRes.success) setTasks(taskRes.data);
        if (activeRes.success) setActiveTask(activeRes.data);
        if (earnRes.success) setEarningsData(earnRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadDeliveryData();
  }, []);

  if (loading) return <Loader label="Preparing Delivery Partner Dashboard..." />;

  return (
    <div className="space-y-8">
      {/* Partner Banner */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 rounded-full text-xs font-bold text-blue-100">
            🚚 Delivery Partner Portal
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">{user?.name}</h1>
          <p className="text-xs text-blue-100">
            Vehicle: {user?.vehicleDetails?.vehicleType || 'Two Wheeler'} ({user?.vehicleDetails?.vehicleNumber || 'Verified'})
          </p>
        </div>

        <Link
          to="/delivery/tasks"
          className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
        >
          <span>View Available Tasks ({tasks.length})</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-slate-500 uppercase">Available Tasks</span>
          <p className="text-2xl font-extrabold text-blue-600">{tasks.length}</p>
        </div>

        <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-amber-600 uppercase">Active Transit</span>
          <p className="text-2xl font-extrabold text-amber-600">{activeTask ? 1 : 0}</p>
        </div>

        <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-emerald-600 uppercase">Completed Deliveries</span>
          <p className="text-2xl font-extrabold text-emerald-600">{earningsData.totalDeliveries}</p>
        </div>

        <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-indigo-600 uppercase">Total Earnings</span>
          <p className="text-2xl font-extrabold text-indigo-600">₹{earningsData.totalEarnings}</p>
        </div>
      </div>

      {/* Active Transit Banner if any */}
      {activeTask && (
        <div className="p-5 bg-blue-50 border border-blue-200 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <span className="text-xs font-bold text-blue-800 uppercase tracking-widest bg-blue-100 px-2 py-0.5 rounded-md">
              Active Transit Task
            </span>
            <h3 className="text-sm font-bold text-blue-900 mt-1">
              Resource: {activeTask.request?.resource?.title}
            </h3>
            <p className="text-xs text-blue-700">
              Pickup: {activeTask.pickupLocation?.address} ➔ Delivery: {activeTask.deliveryLocation?.address}
            </p>
          </div>
          <Link
            to="/delivery/active"
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow-xs"
          >
            Open OTP Transit Tracker
          </Link>
        </div>
      )}

      {/* Available Tasks List */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3">
          <h2 className="text-base font-bold text-slate-900">Nearby Transportation Tasks</h2>
          <Link to="/delivery/tasks" className="text-xs font-bold text-blue-600 hover:underline">
            View All Tasks →
          </Link>
        </div>

        {tasks.length === 0 ? (
          <p className="text-xs text-slate-400 py-6 text-center">No available delivery tasks right now.</p>
        ) : (
          <div className="space-y-3">
            {tasks.slice(0, 3).map((task) => (
              <div key={task._id} className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{task.request?.resource?.title || 'Resource Package'}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    📍 {task.pickupLocation?.address} ➔ {task.deliveryLocation?.address} ({task.distance || 3.5} km)
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-base font-extrabold text-emerald-600">₹{task.deliveryFee}</span>
                  <Link
                    to="/delivery/tasks"
                    className="block text-[11px] font-bold text-blue-600 hover:underline mt-0.5"
                  >
                    View Task →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DeliveryDashboard;
