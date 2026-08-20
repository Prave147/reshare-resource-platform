import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { resourceService } from '../../services/resourceService';
import { requestService } from '../../services/requestService';
import Badge from '../../components/common/Badge';
import Loader from '../../components/common/Loader';
import { Package, PlusCircle, ClipboardList, CheckCircle2, Heart, Gift, Tag, ArrowRight } from 'lucide-react';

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
  const activeListings = resources.filter((r) => r.status === 'AVAILABLE');
  const freeCount = resources.filter((r) => r.listingType === 'FREE').length;
  const affordableCount = resources.filter((r) => r.listingType === 'AFFORDABLE').length;

  if (loading) return <Loader label="Preparing Provider Dashboard..." />;

  return (
    <div className="space-y-8">
      {/* Provider Header Banner */}
      <div className="bg-gradient-to-r from-amber-600 to-orange-700 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 rounded-full text-xs font-bold text-amber-100">
            🏢 Resource Provider Portal
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">{user?.name}</h1>
          <p className="text-xs text-amber-100">
            {user?.organizationDetails?.organizationName || 'Community Resource Provider'} • Salem, TN
          </p>
        </div>

        <Link
          to="/provider/resources/new"
          className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
        >
          <PlusCircle className="w-4 h-4 text-emerald-400" />
          <span>+ List New Resource</span>
        </Link>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-slate-500 uppercase">Total Listed Items</span>
          <p className="text-2xl font-extrabold text-slate-900">{resources.length}</p>
        </div>

        <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-amber-600 uppercase">Pending Claims</span>
          <p className="text-2xl font-extrabold text-amber-600">{pendingRequests.length}</p>
        </div>

        <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-emerald-600 uppercase">Free Listings</span>
          <p className="text-2xl font-extrabold text-emerald-600">{freeCount}</p>
        </div>

        <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-blue-600 uppercase">Affordable Items</span>
          <p className="text-2xl font-extrabold text-blue-600">{affordableCount}</p>
        </div>
      </div>

      {/* Pending Incoming Requests Notification Box */}
      {pendingRequests.length > 0 && (
        <div className="p-5 bg-amber-50 border border-amber-200 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h3 className="text-sm font-bold text-amber-900">
              ⚠️ You have {pendingRequests.length} incoming resource request(s) awaiting approval!
            </h3>
            <p className="text-xs text-amber-700 mt-0.5">
              Review claim details and accept or decline requests to initiate delivery.
            </p>
          </div>
          <Link
            to="/provider/requests"
            className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-xs rounded-xl shadow-xs whitespace-nowrap"
          >
            Review Requests Now
          </Link>
        </div>
      )}

      {/* Active Listings Overview */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3">
          <h2 className="text-base font-bold text-slate-900">Your Listed Resources</h2>
          <Link to="/provider/resources" className="text-xs font-bold text-emerald-600 hover:underline">
            Manage All Listings →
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {resources.slice(0, 3).map((res) => (
              <div key={res._id} className="p-4 border border-slate-200 rounded-xl space-y-2">
                <div className="flex justify-between items-center">
                  <Badge type={res.listingType} text={res.listingType === 'FREE' ? 'FREE' : `₹${res.price}`} />
                  <span className="text-[11px] font-semibold text-slate-500">{res.availableQuantity} available</span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 truncate">{res.title}</h4>
                <p className="text-xs text-slate-500">{res.category}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProviderDashboard;
