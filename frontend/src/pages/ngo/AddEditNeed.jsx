import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES_CONFIG } from '../../config/categoryConfig';
import { needService } from '../../services/needService';
import { useNotifications } from '../../context/NotificationContext';
import { Building2, PlusCircle } from 'lucide-react';

export const AddEditNeed = () => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('EDUCATIONAL SUPPLIES');
  const [subcategory, setSubcategory] = useState('Notebooks');
  const [description, setDescription] = useState('');
  const [quantityRequired, setQuantityRequired] = useState(50);
  const [urgency, setUrgency] = useState('HIGH');
  const [address, setAddress] = useState('Salem Children Center, TN');
  const [loading, setLoading] = useState(false);

  const { addToast } = useNotifications();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await needService.createNeed({
        title,
        category,
        subcategory,
        description,
        quantityRequired: Number(quantityRequired),
        urgency,
        location: {
          type: 'Point',
          coordinates: [78.1420, 11.6620],
          address,
          city: 'Salem'
        }
      });

      if (res.success) {
        addToast('Resource need published successfully!', 'success');
        navigate('/ngo/needs');
      }
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <Building2 className="w-6 h-6 text-purple-600" />
          Publish Organization Resource Need
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Inform community providers about actual items needed for community projects or drive distribution.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Need Title *
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Need 50 School Notebooks for Salem Children Center"
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-purple-500 rounded-xl text-sm outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Category *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-purple-500 rounded-xl text-sm font-medium outline-none"
            >
              {Object.keys(CATEGORIES_CONFIG).map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Urgency Level *
            </label>
            <select
              value={urgency}
              onChange={(e) => setUrgency(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-purple-500 rounded-xl text-sm font-medium outline-none"
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="CRITICAL">Critical</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Description *
          </label>
          <textarea
            required
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Explain the purpose, target beneficiaries, and logistics..."
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-purple-500 rounded-xl text-sm outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Quantity Required *
            </label>
            <input
              type="number"
              min={1}
              required
              value={quantityRequired}
              onChange={(e) => setQuantityRequired(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Delivery Address *
            </label>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-sm rounded-xl shadow-lg shadow-purple-600/20 transition-all disabled:opacity-50"
        >
          {loading ? 'Publishing Need...' : 'Publish Need Post'}
        </button>
      </form>
    </div>
  );
};

export default AddEditNeed;
