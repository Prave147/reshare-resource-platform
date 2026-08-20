import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import Badge from '../../components/common/Badge';
import { ShieldAlert } from 'lucide-react';

export const ReportManagement = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await adminService.getReports();
        if (res.success) setReports(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  if (loading) return <Loader label="Fetching user flags & reports..." />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <ShieldAlert className="w-6 h-6 text-red-600" />
          User Moderation & Abuse Reports
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Review community reports regarding fake listings, damaged resources, or suspicious activity.
        </p>
      </div>

      {reports.length === 0 ? (
        <EmptyState title="No moderation reports" description="No abuse or fake listing reports submitted." />
      ) : (
        <div className="space-y-4">
          {reports.map((rep) => (
            <div key={rep._id} className="p-5 bg-white border border-slate-200/80 rounded-2xl flex justify-between items-center">
              <div>
                <span className="text-[10px] font-bold text-red-700 bg-red-50 px-2 py-0.5 rounded-md uppercase">
                  {rep.reason}
                </span>
                <h3 className="font-bold text-slate-900 text-sm mt-1">{rep.description}</h3>
                <p className="text-xs text-slate-400">Reporter: {rep.reporter?.name}</p>
              </div>
              <Badge type={rep.status} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReportManagement;
