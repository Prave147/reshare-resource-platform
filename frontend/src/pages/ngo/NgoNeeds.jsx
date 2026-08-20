import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { needService } from '../../services/needService';
import { useNotifications } from '../../context/NotificationContext';
import Badge from '../../components/common/Badge';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { Building2, PlusCircle, Trash2 } from 'lucide-react';

export const NgoNeeds = () => {
  const [needs, setNeeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useNotifications();

  const fetchNeeds = async () => {
    setLoading(true);
    try {
      const res = await needService.getNeeds();
      if (res.success) setNeeds(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNeeds();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to remove this published need post?')) {
      try {
        const res = await needService.deleteNeed(id);
        if (res.success) {
          addToast('Need post deleted.', 'info');
          fetchNeeds();
        }
      } catch (err) {
        addToast(err.message, 'error');
      }
    }
  };

  if (loading) return <Loader label="Loading resource needs..." />;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
            <Building2 className="w-6 h-6 text-purple-600" />
            Organization Resource Needs
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Publish community resource requirements to connect available resources with actual needs.
          </p>
        </div>

        <Link
          to="/ngo/needs/new"
          className="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs rounded-xl shadow-md flex items-center gap-1.5"
        >
          <PlusCircle className="w-4 h-4" />
          <span>+ Post Resource Need</span>
        </Link>
      </div>

      {needs.length === 0 ? (
        <EmptyState
          title="No resource needs published"
          description="Publish your organization's resource needs (e.g. 50 school notebooks) so providers can support you."
          actionText="+ Post Resource Need"
          onAction={() => window.location.href = '/ngo/needs/new'}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {needs.map((need) => (
            <div key={need._id} className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-bold text-purple-700 uppercase bg-purple-50 px-2 py-0.5 rounded-md">
                    {need.category}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-1">{need.title}</h3>
                </div>
                <button
                  onClick={() => handleDelete(need._id)}
                  className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-slate-600 line-clamp-2">{need.description}</p>

              <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-700">
                  Required: <strong>{need.quantityRequired}</strong> • Received: <strong>{need.quantityReceived}</strong>
                </span>
                <Badge type={need.status} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NgoNeeds;
