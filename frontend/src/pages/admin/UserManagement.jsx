import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { useNotifications } from '../../context/NotificationContext';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import Loader from '../../components/common/Loader';
import { Users, Search } from 'lucide-react';

export const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [roleFilter, setRoleFilter] = useState('');
  const [search, setSearch] = useState('');
  const { addToast } = useNotifications();

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await adminService.getUsers({ role: roleFilter, search });
      if (res.success) setUsers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [roleFilter, search]);

  const handleToggleStatus = async (user) => {
    try {
      const res = await adminService.updateUserStatus(user._id, !user.isActive);
      if (res.success) {
        addToast(res.message, 'success');
        fetchUsers();
      }
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleVerify = async (userId, status) => {
    try {
      const res = await adminService.verifyUser(userId, status, 'Admin approved verification docs.');
      if (res.success) {
        addToast(res.message, 'success');
        fetchUsers();
      }
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  if (loading) return <Loader label="Fetching user account registry..." />;

  return (
    <div className="space-y-6 min-w-0">
      <PageHeader
        title="User Management & Verification"
        description="Manage user accounts, platform roles, active statuses, and organization verifications."
        icon={Users}
      />

      {/* Filter Row */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-4 flex flex-col sm:flex-row gap-3 min-w-0">
        <div className="relative flex-1 min-w-0">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search user name or email..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none max-w-full box-border"
          />
        </div>

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold outline-none flex-shrink-0"
        >
          <option value="">All Roles</option>
          <option value="INDIVIDUAL">INDIVIDUAL</option>
          <option value="PROVIDER">PROVIDER</option>
          <option value="NGO">NGO</option>
          <option value="DELIVERY_PARTNER">DELIVERY PARTNER</option>
          <option value="ADMIN">ADMIN</option>
        </select>
      </div>

      {/* Users Table Container */}
      <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs min-w-0">
        <div className="table-container">
          <table className="w-full text-left text-xs min-w-[650px]">
            <thead className="bg-slate-50 border-b border-slate-200 font-bold uppercase tracking-wider text-slate-700">
              <tr>
                <th className="p-4">User</th>
                <th className="p-4">Role</th>
                <th className="p-4">Location</th>
                <th className="p-4">Verification</th>
                <th className="p-4">Account Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {users.map((u) => (
                <tr key={u._id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="p-4">
                    <p className="font-bold text-slate-900 truncate max-w-[200px]" title={u.name}>{u.name}</p>
                    <p className="text-[11px] text-slate-400 truncate max-w-[200px]" title={u.email}>{u.email}</p>
                  </td>
                  <td className="p-4">
                    <span className="font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md uppercase text-[10px] tracking-wider whitespace-nowrap">
                      {u.role?.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="p-4 text-slate-600 truncate max-w-[120px]">{u.location?.city || 'Salem'}, TN</td>
                  <td className="p-4 whitespace-nowrap">
                    <Badge type={u.verificationStatus || 'VERIFIED'} />
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <span className={`font-bold px-2 py-0.5 rounded-md text-[11px] ${u.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {u.isActive ? 'Active' : 'Deactivated'}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-2 whitespace-nowrap">
                    {u.verificationStatus === 'PENDING' && (
                      <button
                        onClick={() => handleVerify(u._id, 'VERIFIED')}
                        className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] rounded-lg shadow-xs transition-colors"
                      >
                        Approve Verify
                      </button>
                    )}
                    <button
                      onClick={() => handleToggleStatus(u)}
                      className={`px-2.5 py-1 text-[10px] font-bold rounded-lg transition-colors ${
                        u.isActive ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-green-50 text-green-700 hover:bg-green-100'
                      }`}
                    >
                      {u.isActive ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
