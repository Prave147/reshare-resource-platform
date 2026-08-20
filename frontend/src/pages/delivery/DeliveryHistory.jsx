import React, { useState, useEffect } from 'react';
import { deliveryService } from '../../services/deliveryService';
import Badge from '../../components/common/Badge';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { History } from 'lucide-react';

export const DeliveryHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await deliveryService.getHistory();
        if (res.success) setHistory(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  if (loading) return <Loader label="Loading delivery history..." />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <History className="w-6 h-6 text-blue-600" />
          Completed Deliveries History
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Log of completed resource transportation runs and earned delivery fees.
        </p>
      </div>

      {history.length === 0 ? (
        <EmptyState title="No completed deliveries yet" description="Your completed task records will appear here." />
      ) : (
        <div className="space-y-4">
          {history.map((task) => (
            <div key={task._id} className="p-5 bg-white border border-slate-200/80 rounded-2xl flex justify-between items-center">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">{task.request?.resource?.title || 'Resource Package'}</h3>
                <p className="text-xs text-slate-500">
                  From {task.provider?.name} ➔ To {task.recipient?.name} ({task.distance || 3.5} km)
                </p>
              </div>
              <div className="text-right">
                <span className="text-base font-extrabold text-emerald-600">₹{task.earnings}</span>
                <Badge type="COMPLETED" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DeliveryHistory;
