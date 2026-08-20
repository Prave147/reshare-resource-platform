import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ResourceForm from '../../components/resource/ResourceForm';
import { resourceService } from '../../services/resourceService';
import { useNotifications } from '../../context/NotificationContext';
import { PackagePlus } from 'lucide-react';

export const AddEditResource = () => {
  const [loading, setLoading] = useState(false);
  const { addToast } = useNotifications();
  const navigate = useNavigate();

  const handleCreateSubmit = async (payload) => {
    setLoading(true);
    try {
      const res = await resourceService.createResource(payload);
      if (res.success) {
        addToast('Resource listed successfully!', 'success');
        navigate('/provider/resources');
      }
    } catch (err) {
      addToast(err.message || 'Error creating resource', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <PackagePlus className="w-6 h-6 text-emerald-600" />
          List a New Resource
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Share useful books, food, electronics, or furniture for free or at an affordable price.
        </p>
      </div>

      <ResourceForm
        onSubmit={handleCreateSubmit}
        loading={loading}
        submitLabel="Publish Resource Listing"
      />
    </div>
  );
};

export default AddEditResource;
