import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../../services/adminService';
import Loader from '../../components/common/Loader';
import {
  Users,
  Package,
  ClipboardList,
  Truck,
  ShieldCheck,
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
    <div className="space-y-8">
      {/* Admin Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border border-slate-800">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-xs font-bold uppercase">
            🛡️ Platform Administration
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">ReShare Control Center</h1>
          <p className="text-xs text-slate-400">
            System Monitoring, User Verification, Content Moderation & Analytics
          </p>
        </div>
      </div>

      {/* Main Metrics Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Link to="/admin/users" className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs hover:border-emerald-500 transition-all space-y-1">
          <div className="flex justify-between items-center text-xs font-bold text-slate-500 uppercase">
            <span>Total Registered Users</span>
            <Users className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">{stats?.users?.total || 0}</p>
          <p className="text-[11px] text-slate-400">
            Providers: {stats?.users?.providers} • NGOs: {stats?.users?.ngos}
          </p>
        </Link>

        <Link to="/admin/resources" className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs hover:border-emerald-500 transition-all space-y-1">
          <div className="flex justify-between items-center text-xs font-bold text-slate-500 uppercase">
            <span>Resource Listings</span>
            <Package className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">{stats?.resources?.total || 0}</p>
          <p className="text-[11px] text-slate-400">
            Free: {stats?.resources?.free} • Affordable: {stats?.resources?.affordable}
          </p>
        </Link>

        <Link to="/admin/requests" className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs hover:border-emerald-500 transition-all space-y-1">
          <div className="flex justify-between items-center text-xs font-bold text-slate-500 uppercase">
            <span>Claims & Requests</span>
            <ClipboardList className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">{stats?.requests?.total || 0}</p>
          <p className="text-[11px] text-slate-400">Completed: {stats?.requests?.completed}</p>
        </Link>

        <Link to="/admin/verification" className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs hover:border-emerald-500 transition-all space-y-1">
          <div className="flex justify-between items-center text-xs font-bold text-slate-500 uppercase">
            <span>Pending Verification</span>
            <CheckCircle2 className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-2xl font-extrabold text-purple-600">{stats?.users?.pendingVerifications || 0}</p>
          <p className="text-[11px] text-slate-400">Organizations & Partners</p>
        </Link>
      </div>

      {/* Quick Access Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Link to="/admin/verification" className="p-6 bg-white border border-slate-200/80 rounded-2xl shadow-xs hover:shadow-md transition-all space-y-3">
          <div className="w-10 h-10 bg-purple-100 text-purple-700 rounded-xl flex items-center justify-center font-bold">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900">Verification Queue</h3>
          <p className="text-xs text-slate-500">Approve or reject organization and delivery partner verification documents.</p>
        </Link>

        <Link to="/admin/reports" className="p-6 bg-white border border-slate-200/80 rounded-2xl shadow-xs hover:shadow-md transition-all space-y-3">
          <div className="w-10 h-10 bg-red-100 text-red-700 rounded-xl flex items-center justify-center font-bold">
            <AlertCircle className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900">User Moderation & Reports</h3>
          <p className="text-xs text-slate-500">Review reported fake listings, damaged items, or suspicious activity.</p>
        </Link>

        <Link to="/admin/audit-logs" className="p-6 bg-white border border-slate-200/80 rounded-2xl shadow-xs hover:shadow-md transition-all space-y-3">
          <div className="w-10 h-10 bg-slate-100 text-slate-700 rounded-xl flex items-center justify-center font-bold">
            <BarChart3 className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900">System Audit Trail</h3>
          <p className="text-xs text-slate-500">View detailed administrative action logs and security records.</p>
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
