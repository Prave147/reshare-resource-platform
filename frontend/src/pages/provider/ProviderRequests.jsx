import React, { useState, useEffect } from 'react';
import { requestService } from '../../services/requestService';
import { useNotifications } from '../../context/NotificationContext';
import Badge from '../../components/common/Badge';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { ClipboardList, Check, X, Key, Truck } from 'lucide-react';

export const ProviderRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useNotifications();

  const fetchProviderRequests = async () => {
    setLoading(true);
    try {
      const res = await requestService.getProviderRequests();
      if (res.success) {
        setRequests(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProviderRequests();
  }, []);

  const handleAccept = async (id) => {
    try {
      const res = await requestService.acceptRequest(id);
      if (res.success) {
        addToast(res.message, 'success');
        fetchProviderRequests();
      }
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleReject = async (id) => {
    if (window.confirm('Are you sure you want to decline this request?')) {
      try {
        const res = await requestService.rejectRequest(id);
        if (res.success) {
          addToast('Request declined.', 'info');
          fetchProviderRequests();
        }
      } catch (err) {
        addToast(err.message, 'error');
      }
    }
  };

  if (loading) return <Loader label="Loading resource requests..." />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <ClipboardList className="w-6 h-6 text-amber-500" />
          Manage Resource Requests
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Review incoming claims from individuals or NGOs and approve transfers.
        </p>
      </div>

      {requests.length === 0 ? (
        <EmptyState
          title="No incoming requests yet"
          description="When community members or NGOs request your listed resources, they will appear here."
        />
      ) : (
        <div className="space-y-4">
          {requests.map((req) => (
            <div
              key={req._id}
              className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
            >
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2">
                  <Badge type={req.listingType} />
                  <Badge type={req.status} />
                  <span className="text-xs text-slate-400 font-medium">
                    Requested on {new Date(req.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900">{req.resource?.title || 'Resource'}</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 pt-1">
                  <p><strong>Requester:</strong> {req.requester?.name || 'Recipient'}</p>
                  <p><strong>Quantity:</strong> {req.requestedQuantity} unit(s)</p>
                  <p><strong>Method:</strong> {req.pickupMethod === 'DELIVERY' ? '🚚 Delivery Partner' : '🚶 Self Pickup'}</p>
                  <p><strong>Total Amount:</strong> ₹{req.totalAmount} (Your payout: ₹{req.resourceAmount})</p>
                </div>

                {req.pickupOtp && (
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-50 border border-amber-200 text-amber-900 font-bold rounded-xl text-xs mt-2">
                    <Key className="w-4 h-4 text-amber-600" />
                    <span>Provider Pickup OTP: <strong className="text-amber-800 text-sm tracking-wider">{req.pickupOtp}</strong></span>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div>
                {req.status === 'PENDING' && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleAccept(req._id)}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-xs flex items-center gap-1.5"
                    >
                      <Check className="w-4 h-4" />
                      ACCEPT
                    </button>
                    <button
                      onClick={() => handleReject(req._id)}
                      className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs rounded-xl flex items-center gap-1.5"
                    >
                      <X className="w-4 h-4" />
                      DECLINE
                    </button>
                  </div>
                )}
                {req.status !== 'PENDING' && (
                  <span className="text-xs font-bold text-slate-400">Request Processed</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProviderRequests;
