import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../../services/adminService';
import Loader from '../../components/common/Loader';
import {
  Users,
  Package,
  ClipboardList,
  BarChart3,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminStats = async () => {
      try {
        const res = await adminService.getStats();
        if (res.success) {
          setStats(res.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAdminStats();
  }, []);

  if (loading) return <Loader label="Aggregating Admin System Telemetry..." />;

  return (
    <div className="space-y-6 sm:space-y-8 min-w-0">
      {/* Admin Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-5 sm:p-8 shadow-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border border-slate-800 min-w-0">
        <div className="space-y-1 min-w-0 flex-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-xs font-bold uppercase tracking-wider max-w-full truncate">
            🛡️ Platform Administration
          </div>
          <h1 className="text-xl sm:text-3xl font-extrabold tracking-tight truncate">ReShare Control Center</h1>
          <p className="text-xs text-slate-400 truncate">
            System Monitoring, User Verification, Content Moderation & Analytics
          </p>
        </div>
      </div>

      {/* Main Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Link to="/admin/users" className="p-4 sm:p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs hover:border-emerald-500 transition-all space-y-1 min-w-0">
          <div className="flex justify-between items-center text-xs font-bold text-slate-500 uppercase gap-1">
            <span className="truncate">Users</span>
            <Users className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          </div>
          <p className="text-xl sm:text-2xl font-extrabold text-slate-900">{stats?.users?.total || 0}</p>
          <p className="text-[11px] text-slate-400 truncate">
            Providers: {stats?.users?.providers} • NGOs: {stats?.users?.ngos}
          </p>
        </Link>

        <Link to="/admin/resources" className="p-4 sm:p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs hover:border-emerald-500 transition-all space-y-1 min-w-0">
          <div className="flex justify-between items-center text-xs font-bold text-slate-500 uppercase gap-1">
            <span className="truncate">Listings</span>
            <Package className="w-4 h-4 text-amber-500 flex-shrink-0" />
          </div>
          <p className="text-xl sm:text-2xl font-extrabold text-slate-900">{stats?.resources?.total || 0}</p>
          <p className="text-[11px] text-slate-400 truncate">
            Free: {stats?.resources?.free} • Affordable: {stats?.resources?.affordable}
          </p>
        </Link>

        <Link to="/admin/requests" className="p-4 sm:p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs hover:border-emerald-500 transition-all space-y-1 min-w-0">
          <div className="flex justify-between items-center text-xs font-bold text-slate-500 uppercase gap-1">
            <span className="truncate">Requests</span>
            <ClipboardList className="w-4 h-4 text-blue-600 flex-shrink-0" />
          </div>
          <p className="text-xl sm:text-2xl font-extrabold text-slate-900">{stats?.requests?.total || 0}</p>
          <p className="text-[11px] text-slate-400 truncate">Completed: {stats?.requests?.completed}</p>
        </Link>

        <Link to="/admin/verification" className="p-4 sm:p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs hover:border-emerald-500 transition-all space-y-1 min-w-0">
          <div className="flex justify-between items-center text-xs font-bold text-slate-500 uppercase gap-1">
            <span className="truncate">Pending</span>
            <CheckCircle2 className="w-4 h-4 text-purple-600 flex-shrink-0" />
          </div>
          <p className="text-xl sm:text-2xl font-extrabold text-purple-600">{stats?.users?.pendingVerifications || 0}</p>
          <p className="text-[11px] text-slate-400 truncate">Organizations</p>
        </Link>
      </div>

      {/* Quick Access Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 min-w-0">
        <Link to="/admin/verification" className="p-5 sm:p-6 bg-white border border-slate-200/80 rounded-2xl shadow-xs hover:shadow-md transition-all space-y-3 min-w-0">
          <div className="w-10 h-10 bg-purple-100 text-purple-700 rounded-xl flex items-center justify-center font-bold flex-shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900 truncate">Verification Queue</h3>
          <p className="text-xs text-slate-500">Approve or reject organization and delivery partner verification documents.</p>
        </Link>

        <Link to="/admin/reports" className="p-5 sm:p-6 bg-white border border-slate-200/80 rounded-2xl shadow-xs hover:shadow-md transition-all space-y-3 min-w-0">
          <div className="w-10 h-10 bg-red-100 text-red-700 rounded-xl flex items-center justify-center font-bold flex-shrink-0">
            <AlertCircle className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900 truncate">User Moderation & Reports</h3>
          <p className="text-xs text-slate-500">Review reported fake listings, damaged items, or suspicious activity.</p>
        </Link>

        <Link to="/admin/audit-logs" className="p-5 sm:p-6 bg-white border border-slate-200/80 rounded-2xl shadow-xs hover:shadow-md transition-all space-y-3 min-w-0">
          <div className="w-10 h-10 bg-slate-100 text-slate-700 rounded-xl flex items-center justify-center font-bold flex-shrink-0">
            <BarChart3 className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900 truncate">System Audit Trail</h3>
          <p className="text-xs text-slate-500">View detailed administrative action logs and security records.</p>
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
