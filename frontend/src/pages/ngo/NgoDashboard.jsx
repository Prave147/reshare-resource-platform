import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { needService } from '../../services/needService';
import { requestService } from '../../services/requestService';
import Badge from '../../components/common/Badge';
import Loader from '../../components/common/Loader';
import { PlusCircle, ArrowRight } from 'lucide-react';

export const NgoDashboard = () => {
  const { user } = useAuth();
  const [needs, setNeeds] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNgoData = async () => {
      try {
        const [needsRes, reqRes] = await Promise.all([
          needService.getNeeds(),
          requestService.getMyRequests()
        ]);
        if (needsRes.success) setNeeds(needsRes.data);
        if (reqRes.success) setRequests(reqRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadNgoData();
  }, []);

  if (loading) return <Loader label="Preparing NGO Dashboard..." />;

  const openNeeds = needs.filter((n) => n.status === 'OPEN');
  const completedReceived = requests.filter((r) => r.status === 'COMPLETED');

  return (
    <div className="space-y-6 sm:space-y-8 min-w-0">
      {/* NGO Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-purple-800 to-indigo-800 text-white rounded-3xl p-5 sm:p-8 shadow-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 min-w-0">
        <div className="space-y-1.5 min-w-0 flex-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold text-purple-100 max-w-full truncate">
            🏛️ NGO & Organization Portal
          </div>
          <h1 className="text-xl sm:text-3xl font-extrabold tracking-tight truncate" title={user?.name}>
            {user?.name}
          </h1>
          <p className="text-xs text-purple-100/90 truncate" title={user?.organizationDetails?.organizationName || 'Salem Community Aid NGO'}>
            {user?.organizationDetails?.organizationName || 'Salem Community Aid NGO'} • Verified Non-Profit
          </p>
        </div>

        <Link
          to="/ngo/needs/new"
          className="px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 whitespace-nowrap flex-shrink-0"
        >
          <PlusCircle className="w-4 h-4 text-purple-300 flex-shrink-0" />
          <span>+ Post Resource Need</span>
        </Link>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-4 sm:p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1 min-w-0">
          <span className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-wider block truncate">Resource Needs Posted</span>
          <p className="text-xl sm:text-2xl font-extrabold text-slate-900">{needs.length}</p>
        </div>

        <div className="p-4 sm:p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1 min-w-0">
          <span className="text-[10px] sm:text-[11px] font-bold text-purple-600 uppercase tracking-wider block truncate">Open Needs</span>
          <p className="text-xl sm:text-2xl font-extrabold text-purple-600">{openNeeds.length}</p>
        </div>

        <div className="p-4 sm:p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1 min-w-0">
          <span className="text-[10px] sm:text-[11px] font-bold text-emerald-600 uppercase tracking-wider block truncate">Active Requests</span>
          <p className="text-xl sm:text-2xl font-extrabold text-emerald-600">{requests.length}</p>
        </div>

        <div className="p-4 sm:p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs space-y-1 min-w-0">
          <span className="text-[10px] sm:text-[11px] font-bold text-blue-600 uppercase tracking-wider block truncate">Received Donations</span>
          <p className="text-xl sm:text-2xl font-extrabold text-blue-600">{completedReceived.length}</p>
        </div>
      </div>

      {/* Active Resource Needs List */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-6 shadow-xs space-y-4 min-w-0">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3 gap-2 min-w-0">
          <h2 className="text-base font-bold text-slate-900 truncate">Published Organization Resource Needs</h2>
          <Link to="/ngo/needs" className="text-xs font-bold text-purple-600 hover:underline flex-shrink-0 flex items-center gap-1">
            <span>Manage</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {needs.length === 0 ? (
          <div className="text-center py-8 space-y-3">
            <p className="text-xs text-slate-400">No resource needs published yet.</p>
            <Link
              to="/ngo/needs/new"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-purple-600 text-white font-bold text-xs rounded-xl shadow-md"
            >
              + Publish Community Need
            </Link>
          </div>
        ) : (
          <div className="space-y-3 min-w-0">
            {needs.slice(0, 5).map((need) => (
              <div key={need._id} className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 min-w-0">
                <div className="min-w-0 flex-1">
                  <h4 className="text-sm font-bold text-slate-900 truncate" title={need.title}>{need.title}</h4>
                  <p className="text-xs text-slate-500 mt-0.5 truncate">
                    Category: {need.category} • Required: {need.quantityRequired} • Received: {need.quantityReceived}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <Badge type={need.urgency === 'HIGH' || need.urgency === 'CRITICAL' ? 'AFFORDABLE' : 'VERIFIED'} text={need.urgency} />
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
