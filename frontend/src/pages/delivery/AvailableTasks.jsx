import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { deliveryService } from '../../services/deliveryService';
import { useNotifications } from '../../context/NotificationContext';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { Truck, MapPin, DollarSign, CheckCircle2 } from 'lucide-react';

export const AvailableTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useNotifications();
  const navigate = useNavigate();

  const fetchAvailableTasks = async () => {
    setLoading(true);
    try {
      const res = await deliveryService.getAvailableTasks();
      if (res.success) {
        setTasks(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAvailableTasks();
  }, []);

  const handleAcceptTask = async (id) => {
    try {
      const res = await deliveryService.acceptTask(id);
      if (res.success) {
        addToast('Task accepted! Redirecting to Active Delivery Transit...', 'success');
        navigate('/delivery/active');
      }
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  if (loading) return <Loader label="Searching for nearby delivery tasks..." />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <Truck className="w-6 h-6 text-blue-600" />
          Available Delivery Tasks
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Accept transportation tasks to transport community resources and earn delivery fees.
        </p>
      </div>

      {tasks.length === 0 ? (
        <EmptyState
          title="No delivery tasks available"
          description="Check back soon for new resource pickup & delivery requests."
        />
      ) : (
        <div className="space-y-4">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
            >
              <div className="space-y-2 flex-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 border border-blue-200 text-blue-800 rounded-full text-xs font-bold">
                  📦 {task.request?.resource?.title || 'Resource Package'}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600 pt-1">
                  <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                    <span className="font-bold text-slate-900 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-amber-500" />
                      PICKUP
                    </span>
                    <p className="font-semibold text-slate-800">{task.provider?.name}</p>
                    <p className="text-[11px] text-slate-500">{task.pickupLocation?.address}</p>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                    <span className="font-bold text-slate-900 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                      DELIVERY
                    </span>
                    <p className="font-semibold text-slate-800">{task.recipient?.name}</p>
                    <p className="text-[11px] text-slate-500">{task.deliveryLocation?.address}</p>
                  </div>
                </div>

                <div className="flex gap-4 text-xs font-semibold text-slate-500 pt-1">
                  <span>Distance: {task.distance || 3.5} km</span>
                  <span>Est. Time: ~20 mins</span>
                </div>
              </div>

              {/* Earnings & Accept Button */}
              <div className="text-right space-y-3 w-full md:w-auto">
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
                  <span className="text-xs text-emerald-800 font-bold uppercase block">Delivery Fee Earnings</span>
                  <span className="text-2xl font-extrabold text-emerald-600">₹{task.deliveryFee}</span>
                </div>

                <button
                  onClick={() => handleAcceptTask(task._id)}
                  className="w-full py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  ACCEPT TASK
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AvailableTasks;
