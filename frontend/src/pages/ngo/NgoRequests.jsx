import React, { useState, useEffect } from 'react';
import { requestService } from '../../services/requestService';
import Badge from '../../components/common/Badge';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { ClipboardList } from 'lucide-react';

export const NgoRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNgoRequests = async () => {
      try {
        const res = await requestService.getMyRequests();
        if (res.success) setRequests(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchNgoRequests();
  }, []);

  if (loading) return <Loader label="Loading NGO claim requests..." />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <ClipboardList className="w-6 h-6 text-purple-600" />
          NGO Resource Claim Requests
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Track claimed resources from community providers for your non-profit organization.
        </p>
      </div>

      {requests.length === 0 ? (
        <EmptyState
          title="No resource claims submitted"
          description="Browse available free or affordable listings and request items for your organization."
          actionText="Explore Resources"
          onAction={() => window.location.href = '/explore'}
        />
      ) : (
        <div className="space-y-4">
          {requests.map((req) => (
            <div key={req._id} className="p-5 bg-white border border-slate-200/80 rounded-2xl flex justify-between items-center">
              <div>
                <Badge type={req.listingType} />
                <h3 className="font-bold text-slate-900 text-sm mt-1">{req.resource?.title}</h3>
                <p className="text-xs text-slate-500">Provider: {req.provider?.name} • Qty: {req.requestedQuantity}</p>
              </div>
              <Badge type={req.status} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NgoRequests;
