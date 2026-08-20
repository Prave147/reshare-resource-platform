import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { requestService } from '../../services/requestService';
import { resourceService } from '../../services/resourceService';
import ResourceCard from '../../components/resource/ResourceCard';
import Badge from '../../components/common/Badge';
import Loader from '../../components/common/Loader';
import { ShoppingBag, ClipboardList, Heart, Gift, Sparkles, ArrowRight } from 'lucide-react';

export const IndividualDashboard = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [recommendedFree, setRecommendedFree] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const [reqRes, freeRes] = await Promise.all([
          requestService.getMyRequests(),
          resourceService.getResources({ listingType: 'FREE', limit: 4 })
        ]);
        if (reqRes.success) setRequests(reqRes.data);
        if (freeRes.success) setRecommendedFree(freeRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadDashboardData();
  }, []);

  const activeRequests = requests.filter((r) => !['COMPLETED', 'REJECTED', 'CANCELLED'].includes(r.status));
  const completedRequests = requests.filter((r) => r.status === 'COMPLETED');
  const moneySaved = completedRequests.reduce((sum, r) => sum + (r.listingType === 'FREE' ? 500 : 0), 0);

  if (loading) return <Loader label="Preparing your individual dashboard..." />;

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 rounded-full text-xs font-bold text-emerald-100">
            <Sparkles className="w-3.5 h-3.5" />
            Individual Recipient Dashboard
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">Welcome back, {user?.name}!</h1>
          <p className="text-xs text-emerald-100">
            Track your resource requests, saved wishlist, and community savings.
          </p>
        </div>

        <Link
          to="/explore"
          className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
        >
          <span>Explore Resources</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Impact Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase">
            <span>Active Requests</span>
            <ClipboardList className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">{activeRequests.length}</p>
          <p className="text-[11px] text-slate-400">In progress or transit</p>
        </div>

        <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase">
            <span>Completed Claimed Items</span>
            <ShoppingBag className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">{completedRequests.length}</p>
          <p className="text-[11px] text-slate-400">Received resources</p>
        </div>

        <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase">
            <span>Est. Money Saved</span>
            <Gift className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-extrabold text-emerald-600">₹{moneySaved.toLocaleString()}</p>
          <p className="text-[11px] text-slate-400">Via free redistribution</p>
        </div>
      </div>

      {/* Recent Active Requests */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3">
          <h2 className="text-base font-bold text-slate-900">Your Active Requests</h2>
          <Link to="/app/requests" className="text-xs font-bold text-emerald-600 hover:underline">
            View All Requests →
          </Link>
        </div>

        {activeRequests.length === 0 ? (
          <p className="text-xs text-slate-400 py-4 text-center">No active requests right now. Explore items to request resources!</p>
        ) : (
          <div className="space-y-3">
            {activeRequests.slice(0, 3).map((req) => (
              <div key={req._id} className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{req.resource?.title || 'Resource'}</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Provider: {req.provider?.name || 'Community Provider'} • Qty: {req.requestedQuantity}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge type={req.status} />
                  <Link to="/app/requests" className="text-xs font-bold text-slate-700 hover:text-emerald-600">
                    Details →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recommended Free Resources */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-900">Recommended Free Resources Nearby</h2>
          <Link to="/explore?type=FREE" className="text-xs font-bold text-emerald-600 hover:underline">
            Explore All Free →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recommendedFree.map((res) => (
            <ResourceCard key={res._id} resource={res} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default IndividualDashboard;
