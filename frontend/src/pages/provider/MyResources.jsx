import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { resourceService } from '../../services/resourceService';
import { useNotifications } from '../../context/NotificationContext';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { Package, PlusCircle, Trash2, Eye, ExternalLink } from 'lucide-react';

export const MyResources = () => {
  const { user } = useAuth();
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const { addToast } = useNotifications();

  const defaultImg = 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=200';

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
      setDeletingId(id);
      try {
        const res = await resourceService.deleteResource(id);
        if (res.success) {
          addToast('Resource removed successfully.', 'info');
          fetchMyResources();
        }
      } catch (err) {
        addToast(err.message || 'Failed to remove resource', 'error');
      } finally {
        setDeletingId(null);
      }
    }
  };

  if (loading) return <Loader label="Loading your resource listings..." />;

  return (
    <div className="space-y-6 min-w-0">
      <PageHeader
        title="Manage My Resource Listings"
        description="View, monitor, or remove your listed free and affordable community resources."
        icon={Package}
        action={
          <Link
            to="/provider/resources/new"
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 whitespace-nowrap"
          >
            <PlusCircle className="w-4 h-4 flex-shrink-0" />
            <span>+ Add Resource</span>
          </Link>
        }
      />

      {resources.length === 0 ? (
        <EmptyState
          title="No resources listed yet"
          description="Click below to list your first free or affordable resource for the community."
          actionText="+ List New Resource"
          onAction={() => window.location.href = '/provider/resources/new'}
        />
      ) : (
        <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs">
          {/* Desktop Table View (sm+) */}
          <div className="hidden sm:block table-container">
            <table className="w-full text-left text-xs table-fixed">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-700 font-bold uppercase tracking-wider">
                <tr>
                  <th className="p-4 w-5/12">Item Details</th>
                  <th className="p-4 w-2/12">Category</th>
                  <th className="p-4 w-2/12">Type & Price</th>
                  <th className="p-4 w-1/12 text-center">Available</th>
                  <th className="p-4 w-1/12 text-center">Status</th>
                  <th className="p-4 w-1/12 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {resources.map((res) => (
                  <tr key={res._id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-lg overflow-hidden border border-slate-200 bg-slate-100 flex-shrink-0">
                          <img
                            src={res.images?.[0] || defaultImg}
                            alt=""
                            className="w-full h-full object-cover"
                            onError={(e) => { e.target.src = defaultImg; }}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-bold text-slate-900 truncate" title={res.title}>
                            {res.title}
                          </p>
                          <p className="text-[10px] text-slate-400 capitalize truncate">
                            Condition: {res.condition?.replace('_', ' ').toLowerCase()}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="font-semibold text-slate-700 block truncate" title={res.category}>
                        {res.category}
                      </span>
                    </td>
                    <td className="p-4">
                      <Badge
                        type={res.listingType}
                        text={res.listingType === 'FREE' ? 'FREE' : `₹${res.price?.toLocaleString()}`}
                      />
                    </td>
                    <td className="p-4 text-center font-bold text-slate-900 whitespace-nowrap">
                      {res.availableQuantity} / {res.quantity}
                    </td>
                    <td className="p-4 text-center">
                      <Badge type={res.status} />
                    </td>
                    <td className="p-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          to={`/resources/${res._id}`}
                          className="p-1.5 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(res._id)}
                          disabled={deletingId === res._id}
                          className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-40"
                          title="Delete Listing"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards View (< sm) */}
          <div className="sm:hidden divide-y divide-slate-100">
            {resources.map((res) => (
              <div key={res._id} className="p-4 space-y-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-14 h-14 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 flex-shrink-0">
                    <img
                      src={res.images?.[0] || defaultImg}
                      alt=""
                      className="w-full h-full object-cover"
                      onError={(e) => { e.target.src = defaultImg; }}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[10px] font-semibold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded truncate">
                        {res.category}
                      </span>
                      <Badge type={res.status} />
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm truncate" title={res.title}>
                      {res.title}
                    </h3>
                    <p className="text-[11px] text-slate-400 capitalize">
                      Condition: {res.condition?.replace('_', ' ').toLowerCase()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                  <Badge
                    type={res.listingType}
                    text={res.listingType === 'FREE' ? 'FREE' : `₹${res.price?.toLocaleString()}`}
                  />
                  <span className="font-bold text-slate-700">
                    Available: {res.availableQuantity} of {res.quantity}
                  </span>
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/resources/${res._id}`}
                      className="p-1.5 text-slate-600 hover:text-emerald-600 bg-slate-100 rounded-lg"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => handleDelete(res._id)}
                      disabled={deletingId === res._id}
                      className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg disabled:opacity-40"
                      title="Delete Listing"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MyResources;
