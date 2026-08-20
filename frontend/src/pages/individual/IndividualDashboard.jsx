import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { requestService } from '../../services/requestService';
import { resourceService } from '../../services/resourceService';
import { wishlistService } from '../../services/wishlistService';
import { SIDEBAR_CATEGORIES } from '../../config/categoryConfig';
import DashboardHero from '../../components/common/DashboardHero';
import StatCard from '../../components/common/StatCard';
import DashboardSkeleton from '../../components/common/DashboardSkeleton';
import ResourceCard from '../../components/resource/ResourceCard';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import {
  Compass,
  PlusCircle,
  ClipboardList,
  Heart,
  Gift,
  ShoppingBag,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Clock,
  ShieldCheck,
  Tag
} from 'lucide-react';

export const IndividualDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [recommendedResources, setRecommendedResources] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadIndividualData = async () => {
      try {
        const [reqRes, wishRes, resRes] = await Promise.all([
          requestService.getMyRequests(),
          wishlistService.getWishlist(),
          resourceService.getResources({ status: 'AVAILABLE', limit: 8 })
        ]);
        if (reqRes.success) setRequests(reqRes.data || []);
        if (wishRes.success) setWishlist(wishRes.data || []);
        if (resRes.success) setRecommendedResources(resRes.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadIndividualData();
  }, []);

  if (loading) return <DashboardSkeleton statCardsCount={4} />;

  const activeRequests = requests.filter(
    (r) => !['COMPLETED', 'REJECTED', 'CANCELLED'].includes(r.status)
  );
  const completedRequests = requests.filter((r) => r.status === 'COMPLETED');
  const freeItemsReceived = completedRequests.filter((r) => r.listingType === 'FREE').length;
  
  // Calculate estimated money saved (₹500 per free item + original price discounts)
  const estimatedSavings = completedRequests.reduce((sum, r) => {
    if (r.listingType === 'FREE') return sum + 750;
    return sum + Math.max(0, 500); // Average savings on affordable used vs new
  }, 0);

  return (
    <div className="space-y-8 min-w-0">
      {/* 1. Individual Hero */}
      <DashboardHero
        name={user?.name || 'Friend'}
        roleLabel="Community Discovery Portal"
        subtitle="Find useful free and affordable resources near you, save money, and give pre-loved items a second life."
        icon={Compass}
        primaryAction={{
          label: 'Explore Resources',
          to: '/explore',
          icon: Compass
        }}
        secondaryAction={{
          label: 'List a Resource',
          to: '/provider/resources/new',
          icon: PlusCircle
        }}
        gradient="from-emerald-700 via-teal-800 to-slate-900"
      />

      {/* 2. Individual KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 min-w-0">
        <StatCard
          title="Active Requests"
          value={activeRequests.length}
          subtext="In progress or transit"
          icon={ClipboardList}
          color="emerald"
          to="/app/requests"
          highlight={activeRequests.length > 0}
        />

        <StatCard
          title="Items Received"
          value={completedRequests.length}
          subtext={`${freeItemsReceived} free donations`}
          icon={ShoppingBag}
          color="blue"
          to="/app/requests"
        />

        <StatCard
          title="Saved in Wishlist"
          value={wishlist.length}
          subtext="Items you're watching"
          icon={Heart}
          color="rose"
          to="/app/wishlist"
        />

        <StatCard
          title="Community Savings"
          value={`₹${estimatedSavings.toLocaleString()}`}
          subtext="Saved via redistribution"
          icon={Gift}
          color="amber"
          trend="Impact"
        />
      </div>

      {/* 3. Category Shortcuts Quick Discovery */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
            Explore by Category
          </h3>
          <Link to="/explore" className="text-xs font-bold text-emerald-600 hover:underline">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 min-w-0">
          {SIDEBAR_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => navigate(`/explore?category=${cat.id}`)}
                className="p-3 bg-white border border-slate-200/80 rounded-2xl hover:border-emerald-500 hover:shadow-md transition-all duration-200 flex flex-col items-center justify-center text-center gap-1.5 group min-w-0"
              >
                <div className="w-8 h-8 rounded-xl bg-slate-50 group-hover:bg-emerald-50 group-hover:text-emerald-600 text-slate-600 flex items-center justify-center transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-bold text-slate-700 group-hover:text-emerald-700 truncate w-full">
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Active Requests Progress Tracker */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-5 sm:p-7 shadow-xs space-y-4 min-w-0">
        <div className="flex justify-between items-center border-b border-slate-100 pb-4 gap-2 min-w-0">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <span>My Active Requests</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Live status updates for your requested community items.
            </p>
          </div>

          <Link
            to="/app/requests"
            className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1 flex-shrink-0"
          >
            <span>View All ({requests.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {activeRequests.length === 0 ? (
          <div className="p-8 text-center space-y-2 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <p className="text-sm font-bold text-slate-700">You have no active requests right now.</p>
            <p className="text-xs text-slate-400">
              Browse thousands of free and affordable items listed by generous neighbors.
            </p>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 text-white font-extrabold text-xs rounded-xl shadow-md hover:bg-emerald-700 transition-colors mt-2"
            >
              <Compass className="w-4 h-4" />
              <span>Browse Catalog</span>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {activeRequests.slice(0, 3).map((req) => (
              <div
                key={req._id}
                className="p-4 bg-slate-50 border border-slate-200/90 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 min-w-0 hover:bg-white hover:shadow-xs transition-all"
              >
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <Badge type={req.listingType} text={req.listingType === 'FREE' ? 'FREE' : `₹${req.totalAmount}`} />
                    <Badge type={req.status} />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 truncate" title={req.resource?.title}>
                    {req.resource?.title || 'Resource'}
                  </h4>
                  <p className="text-xs text-slate-500 truncate">
                    Provider: <strong>{req.provider?.name || 'Community Provider'}</strong> • Qty: {req.requestedQuantity} •{' '}
                    Method: {req.pickupMethod === 'DELIVERY' ? '🚚 Delivery' : '🚶 Self Pickup'}
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0 w-full sm:w-auto justify-end">
                  {req.deliveryOtp && (
                    <div className="px-3 py-1.5 bg-emerald-100 border border-emerald-300 text-emerald-900 font-mono font-bold text-xs rounded-xl">
                      OTP: {req.deliveryOtp}
                    </div>
                  )}
                  <Link
                    to="/app/requests"
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition-colors"
                  >
                    Track Request →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 5. Recommended Resources Nearby */}
      <div className="space-y-4 min-w-0">
        <div className="flex justify-between items-center gap-2 min-w-0">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 truncate">
              Recommended Resources Near You
            </h2>
            <p className="text-xs text-slate-500">
              Verified items available for immediate pickup or delivery.
            </p>
          </div>
          <Link
            to="/explore"
            className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1 whitespace-nowrap flex-shrink-0"
          >
            <span>Explore All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {recommendedResources.length === 0 ? (
          <EmptyState
            title="No resources available nearby"
            description="Check back soon as providers list new items daily."
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 min-w-0">
            {recommendedResources.map((res) => (
              <ResourceCard key={res._id} resource={res} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default IndividualDashboard;
