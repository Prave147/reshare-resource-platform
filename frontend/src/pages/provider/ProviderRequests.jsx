import React, { useState, useEffect } from 'react';
import { requestService } from '../../services/requestService';
import { useNotifications } from '../../context/NotificationContext';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { ClipboardList, Check, X, Key } from 'lucide-react';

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
    <div className="space-y-6 min-w-0">
      <PageHeader
        title="Manage Resource Requests"
        description="Review incoming claims from community members or NGOs and manage handovers."
        icon={ClipboardList}
      />

      {requests.length === 0 ? (
        <EmptyState
          title="No incoming requests yet"
          description="When community members or NGOs request your listed resources, they will appear here."
        />
      ) : (
        <div className="space-y-4 min-w-0">
          {requests.map((req) => (
            <div
              key={req._id}
              className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-6 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4 min-w-0"
            >
              <div className="space-y-2 flex-1 min-w-0 w-full">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge type={req.listingType} />
                  <Badge type={req.status} />
                  <span className="text-xs text-slate-400 font-medium whitespace-nowrap">
                    Requested on {new Date(req.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 truncate" title={req.resource?.title || 'Resource'}>
                  {req.resource?.title || 'Resource'}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 pt-1 min-w-0">
                  <p className="truncate"><strong>Requester:</strong> {req.requester?.name || 'Recipient'}</p>
                  <p className="truncate"><strong>Quantity:</strong> {req.requestedQuantity} unit(s)</p>
                  <p className="truncate"><strong>Method:</strong> {req.pickupMethod === 'DELIVERY' ? '🚚 Delivery Partner' : '🚶 Self Pickup'}</p>
                  <p className="truncate"><strong>Total Amount:</strong> ₹{req.totalAmount} (Payout: ₹{req.resourceAmount})</p>
                </div>

                {req.pickupOtp && (
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-50 border border-amber-200 text-amber-900 font-bold rounded-xl text-xs mt-2 max-w-full truncate">
                    <Key className="w-4 h-4 text-amber-600 flex-shrink-0" />
                    <span className="truncate">Provider Pickup OTP: <strong className="text-amber-800 text-sm tracking-wider">{req.pickupOtp}</strong></span>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex-shrink-0 w-full md:w-auto flex justify-start md:justify-end pt-2 md:pt-0 border-t md:border-t-0 border-slate-100">
                {req.status === 'PENDING' && (
                  <div className="flex gap-2 w-full sm:w-auto">
                    <button
                      onClick={() => handleAccept(req._id)}
                      className="flex-1 sm:flex-initial px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-xs flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Check className="w-4 h-4" />
                      ACCEPT
                    </button>
                    <button
                      onClick={() => handleReject(req._id)}
                      className="flex-1 sm:flex-initial px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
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
