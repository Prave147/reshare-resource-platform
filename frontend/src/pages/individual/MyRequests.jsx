import React, { useState, useEffect } from 'react';
import { requestService } from '../../services/requestService';
import { useNotifications } from '../../context/NotificationContext';
import Badge from '../../components/common/Badge';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { ClipboardList, Key, CheckCircle2, Truck, Package } from 'lucide-react';

export const MyRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useNotifications();

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const res = await requestService.getMyRequests();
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
    fetchRequests();
  }, []);

  const handleConfirmReceipt = async (id) => {
    try {
      const res = await requestService.confirmReceipt(id);
      if (res.success) {
        addToast('Resource receipt confirmed! Thank you for reusing resources.', 'success');
        fetchRequests();
      }
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  if (loading) return <Loader label="Loading your requests history..." />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <ClipboardList className="w-6 h-6 text-emerald-600" />
          My Resource Requests
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Monitor your active resource requests, pickup status, delivery OTPs, and confirm receipt.
        </p>
      </div>

      {requests.length === 0 ? (
        <EmptyState
          title="No resource requests yet"
          description="Browse available free or affordable resources and submit your first claim!"
          actionText="Explore Resources Now"
          onAction={() => window.location.href = '/explore'}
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
                  <Badge type={req.listingType} text={req.listingType === 'FREE' ? 'FREE RESOURCE' : 'AFFORDABLE'} />
                  <Badge type={req.status} />
                  <span className="text-xs text-slate-400 font-medium">
                    Requested on {new Date(req.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900">{req.resource?.title || 'Resource Item'}</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 pt-1">
                  <p><strong>Provider:</strong> {req.provider?.name || 'Community Provider'}</p>
                  <p><strong>Quantity:</strong> {req.requestedQuantity} unit(s)</p>
                  <p><strong>Receive Method:</strong> {req.pickupMethod === 'DELIVERY' ? '🚚 Requested Delivery' : '🚶 Self Pickup'}</p>
                  <p><strong>Total Amount:</strong> ₹{req.totalAmount} (Resource: ₹{req.resourceAmount} + Delivery: ₹{req.deliveryFee})</p>
                </div>

                {/* Delivery OTP Notice */}
                {req.pickupMethod === 'DELIVERY' && req.deliveryOtp && (
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-200 text-blue-900 font-bold rounded-xl text-xs mt-2">
                    <Key className="w-4 h-4 text-blue-600" />
                    <span>Recipient Delivery OTP: <strong className="text-blue-700 text-sm tracking-wider">{req.deliveryOtp}</strong></span>
                  </div>
                )}
              </div>

              {/* Action */}
              <div>
                {req.status === 'DELIVERED' && (
                  <button
                    onClick={() => handleConfirmReceipt(req._id)}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Confirm Receipt
                  </button>
                )}
                {req.status === 'COMPLETED' && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800 font-bold text-xs rounded-xl">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Completed & Received
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyRequests;
