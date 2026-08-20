import React, { useState, useEffect } from 'react';
import { requestService } from '../../services/requestService';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { PackageCheck } from 'lucide-react';

export const ReceivedResources = () => {
  const [receivedItems, setReceivedItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReceived = async () => {
      try {
        const res = await requestService.getMyRequests();
        if (res.success) {
          setReceivedItems(res.data.filter((r) => r.status === 'COMPLETED'));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchReceived();
  }, []);

  if (loading) return <Loader label="Loading received resources..." />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <PackageCheck className="w-6 h-6 text-emerald-600" />
          Received Resources History
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Completed redistribution items delivered to your organization.
        </p>
      </div>

      {receivedItems.length === 0 ? (
        <EmptyState title="No items received yet" description="Completed resource transfers will be logged here." />
      ) : (
        <div className="space-y-4">
          {receivedItems.map((item) => (
            <div key={item._id} className="p-5 bg-white border border-slate-200/80 rounded-2xl flex justify-between items-center">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">{item.resource?.title}</h3>
                <p className="text-xs text-slate-500">Provider: {item.provider?.name} • Quantity: {item.requestedQuantity}</p>
              </div>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-xl">
                Received & Verified
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReceivedResources;
