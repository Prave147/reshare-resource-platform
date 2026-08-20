import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Unauthorized = () => {
  const { role, getRoleDashboardPath } = useAuth();

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 space-y-4">
      <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center">
        <ShieldAlert className="w-8 h-8" />
      </div>
      <h1 className="text-3xl font-extrabold text-slate-900">403 - Access Denied</h1>
      <p className="text-xs text-slate-500 max-w-sm">
        You are authenticated as <strong>{role || 'User'}</strong>, which does not have permission to view this route.
      </p>
      <Link
        to={role ? getRoleDashboardPath(role) : '/'}
        className="px-6 py-2.5 bg-slate-900 text-white font-bold text-xs rounded-xl shadow-md"
      >
        Return to My Dashboard
      </Link>
    </div>
  );
};

export default Unauthorized;
