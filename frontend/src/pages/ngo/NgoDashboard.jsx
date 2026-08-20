import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { needService } from '../../services/needService';
import { requestService } from '../../services/requestService';
import { resourceService } from '../../services/resourceService';
import DashboardHero from '../../components/common/DashboardHero';
import StatCard from '../../components/common/StatCard';
import DashboardSkeleton from '../../components/common/DashboardSkeleton';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import {
  Building2,
  PlusCircle,
  ClipboardList,
  PackageCheck,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Users,
  Search,
  HeartHandshake
} from 'lucide-react';

export const NgoDashboard = () => {
  const { user } = useAuth();
  const [needs, setNeeds] = useState([]);
  const [requests, setRequests] = useState([]);
  const [availableResources, setAvailableResources] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNgoData = async () => {
      try {
        const [needsRes, reqRes, resRes] = await Promise.all([
          needService.getNeeds(),
          requestService.getMyRequests(),
          resourceService.getResources({ status: 'AVAILABLE', limit: 12 })
        ]);
        if (needsRes.success) setNeeds(needsRes.data || []);
        if (reqRes.success) setRequests(reqRes.data || []);
        if (resRes.success) setAvailableResources(resRes.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadNgoData();
  }, []);

  if (loading) return <DashboardSkeleton statCardsCount={4} />;

  const openNeeds = needs.filter((n) => n.status === 'OPEN');
  const urgentNeeds = openNeeds.filter((n) => ['CRITICAL', 'HIGH'].includes(n.urgency));
  const pendingRequests = requests.filter((r) => r.status === 'PENDING');
  const completedReceived = requests.filter((r) => r.status === 'COMPLETED');
  
  // Beneficiaries supported calculation based on quantity received
  const totalQuantityReceived = completedReceived.reduce((sum, r) => sum + (r.requestedQuantity || 1), 0);
  const estimatedBeneficiaries = totalQuantityReceived * 3; // Est. 3 people supported per educational/household/food package

  // Match available resources to open needs by category
  const openCategories = [...new Set(openNeeds.map((n) => n.category))];
  const matchedResources = availableResources.filter((res) => openCategories.includes(res.category));

  return (
    <div className="space-y-8 min-w-0">
      {/* 1. NGO Hero */}
      <DashboardHero
        name={user?.name || 'NGO Partner'}
        roleLabel="NGO & Organization Portal"
        organizationName={user?.organizationDetails?.organizationName || 'Non-Profit Organization'}
        subtitle="Publish community resource requirements, match with available donations, and track redistribution to beneficiaries."
        icon={Building2}
        isVerified={user?.isVerified}
        verificationStatus={user?.verificationStatus}
        primaryAction={{
          label: '+ Create Resource Need',
          to: '/ngo/needs/new',
          icon: PlusCircle
        }}
        secondaryAction={{
          label: 'Find Resources',
          to: '/explore',
          icon: Search
        }}
        gradient="from-purple-800 via-indigo-900 to-slate-900"
      />

      {/* 2. NGO KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 min-w-0">
        <StatCard
          title="Active Resource Needs"
          value={openNeeds.length}
          subtext="Open community requirements"
          icon={Building2}
          color="purple"
          to="/ngo/needs"
        />

        <StatCard
          title="Pending Claims"
          value={pendingRequests.length}
          subtext="Awaiting provider approval"
          icon={ClipboardList}
          color="amber"
          to="/ngo/requests"
          highlight={pendingRequests.length > 0}
        />

        <StatCard
          title="Resources Received"
          value={completedReceived.length}
          subtext={`${totalQuantityReceived} units delivered`}
          icon={PackageCheck}
          color="emerald"
          to="/ngo/received"
        />

        <StatCard
          title="People Supported"
          value={estimatedBeneficiaries}
          subtext="Beneficiaries reached"
          icon={Users}
          color="blue"
          trend="Impact"
        />
      </div>

      {/* 3. Urgent Community Needs Section */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-5 sm:p-7 shadow-xs space-y-4 min-w-0">
        <div className="flex justify-between items-center border-b border-slate-100 pb-4 gap-2 min-w-0">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
              <span>Urgent Community Needs</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              High-priority requirements published by your organization.
            </p>
          </div>

          <Link
            to="/ngo/needs"
            className="text-xs font-bold text-purple-600 hover:underline flex items-center gap-1 flex-shrink-0"
          >
            <span>Manage All ({needs.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {openNeeds.length === 0 ? (
          <div className="p-8 text-center space-y-2 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <p className="text-sm font-bold text-slate-700">No active resource needs published.</p>
            <p className="text-xs text-slate-400">
              Create a resource need to let providers and donors know what your community requires.
            </p>
            <Link
              to="/ngo/needs/new"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-purple-600 text-white font-extrabold text-xs rounded-xl shadow-md hover:bg-purple-700 transition-colors mt-2"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Post New Need</span>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {openNeeds.slice(0, 4).map((need) => (
              <div
                key={need._id}
                className="p-4 bg-slate-50 border border-slate-200/90 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 min-w-0 hover:bg-white hover:shadow-xs transition-all"
              >
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-purple-100 text-purple-800">
                      {need.category}
                    </span>
                    <span
                      className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                        need.urgency === 'CRITICAL'
                          ? 'bg-red-100 text-red-800 animate-pulse'
                          : need.urgency === 'HIGH'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {need.urgency} Urgency
                    </span>
                  </div>

                  <h4 className="text-sm font-extrabold text-slate-900 truncate" title={need.title}>
                    {need.title}
                  </h4>

                  <p className="text-xs text-slate-500 truncate">
                    Required: <strong>{need.quantityRequired} units</strong> • Received:{' '}
                    <strong>{need.quantityReceived || 0}</strong> • Needed by:{' '}
                    {need.requiredByDate ? new Date(need.requiredByDate).toLocaleDateString() : 'Immediate'}
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0 w-full sm:w-auto justify-end">
                  <Link
                    to={`/explore?category=${need.category?.toLowerCase()}`}
                    className="px-3.5 py-1.5 bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1"
                  >
                    <span>Find Donors</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 4. Resources Matching Your Needs Section */}
      <div className="space-y-4 min-w-0">
        <div className="flex justify-between items-center gap-2 min-w-0">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 truncate">
              Resources Matching Your Community Needs
            </h2>
            <p className="text-xs text-slate-500">
              Active listings matching categories requested by your organization.
            </p>
          </div>
          <Link
            to="/explore"
            className="text-xs font-bold text-purple-600 hover:underline flex items-center gap-1 whitespace-nowrap flex-shrink-0"
          >
            <span>Explore All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {matchedResources.length === 0 ? (
          <div className="p-6 text-center bg-white border border-slate-200/80 rounded-2xl">
            <p className="text-xs text-slate-400">
              No exact category matches right now. Browse the full catalog for other available resources.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 min-w-0">
            {matchedResources.slice(0, 4).map((res) => (
              <div
                key={res._id}
                className="p-4 bg-white border border-slate-200/80 rounded-2xl shadow-xs hover:shadow-md transition-all space-y-3 flex flex-col justify-between min-w-0"
              >
                <div className="space-y-2 min-w-0">
                  <div className="flex justify-between items-center gap-1">
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded truncate">
                      ✓ Category Match
                    </span>
                    <Badge type={res.listingType} text={res.listingType === 'FREE' ? 'FREE' : `₹${res.price}`} />
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 truncate" title={res.title}>
                    {res.title}
                  </h4>

                  <p className="text-xs text-slate-500 line-clamp-2">{res.description}</p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-600">
                    {res.availableQuantity} available
                  </span>
                  <Link
                    to={`/resources/${res._id}`}
                    className="px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs rounded-xl shadow-xs"
                  >
                    Claim Resource
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NgoDashboard;
