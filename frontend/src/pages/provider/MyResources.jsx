import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { resourceService } from '../../services/resourceService';
import { useNotifications } from '../../context/NotificationContext';
import Badge from '../../components/common/Badge';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { Package, PlusCircle, Trash2, Edit } from 'lucide-react';

export const MyResources = () => {
  const { user } = useAuth();
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useNotifications();

  const fetchMyResources = async () => {
    setLoading(true);
    try {
      const res = await resourceService.getResources({ provider: user._id });
      if (res.success) {
        setResources(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?._id) fetchMyResources();
  }, [user]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to remove this listed resource?')) {
      try {
        const res = await resourceService.deleteResource(id);
        if (res.success) {
          addToast('Resource removed successfully.', 'info');
          fetchMyResources();
        }
      } catch (err) {
        addToast(err.message, 'error');
      }
    }
  };

  if (loading) return <Loader label="Loading your listings..." />;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
            <Package className="w-6 h-6 text-emerald-600" />
            Manage My Resource Listings
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            View, edit, or remove your listed free or affordable resources.
          </p>
        </div>

        <Link
          to="/provider/resources/new"
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-md flex items-center gap-1.5"
        >
          <PlusCircle className="w-4 h-4" />
          <span>+ Add Resource</span>
        </Link>
      </div>

      {resources.length === 0 ? (
        <EmptyState
          title="No resources listed yet"
          description="Click below to add your first free or affordable resource."
          actionText="+ List New Resource"
          onAction={() => window.location.href = '/provider/resources/new'}
        />
      ) : (
        <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-700 font-bold uppercase tracking-wider">
                <tr>
                  <th className="p-4">Item</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Type & Price</th>
                  <th className="p-4">Available Qty</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {resources.map((res) => (
                  <tr key={res._id} className="hover:bg-slate-50/50">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={res.images?.[0] || 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=200'}
                          alt=""
                          className="w-10 h-10 rounded-lg object-cover border border-slate-200"
                        />
                        <div>
                          <p className="font-bold text-slate-900 line-clamp-1">{res.title}</p>
                          <p className="text-[10px] text-slate-400 capitalize">{res.condition}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 font-semibold text-slate-700">{res.category}</td>
                    <td className="p-4">
                      <Badge
                        type={res.listingType}
                        text={res.listingType === 'FREE' ? 'FREE' : `₹${res.price}`}
                      />
                    </td>
                    <td className="p-4 font-bold text-slate-900">{res.availableQuantity} of {res.quantity}</td>
                    <td className="p-4">
                      <Badge type={res.status} />
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleDelete(res._id)}
                        className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg"
                        title="Delete Listing"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyResources;
