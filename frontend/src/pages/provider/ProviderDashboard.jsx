import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { resourceService } from '../../services/resourceService';
import { requestService } from '../../services/requestService';
import Badge from '../../components/common/Badge';
import Loader from '../../components/common/Loader';
import { Package, PlusCircle, ArrowRight } from 'lucide-react';

export const ProviderDashboard = () => {
  const { user } = useAuth();
  const [resources, setResources] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProviderData = async () => {
      try {
        const [resData, reqData] = await Promise.all([
          resourceService.getResources({ provider: user._id }),
          requestService.getProviderRequests()
        ]);
        if (resData.success) setResources(resData.data);
        if (reqData.success) setRequests(reqData.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (user?._id) loadProviderData();
  }, [user]);

  const pendingRequests = requests.filter((r) => r.status === 'PENDING');
  const freeCount = resources.filter((r) => r.listingType === 'FREE').length;
  const affordableCount = resources.filter((r) => r.listingType === 'AFFORDABLE').length;

  if (loading) return <Loader label="Preparing Provider Dashboard..." />;

  return (
    <div className="space-y-6 sm:space-y-8 min-w-0">
      {/* Provider Header Banner */}
      <div className="bg-gradient-to-r from-amber-600 via-amber-700 to-orange-700 text-white rounded-3xl p-5 sm:p-8 shadow-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 min-w-0">
        <div className="space-y-1.5 min-w-0 flex-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold text-amber-100 max-w-full truncate">
            🏢 Resource Provider Portal
          </div>
          <h1 className="text-xl sm:text-3xl font-extrabold tracking-tight truncate" title={user?.name}>
            {user?.name}
          </h1>
          <p className="text-xs text-amber-100/90 truncate" title={user?.organizationDetails?.organizationName || 'Community Resource Provider'}>
            {user?.organizationDetails?.organizationName || 'Community Resource Provider'} • {user?.location?.city || 'Salem'}, {user?.location?.state || 'TN'}
          </p>
        </div>

        <Link
          to="/provider/resources/new"
          className="px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 whitespace-nowrap flex-shrink-0"
        >
          <PlusCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span>+ List New Resource</span>
        </Link>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-4 sm:p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1 min-w-0">
          <span className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-wider block truncate">Total Listed Items</span>
          <p className="text-xl sm:text-2xl font-extrabold text-slate-900">{resources.length}</p>
        </div>

        <div className="p-4 sm:p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1 min-w-0">
          <span className="text-[10px] sm:text-[11px] font-bold text-amber-600 uppercase tracking-wider block truncate">Pending Claims</span>
          <p className="text-xl sm:text-2xl font-extrabold text-amber-600">{pendingRequests.length}</p>
        </div>

        <div className="p-4 sm:p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1 min-w-0">
          <span className="text-[10px] sm:text-[11px] font-bold text-emerald-600 uppercase tracking-wider block truncate">Free Listings</span>
          <p className="text-xl sm:text-2xl font-extrabold text-emerald-600">{freeCount}</p>
        </div>

        <div className="p-4 sm:p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1 min-w-0">
          <span className="text-[10px] sm:text-[11px] font-bold text-blue-600 uppercase tracking-wider block truncate">Affordable Items</span>
          <p className="text-xl sm:text-2xl font-extrabold text-blue-600">{affordableCount}</p>
        </div>
      </div>

      {/* Pending Incoming Requests Notification Box */}
      {pendingRequests.length > 0 && (
        <div className="p-4 sm:p-5 bg-amber-50 border border-amber-200 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 min-w-0">
          <div className="space-y-1 min-w-0">
            <h3 className="text-sm font-bold text-amber-900">
              ⚠️ You have {pendingRequests.length} incoming resource request(s) awaiting approval!
            </h3>
            <p className="text-xs text-amber-700">
              Review claim details and accept or decline requests to initiate delivery.
            </p>
          </div>
          <Link
            to="/provider/requests"
            className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-xs rounded-xl shadow-xs whitespace-nowrap flex-shrink-0"
          >
            Review Requests Now
          </Link>
        </div>
      )}

      {/* Active Listings Overview */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-6 shadow-xs space-y-4 min-w-0">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3 gap-2 min-w-0">
          <h2 className="text-base font-bold text-slate-900 truncate">Your Listed Resources</h2>
          <Link to="/provider/resources" className="text-xs font-bold text-emerald-600 hover:underline flex-shrink-0 flex items-center gap-1">
            <span>Manage All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {resources.length === 0 ? (
          <div className="text-center py-8 space-y-3">
            <p className="text-xs text-slate-400">You haven't listed any resources yet.</p>
            <Link
              to="/provider/resources/new"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-md"
            >
              + List Your First Resource
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 min-w-0">
            {resources.slice(0, 6).map((res) => (
              <div key={res._id} className="p-4 border border-slate-200 rounded-xl space-y-2 min-w-0 bg-slate-50/50 hover:bg-white hover:shadow-xs transition-all">
                <div className="flex justify-between items-center gap-2 min-w-0">
                  <Badge type={res.listingType} text={res.listingType === 'FREE' ? 'FREE' : `₹${res.price}`} />
                  <span className="text-[11px] font-semibold text-slate-500 flex-shrink-0">{res.availableQuantity} available</span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 truncate" title={res.title}>{res.title}</h4>
                <p className="text-xs text-slate-500 truncate" title={res.category}>{res.category}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProviderDashboard;
