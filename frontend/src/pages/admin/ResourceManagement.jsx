import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { useNotifications } from '../../context/NotificationContext';
import Badge from '../../components/common/Badge';
import Loader from '../../components/common/Loader';
import { Package } from 'lucide-react';

export const ResourceManagement = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useNotifications();

  const fetchResources = async () => {
    setLoading(true);
    try {
      const res = await adminService.getResources();
      if (res.success) setResources(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, []);

  const handleUpdateStatus = async (id, status) => {
    try {
      const res = await adminService.updateResourceStatus(id, { status });
      if (res.success) {
        addToast(`Resource status updated to ${status}.`, 'info');
        fetchResources();
      }
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  if (loading) return <Loader label="Fetching platform resources..." />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <Package className="w-6 h-6 text-amber-500" />
          Admin Resource Management & Moderation
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Review, approve, hide, or remove system-wide resource listings.
        </p>
      </div>

      <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 font-bold uppercase tracking-wider text-slate-700">
              <tr>
                <th className="p-4">Title</th>
                <th className="p-4">Category</th>
                <th className="p-4">Provider</th>
                <th className="p-4">Type & Price</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Moderation Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {resources.map((res) => (
                <tr key={res._id} className="hover:bg-slate-50/50">
                  <td className="p-4 font-bold text-slate-900">{res.title}</td>
                  <td className="p-4 text-slate-600">{res.category}</td>
                  <td className="p-4 text-slate-700">{res.provider?.name}</td>
                  <td className="p-4">
                    <Badge type={res.listingType} text={res.listingType === 'FREE' ? 'FREE' : `₹${res.price}`} />
                  </td>
                  <td className="p-4"><Badge type={res.status} /></td>
                  <td className="p-4 text-right space-x-2">
                    {res.status === 'AVAILABLE' ? (
                      <button
                        onClick={() => handleUpdateStatus(res._id, 'HIDDEN')}
                        className="px-2.5 py-1 bg-amber-100 text-amber-900 font-bold text-[10px] rounded-lg"
                      >
                        Hide Listing
                      </button>
                    ) : (
                      <button
                        onClick={() => handleUpdateStatus(res._id, 'AVAILABLE')}
                        className="px-2.5 py-1 bg-emerald-600 text-white font-bold text-[10px] rounded-lg"
                      >
                        Unhide Listing
                      </button>
                    )}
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

export default ResourceManagement;
