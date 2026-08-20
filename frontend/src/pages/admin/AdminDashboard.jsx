import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../../services/adminService';
import { useNotifications } from '../../context/NotificationContext';
import DashboardHero from '../../components/common/DashboardHero';
import StatCard from '../../components/common/StatCard';
import QuickActionCard from '../../components/common/QuickActionCard';
import DashboardSkeleton from '../../components/common/DashboardSkeleton';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import {
  ShieldAlert,
  Users,
  Package,
  ClipboardList,
  CheckCircle2,
  AlertCircle,
  BarChart3,
  FileText,
  Truck,
  ArrowRight,
  ShieldCheck,
  Check,
  X
} from 'lucide-react';

export const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [pendingUsers, setPendingUsers] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const { addToast } = useNotifications();

  const loadAdminTelemetry = async () => {
    try {
      const [statsRes, usersRes, reportsRes] = await Promise.all([
        adminService.getStats(),
        adminService.getUsers({ verificationStatus: 'PENDING' }),
        adminService.getReports()
      ]);
      if (statsRes.success) setStats(statsRes.data || null);
      if (usersRes.success) setPendingUsers(usersRes.data || []);
      if (reportsRes.success) setReports(reportsRes.data || []);
    } catch (err) {
      console.error(err);
      addToast('Failed to load system telemetry.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminTelemetry();
  }, []);

  const handleVerifyAction = async (userId, status) => {
    setActionLoadingId(userId);
    try {
      const res = await adminService.verifyUser(userId, status, `Admin ${status.toLowerCase()} verification.`);
      if (res.success) {
        addToast(`Organization verification marked as ${status}.`, 'success');
        loadAdminTelemetry();
      }
    } catch (err) {
      addToast(err.message || 'Verification update failed.', 'error');
    } finally {
      setActionLoadingId(null);
    }
  };

  if (loading) return <DashboardSkeleton statCardsCount={4} />;

  const totalUsers = stats?.users?.total || 0;
  const pendingCount = stats?.users?.pendingVerifications || pendingUsers.length || 0;

  return (
    <div className="space-y-8 min-w-0">
      {/* 1. Admin Control Center Hero */}
      <DashboardHero
        name="Administrator"
        roleLabel="ReShare Control Center"
        organizationName="System Health: 100% Operational"
        subtitle="Platform governance, user verification, listing moderation, and system-wide transaction telemetry."
        icon={ShieldAlert}
        primaryAction={{
          label: 'Verification Queue',
          to: '/admin/verification',
          icon: ShieldCheck
        }}
        secondaryAction={{
          label: 'User Directory',
          to: '/admin/users',
          icon: Users
        }}
        gradient="from-slate-950 via-slate-900 to-indigo-950"
      />

      {/* 2. Admin KPI Telemetry Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 min-w-0">
        <StatCard
          title="Total Users"
          value={totalUsers}
          subtext={`NGOs: ${stats?.users?.ngos || 0} • Providers: ${stats?.users?.providers || 0}`}
          icon={Users}
          color="emerald"
          to="/admin/users"
        />

        <StatCard
          title="Resource Listings"
          value={stats?.resources?.total || 0}
          subtext={`Free: ${stats?.resources?.free || 0} • Affordable: ${stats?.resources?.affordable || 0}`}
          icon={Package}
          color="blue"
          to="/admin/resources"
        />

        <StatCard
          title="Platform Claims"
          value={stats?.requests?.total || 0}
          subtext={`Completed: ${stats?.requests?.completed || 0}`}
          icon={ClipboardList}
          color="purple"
          to="/admin/requests"
        />

        <StatCard
          title="Pending Verification"
          value={pendingCount}
          subtext={pendingCount > 0 ? 'Organizations in queue' : 'Queue cleared'}
          icon={ShieldAlert}
          color="amber"
          to="/admin/verification"
          highlight={pendingCount > 0}
          trend={pendingCount > 0 ? 'Review Needed' : null}
        />
      </div>

      {/* 3. Quick Management Hub */}
      <div>
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-3">
          Platform Management Hub
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <QuickActionCard
            title="User Directory"
            description="Manage user roles, ban/activate accounts"
            icon={Users}
            to="/admin/users"
            color="emerald"
          />
          <QuickActionCard
            title="All Resource Listings"
            description="Moderate catalog items and statuses"
            icon={Package}
            to="/admin/resources"
            color="blue"
          />
          <QuickActionCard
            title="Reports & Moderation"
            description="Review flagged items and suspicious activity"
            icon={AlertCircle}
            to="/admin/reports"
            color="rose"
            badge={reports.filter((r) => r.status === 'PENDING').length > 0 ? 'Flagged' : null}
          />
          <QuickActionCard
            title="System Audit Logs"
            description="Inspect administrator activity history"
            icon={BarChart3}
            to="/admin/audit-logs"
            color="slate"
          />
        </div>
      </div>

      {/* 4. Pending Organization Verifications Queue */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-5 sm:p-7 shadow-xs space-y-4 min-w-0">
        <div className="flex justify-between items-center border-b border-slate-100 pb-4 gap-2 min-w-0">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-amber-500 flex-shrink-0" />
              <span>Pending Organization Verifications</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Review NGO registration proof and Provider credentials.
            </p>
          </div>

          <Link
            to="/admin/verification"
            className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1 flex-shrink-0"
          >
            <span>Open Queue ({pendingUsers.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {pendingUsers.length === 0 ? (
          <div className="p-8 text-center space-y-2 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <p className="text-sm font-bold text-slate-700">Verification queue is completely clear!</p>
            <p className="text-xs text-slate-400">
              When new NGOs or delivery partners register, their documents will appear here for review.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {pendingUsers.slice(0, 4).map((u) => (
              <div
                key={u._id}
                className="py-4 first:pt-0 last:pb-0 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 min-w-0"
              >
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded bg-purple-100 text-purple-800">
                      {u.role}
                    </span>
                    <span className="text-xs text-slate-400">
                      Joined {new Date(u.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <h4 className="text-sm font-extrabold text-slate-900 truncate" title={u.name}>
                    {u.name}
                  </h4>

                  <p className="text-xs text-slate-500 truncate">
                    {u.email} • Location: {u.location?.city || 'Salem'}, TN •{' '}
                    Org: {u.organizationDetails?.organizationName || 'Community Entity'}
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0 w-full md:w-auto justify-end pt-2 md:pt-0 border-t md:border-t-0 border-slate-100">
                  <button
                    onClick={() => handleVerifyAction(u._id, 'VERIFIED')}
                    disabled={actionLoadingId === u._id}
                    className="flex-1 md:flex-initial px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-xs transition-colors disabled:opacity-50 flex items-center justify-center gap-1.5"
                  >
                    <Check className="w-4 h-4" />
                    <span>Approve</span>
                  </button>
                  <button
                    onClick={() => handleVerifyAction(u._id, 'REJECTED')}
                    disabled={actionLoadingId === u._id}
                    className="flex-1 md:flex-initial px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors disabled:opacity-50 flex items-center justify-center gap-1.5"
                  >
                    <X className="w-4 h-4" />
                    <span>Reject</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
