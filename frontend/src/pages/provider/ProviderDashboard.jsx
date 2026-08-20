import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { resourceService } from '../../services/resourceService';
import { requestService } from '../../services/requestService';
import { useNotifications } from '../../context/NotificationContext';
import DashboardHero from '../../components/common/DashboardHero';
import StatCard from '../../components/common/StatCard';
import QuickActionCard from '../../components/common/QuickActionCard';
import DashboardSkeleton from '../../components/common/DashboardSkeleton';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import {
  Package,
  PlusCircle,
  ClipboardList,
  CheckCircle2,
  Clock,
  Gift,
  Tag,
  ArrowRight,
  Truck,
  BarChart3,
  Check,
  X,
  Sparkles,
  Layers,
  Leaf
} from 'lucide-react';

export const ProviderDashboard = () => {
  const { user } = useAuth();
  const [resources, setResources] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const { addToast } = useNotifications();

  const loadProviderData = async () => {
    try {
      const [resData, reqData] = await Promise.all([
        resourceService.getResources({ provider: user._id }),
        requestService.getProviderRequests()
      ]);
      if (resData.success) setResources(resData.data || []);
      if (reqData.success) setRequests(reqData.data || []);
    } catch (err) {
      console.error(err);
      addToast('Failed to refresh dashboard data.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?._id) loadProviderData();
  }, [user]);

  const handleAcceptRequest = async (requestId) => {
    setActionLoadingId(requestId);
    try {
      const res = await requestService.acceptRequest(requestId);
      if (res.success) {
        addToast(res.message || 'Request accepted successfully!', 'success');
        loadProviderData();
      }
    } catch (err) {
      addToast(err.message || 'Failed to accept request.', 'error');
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleRejectRequest = async (requestId) => {
    if (window.confirm('Are you sure you want to decline this request?')) {
      setActionLoadingId(requestId);
      try {
        const res = await requestService.rejectRequest(requestId);
        if (res.success) {
          addToast('Request declined.', 'info');
          loadProviderData();
        }
      } catch (err) {
        addToast(err.message || 'Failed to decline request.', 'error');
      } finally {
        setActionLoadingId(null);
      }
    }
  };

  if (loading) return <DashboardSkeleton statCardsCount={6} />;

  // Calculated Metrics
  const activeListings = resources.filter((r) => r.status === 'AVAILABLE');
  const pendingRequests = requests.filter((r) => r.status === 'PENDING');
  const freeCount = resources.filter((r) => r.listingType === 'FREE').length;
  const affordableCount = resources.filter((r) => r.listingType === 'AFFORDABLE').length;
  const completedRedistributions = requests.filter((r) => r.status === 'COMPLETED');
  const totalItemsRedistributed = completedRedistributions.reduce(
    (sum, r) => sum + (r.requestedQuantity || 1),
    0
  );
  const estimatedValueSaved = completedRedistributions.reduce((sum, r) => {
    if (r.listingType === 'FREE') return sum + (r.resource?.estimatedValue || 600);
    return sum + (r.resourceAmount || 0);
  }, 0);

  return (
    <div className="space-y-8 min-w-0">
      {/* 1. Provider Hero */}
      <DashboardHero
        name={user?.name || 'Provider'}
        roleLabel="Resource Provider Portal"
        organizationName={user?.organizationDetails?.organizationName}
        subtitle="Make your surplus useful. Manage your listings, approve redistribution requests, and help items reach the right people."
        isVerified={user?.isVerified}
        verificationStatus={user?.verificationStatus}
        primaryAction={{
          label: '+ List New Resource',
          to: '/provider/resources/new',
          icon: PlusCircle
        }}
        secondaryAction={{
          label: 'Manage Listings',
          to: '/provider/resources',
          icon: Package
        }}
        gradient="from-amber-700 via-orange-800 to-slate-900"
      />

      {/* 2. Provider KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4 min-w-0">
        <StatCard
          title="Active Listings"
          value={activeListings.length}
          subtext="Currently available"
          icon={Package}
          color="emerald"
          to="/provider/resources"
        />

        <StatCard
          title="Pending Requests"
          value={pendingRequests.length}
          subtext={pendingRequests.length > 0 ? 'Need your attention!' : 'All caught up'}
          icon={Clock}
          color="amber"
          to="/provider/requests"
          highlight={pendingRequests.length > 0}
          trend={pendingRequests.length > 0 ? 'Action Required' : null}
        />

        <StatCard
          title="Free Resources"
          value={freeCount}
          subtext="100% Free donation"
          icon={Gift}
          color="emerald"
        />

        <StatCard
          title="Affordable Items"
          value={affordableCount}
          subtext="Subsidized second-hand"
          icon={Tag}
          color="blue"
        />

        <StatCard
          title="Completed Transfers"
          value={completedRedistributions.length}
          subtext="Successful handovers"
          icon={CheckCircle2}
          color="purple"
        />

        <StatCard
          title="Items Redistributed"
          value={totalItemsRedistributed}
          subtext="Total units handed over"
          icon={Layers}
          color="rose"
        />
      </div>

      {/* 3. Quick Actions */}
      <div>
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-3">
          What would you like to do?
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <QuickActionCard
            title="List a Resource"
            description="Add books, electronics, food, furniture..."
            icon={PlusCircle}
            to="/provider/resources/new"
            color="emerald"
          />
          <QuickActionCard
            title="Review Requests"
            description="Accept or decline incoming claims"
            icon={ClipboardList}
            to="/provider/requests"
            color="amber"
            badge={pendingRequests.length > 0 ? `${pendingRequests.length} Pending` : null}
          />
          <QuickActionCard
            title="Pickup Management"
            description="View OTP handovers and delivery partners"
            icon={Truck}
            to="/provider/pickups"
            color="blue"
          />
          <QuickActionCard
            title="Impact & Analytics"
            description="View community savings and waste prevented"
            icon={BarChart3}
            to="/provider/impact"
            color="purple"
          />
        </div>
      </div>

      {/* 4. Requests Awaiting Your Action Section */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-5 sm:p-7 shadow-xs space-y-4 min-w-0">
        <div className="flex justify-between items-center border-b border-slate-100 pb-4 gap-2 min-w-0">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-amber-500 flex-shrink-0" />
              <span>Requests Awaiting Your Action</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Incoming resource claims needing your review and confirmation.
            </p>
          </div>

          <Link
            to="/provider/requests"
            className="text-xs font-bold text-emerald-600 hover:text-emerald-700 hover:underline flex items-center gap-1 whitespace-nowrap flex-shrink-0"
          >
            <span>View All ({requests.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {pendingRequests.length === 0 ? (
          <div className="p-6 text-center space-y-2 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <p className="text-sm font-bold text-slate-700">No requests need your attention right now.</p>
            <p className="text-xs text-slate-400">
              Your listings are active in the community. New claim requests will appear here immediately.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {pendingRequests.slice(0, 5).map((req) => (
              <div
                key={req._id}
                className="py-4 first:pt-0 last:pb-0 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 min-w-0"
              >
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge type={req.listingType} text={req.listingType === 'FREE' ? 'FREE' : `₹${req.totalAmount}`} />
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider bg-slate-100 px-2 py-0.5 rounded">
                      {req.pickupMethod === 'DELIVERY' ? '🚚 Delivery Partner' : '🚶 Self Pickup'}
                    </span>
                    <span className="text-xs text-slate-400">
                      Requested {new Date(req.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <h4 className="text-sm font-extrabold text-slate-900 truncate" title={req.resource?.title}>
                    {req.resource?.title || 'Resource'}
                  </h4>

                  <p className="text-xs text-slate-600 truncate">
                    <strong>Requester:</strong> {req.requester?.name || 'Community Member'} •{' '}
                    <strong>Qty:</strong> {req.requestedQuantity} unit(s) •{' '}
                    <strong>Payout:</strong> ₹{req.resourceAmount || 0}
                  </p>
                </div>

                {/* Accept / Decline Action Buttons */}
                <div className="flex items-center gap-2 w-full md:w-auto justify-end flex-shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100">
                  <button
                    onClick={() => handleAcceptRequest(req._id)}
                    disabled={actionLoadingId === req._id}
                    className="flex-1 md:flex-initial px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-xs transition-colors disabled:opacity-50 flex items-center justify-center gap-1.5"
                  >
                    <Check className="w-4 h-4" />
                    <span>Accept</span>
                  </button>
                  <button
                    onClick={() => handleRejectRequest(req._id)}
                    disabled={actionLoadingId === req._id}
                    className="flex-1 md:flex-initial px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors disabled:opacity-50 flex items-center justify-center gap-1.5"
                  >
                    <X className="w-4 h-4" />
                    <span>Decline</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 5. Inventory Overview & Impact Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 min-w-0">
        {/* Active Inventory (2 cols) */}
        <div className="lg:col-span-2 bg-white border border-slate-200/80 rounded-3xl p-5 sm:p-7 shadow-xs space-y-4 min-w-0">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3 gap-2 min-w-0">
            <h2 className="text-base font-extrabold text-slate-900 truncate">Your Listed Resources</h2>
            <Link to="/provider/resources" className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1 flex-shrink-0">
              <span>View All ({resources.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {resources.length === 0 ? (
            <div className="text-center py-10 space-y-3">
              <p className="text-xs text-slate-400">You haven't listed any resources yet.</p>
              <Link
                to="/provider/resources/new"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 text-white font-extrabold text-xs rounded-xl shadow-md hover:bg-emerald-700 transition-colors"
              >
                + List Your First Resource
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
              {resources.slice(0, 4).map((res) => (
                <div
                  key={res._id}
                  className="p-4 border border-slate-200/90 rounded-2xl space-y-2.5 bg-slate-50/50 hover:bg-white hover:shadow-md transition-all duration-200 min-w-0"
                >
                  <div className="flex justify-between items-center gap-2 min-w-0">
                    <Badge type={res.listingType} text={res.listingType === 'FREE' ? 'FREE' : `₹${res.price}`} />
                    <span className="text-[11px] font-semibold text-slate-500 flex-shrink-0">
                      {res.availableQuantity} available
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 truncate" title={res.title}>
                    {res.title}
                  </h4>

                  <div className="flex items-center justify-between text-xs text-slate-500 pt-1 border-t border-slate-100">
                    <span className="truncate">{res.category}</span>
                    <Link
                      to={`/resources/${res._id}`}
                      className="font-bold text-emerald-600 hover:text-emerald-700 flex-shrink-0"
                    >
                      View →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Impact & Sustainability Box (1 col) */}
        <div className="bg-gradient-to-br from-emerald-900 to-slate-950 text-white rounded-3xl p-6 shadow-lg flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Leaf className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold">Your Community Impact</h3>
              <p className="text-xs text-emerald-200/80 mt-0.5">
                Every listed resource prevents landfill waste and helps local families.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="p-3.5 bg-white/10 rounded-2xl backdrop-blur-md">
                <span className="text-[10px] uppercase font-bold text-emerald-300">Items Kept in Circulation</span>
                <p className="text-xl font-black text-white">{totalItemsRedistributed} units</p>
              </div>

              <div className="p-3.5 bg-white/10 rounded-2xl backdrop-blur-md">
                <span className="text-[10px] uppercase font-bold text-emerald-300">Est. Community Value Generated</span>
                <p className="text-xl font-black text-white">₹{estimatedValueSaved.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <Link
            to="/provider/impact"
            className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs rounded-xl text-center transition-colors shadow-md block"
          >
            View Complete Impact Report
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProviderDashboard;
