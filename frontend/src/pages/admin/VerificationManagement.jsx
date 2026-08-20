import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { useNotifications } from '../../context/NotificationContext';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { CheckCircle2, ShieldCheck, XCircle } from 'lucide-react';

export const VerificationManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useNotifications();

  const fetchVerifications = async () => {
    setLoading(true);
    try {
      const res = await adminService.getUsers({ verificationStatus: 'PENDING' });
      if (res.success) setUsers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVerifications();
  }, []);

  const handleAction = async (id, status) => {
    try {
      const res = await adminService.verifyUser(id, status, 'Admin reviewed documentation.');
      if (res.success) {
        addToast(res.message, 'success');
        fetchVerifications();
      }
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  if (loading) return <Loader label="Fetching pending organization verifications..." />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <CheckCircle2 className="w-6 h-6 text-purple-600" />
          Organization & Partner Verification Queue
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Review registration details and grant verified status to NGOs, providers, and delivery partners.
        </p>
      </div>

      {users.length === 0 ? (
        <EmptyState title="No pending verifications" description="All organization and delivery partner applications have been processed." />
      ) : (
        <div className="space-y-4">
          {users.map((u) => (
            <div key={u._id} className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md">
                  {u.role}
                </span>
                <h3 className="text-base font-bold text-slate-900">{u.name}</h3>
                <p className="text-xs text-slate-500">Email: {u.email} • Phone: {u.phone}</p>
                {u.organizationDetails?.organizationName && (
                  <p className="text-xs font-semibold text-slate-700">
                    Org: {u.organizationDetails.organizationName} ({u.organizationDetails.organizationType})
                  </p>
                )}
                {u.vehicleDetails?.vehicleNumber && (
                  <p className="text-xs font-semibold text-slate-700">
                    Vehicle: {u.vehicleDetails.vehicleType} ({u.vehicleDetails.vehicleNumber})
                  </p>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleAction(u._id, 'VERIFIED')}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-xs"
                >
                  APPROVE VERIFICATION
                </button>
                <button
                  onClick={() => handleAction(u._id, 'REJECTED')}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs rounded-xl"
                >
                  REJECT
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default VerificationManagement;
