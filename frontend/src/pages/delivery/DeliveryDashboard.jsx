import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { deliveryService } from '../../services/deliveryService';
import Loader from '../../components/common/Loader';
import { ArrowRight } from 'lucide-react';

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
    <div className="space-y-6 sm:space-y-8 min-w-0">
      {/* Partner Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-800 text-white rounded-3xl p-5 sm:p-8 shadow-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 min-w-0">
        <div className="space-y-1.5 min-w-0 flex-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold text-blue-100 max-w-full truncate">
            🚚 Delivery Partner Portal
          </div>
          <h1 className="text-xl sm:text-3xl font-extrabold tracking-tight truncate" title={user?.name}>
            {user?.name}
          </h1>
          <p className="text-xs text-blue-100/90 truncate">
            Vehicle: {user?.vehicleDetails?.vehicleType || 'Two Wheeler'} ({user?.vehicleDetails?.vehicleNumber || 'Verified'})
          </p>
        </div>

        <Link
          to="/delivery/tasks"
          className="px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 whitespace-nowrap flex-shrink-0"
        >
          <span>View Available Tasks ({tasks.length})</span>
          <ArrowRight className="w-4 h-4 flex-shrink-0" />
        </Link>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-4 sm:p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1 min-w-0">
          <span className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-wider block truncate">Available Tasks</span>
          <p className="text-xl sm:text-2xl font-extrabold text-blue-600">{tasks.length}</p>
        </div>

        <div className="p-4 sm:p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1 min-w-0">
          <span className="text-[10px] sm:text-[11px] font-bold text-amber-600 uppercase tracking-wider block truncate">Active Transit</span>
          <p className="text-xl sm:text-2xl font-extrabold text-amber-600">{activeTask ? 1 : 0}</p>
        </div>

        <div className="p-4 sm:p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1 min-w-0">
          <span className="text-[10px] sm:text-[11px] font-bold text-emerald-600 uppercase tracking-wider block truncate">Completed Deliveries</span>
          <p className="text-xl sm:text-2xl font-extrabold text-emerald-600">{earningsData.totalDeliveries}</p>
        </div>

        <div className="p-4 sm:p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1 min-w-0">
          <span className="text-[10px] sm:text-[11px] font-bold text-indigo-600 uppercase tracking-wider block truncate">Total Earnings</span>
          <p className="text-xl sm:text-2xl font-extrabold text-indigo-600">₹{earningsData.totalEarnings}</p>
        </div>
      </div>

      {/* Active Transit Banner if any */}
      {activeTask && (
        <div className="p-4 sm:p-5 bg-blue-50 border border-blue-200 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 min-w-0">
          <div className="min-w-0 space-y-1">
            <span className="text-xs font-bold text-blue-800 uppercase tracking-widest bg-blue-100 px-2 py-0.5 rounded-md inline-block">
              Active Transit Task
            </span>
            <h3 className="text-sm font-bold text-blue-900 truncate" title={activeTask.request?.resource?.title}>
              Resource: {activeTask.request?.resource?.title}
            </h3>
            <p className="text-xs text-blue-700 truncate">
              Pickup: {activeTask.pickupLocation?.address} ➔ Delivery: {activeTask.deliveryLocation?.address}
            </p>
          </div>
          <Link
            to="/delivery/active"
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow-xs whitespace-nowrap flex-shrink-0"
          >
            Open OTP Transit Tracker
          </Link>
        </div>
      )}

      {/* Available Tasks List */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-6 shadow-xs space-y-4 min-w-0">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3 gap-2 min-w-0">
          <h2 className="text-base font-bold text-slate-900 truncate">Nearby Transportation Tasks</h2>
          <Link to="/delivery/tasks" className="text-xs font-bold text-blue-600 hover:underline flex-shrink-0 flex items-center gap-1">
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {tasks.length === 0 ? (
          <p className="text-xs text-slate-400 py-6 text-center">No available delivery tasks right now.</p>
        ) : (
          <div className="space-y-3 min-w-0">
            {tasks.slice(0, 5).map((task) => (
              <div key={task._id} className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between gap-3 min-w-0">
                <div className="min-w-0 flex-1">
                  <h4 className="text-sm font-bold text-slate-900 truncate" title={task.request?.resource?.title || 'Resource Package'}>
                    {task.request?.resource?.title || 'Resource Package'}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5 truncate">
                    📍 {task.pickupLocation?.address} ➔ {task.deliveryLocation?.address} ({task.distance || 3.5} km)
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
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
