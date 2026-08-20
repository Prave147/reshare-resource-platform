import React, { useState, useEffect } from 'react';
import { CATEGORIES_CONFIG } from '../../config/categoryConfig';
import { Plus, X, Image as ImageIcon, Sparkles } from 'lucide-react';

export const ResourceForm = ({ initialValues = null, onSubmit, loading = false, submitLabel = 'List Resource' }) => {
  const [title, setTitle] = useState(initialValues?.title || '');
  const [category, setCategory] = useState(initialValues?.category || 'BOOKS');
  const [subcategory, setSubcategory] = useState(initialValues?.subcategory || '');
  const [description, setDescription] = useState(initialValues?.description || '');
  const [quantity, setQuantity] = useState(initialValues?.quantity || 1);
  const [condition, setCondition] = useState(initialValues?.condition || 'GOOD');
  const [listingType, setListingType] = useState(initialValues?.listingType || 'FREE');
  const [price, setPrice] = useState(initialValues?.price || 0);
  const [pickupAvailable, setPickupAvailable] = useState(initialValues?.pickupAvailable ?? true);
  const [deliveryAvailable, setDeliveryAvailable] = useState(initialValues?.deliveryAvailable ?? true);
  
  // Images URL list
  const defaultImg = 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&auto=format&fit=crop';
  const [images, setImages] = useState(initialValues?.images || [defaultImg]);
  const [newImageUrl, setNewImageUrl] = useState('');

  // Location fields
  const [address, setAddress] = useState(initialValues?.location?.address || '42 Broad Way, Fairlands');
  const [city, setCity] = useState(initialValues?.location?.city || 'Salem');
  const [state, setState] = useState(initialValues?.location?.state || 'Tamil Nadu');

  // Dynamic Category Details state
  const [categoryDetails, setCategoryDetails] = useState(initialValues?.categoryDetails || {});

  // Update default subcategory when category changes
  useEffect(() => {
    const config = CATEGORIES_CONFIG[category];
    if (config && config.subcategories.length > 0) {
      if (!config.subcategories.includes(subcategory)) {
        setSubcategory(config.subcategories[0]);
      }
    }
  }, [category, subcategory]);

  // Sync price when listingType switches
  const handleListingTypeChange = (type) => {
    setListingType(type);
    if (type === 'FREE') {
      setPrice(0);
    } else if (price === 0) {
      setPrice(500); // Default reasonable initial price
    }
  };

  const handleCategoryDetailChange = (fieldName, value) => {
    setCategoryDetails((prev) => ({
      ...prev,
      [fieldName]: value
    }));
  };

  const handleAddImage = () => {
    if (newImageUrl.trim()) {
      setImages((prev) => [...prev, newImageUrl.trim()]);
      setNewImageUrl('');
    }
  };

  const handleRemoveImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (listingType === 'FREE' && Number(price) !== 0) {
      alert('FREE resources must have a price of ₹0.');
      return;
    }

    if (listingType === 'AFFORDABLE' && Number(price) <= 0) {
      alert('AFFORDABLE resources must have a price greater than ₹0.');
      return;
    }

    if (category === 'FOOD & GROCERIES' && !categoryDetails?.expiryDate) {
      alert('Expiry / Use-by date is required for Food & Groceries.');
      return;
    }

    const payload = {
      title,
      category,
      subcategory,
      description,
      quantity: Number(quantity),
      condition,
      listingType,
      price: listingType === 'FREE' ? 0 : Number(price),
      pickupAvailable,
      deliveryAvailable,
      images: images.length > 0 ? images : [defaultImg],
      location: {
        type: 'Point',
        coordinates: [78.1460, 11.6643],
        address,
        city,
        state
      },
      categoryDetails
    };

    onSubmit(payload);
  };

  const currentCategoryConfig = CATEGORIES_CONFIG[category];

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl w-full mx-auto bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-xs box-border">
      {/* 1. Basic Listing Info */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
          <Sparkles className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          <span>General Resource Details</span>
        </h3>

        {/* Listing Title */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Resource Title *
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Dell Core i5 Laptop or Engineering Textbooks"
            className="w-full max-w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 rounded-xl text-sm outline-none transition-all box-border"
          />
        </div>

        {/* Category & Subcategory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Category *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full max-w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 rounded-xl text-sm font-medium outline-none transition-all box-border"
            >
              {Object.keys(CATEGORIES_CONFIG).map((catName) => (
                <option key={catName} value={catName}>
                  {catName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Subcategory *
            </label>
            <select
              value={subcategory}
              onChange={(e) => setSubcategory(e.target.value)}
              className="w-full max-w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 rounded-xl text-sm font-medium outline-none transition-all box-border"
            >
              {currentCategoryConfig?.subcategories.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Description *
          </label>
          <textarea
            required
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Provide accurate details about item condition, usability, and features..."
            className="w-full max-w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 rounded-xl text-sm outline-none transition-all box-border"
          />
        </div>

        {/* Quantity & Condition */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Quantity Available *
            </label>
            <input
              type="number"
              min={1}
              required
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full max-w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 rounded-xl text-sm outline-none transition-all box-border"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Condition *
            </label>
            <select
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              className="w-full max-w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 rounded-xl text-sm font-medium outline-none transition-all box-border"
            >
              <option value="NEW">New (Unused)</option>
              <option value="LIKE_NEW">Like New (Barely Used)</option>
              <option value="GOOD">Good (Working & Usable)</option>
              <option value="FAIR">Fair (Visible Wear)</option>
              <option value="NEEDS_REPAIR">Needs Minor Repair</option>
            </select>
          </div>
        </div>
      </div>

      {/* 2. FREE vs AFFORDABLE Exchange Pricing */}
      <div className="space-y-4 p-4 sm:p-5 bg-slate-50 border border-slate-200/80 rounded-2xl">
        <h3 className="text-base font-bold text-slate-900 border-b border-slate-200 pb-2">
          Exchange Type & Pricing
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleListingTypeChange('FREE')}
            className={`p-4 rounded-xl border font-bold text-sm flex flex-col items-center justify-center transition-all ${
              listingType === 'FREE'
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/20'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
            }`}
          >
            <span className="text-lg mb-0.5">🎁 FREE</span>
            <span className="text-xs opacity-90 font-normal">Price = ₹0</span>
          </button>

          <button
            type="button"
            onClick={() => handleListingTypeChange('AFFORDABLE')}
            className={`p-4 rounded-xl border font-bold text-sm flex flex-col items-center justify-center transition-all ${
              listingType === 'AFFORDABLE'
                ? 'bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-500/20'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
            }`}
          >
            <span className="text-lg mb-0.5">🏷️ AFFORDABLE</span>
            <span className="text-xs opacity-90 font-normal">Reasonable Price</span>
          </button>
        </div>

        {listingType === 'AFFORDABLE' ? (
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Affordable Second-Hand Price (₹) *
            </label>
            <input
              type="number"
              min={1}
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="e.g. 1500"
              className="w-full max-w-full px-4 py-2.5 bg-white border border-slate-300 focus:border-amber-500 rounded-xl text-sm font-extrabold text-amber-600 outline-none box-border"
            />
            <p className="text-[11px] text-slate-500 mt-1">
              * Note: You will receive this resource amount upon transfer. Transportation fees are separate.
            </p>
          </div>
        ) : (
          <div className="p-3 bg-emerald-100/70 border border-emerald-200 rounded-xl text-xs text-emerald-900 font-medium">
            💚 <strong>FREE Resource:</strong> Recipients will pay ₹0 for this item. If delivery is chosen, recipient pays only transportation.
          </div>
        )}
      </div>

      {/* 3. Configuration-Driven Category Specifications */}
      {currentCategoryConfig && currentCategoryConfig.fields.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
            {category} Specifications
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {currentCategoryConfig.fields.map((field) => (
              <div key={field.name} className={field.type === 'textarea' ? 'sm:col-span-2' : ''}>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {field.label} {field.required && '*'}
                </label>

                {field.type === 'select' ? (
                  <select
                    value={categoryDetails[field.name] || ''}
                    onChange={(e) => handleCategoryDetailChange(field.name, e.target.value)}
                    required={field.required}
                    className="w-full max-w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 rounded-xl text-sm font-medium outline-none box-border"
                  >
                    <option value="">Select Option</option>
                    {field.options?.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : field.type === 'date' ? (
                  <input
                    type="date"
                    required={field.required}
                    value={categoryDetails[field.name] || ''}
                    onChange={(e) => handleCategoryDetailChange(field.name, e.target.value)}
                    className="w-full max-w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 rounded-xl text-sm outline-none box-border"
                  />
                ) : (
                  <input
                    type={field.type || 'text'}
                    required={field.required}
                    placeholder={field.placeholder || ''}
                    value={categoryDetails[field.name] || ''}
                    onChange={(e) => handleCategoryDetailChange(field.name, e.target.value)}
                    className="w-full max-w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 rounded-xl text-sm outline-none box-border"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Images & Location */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
          Photos & Location
        </h3>

        {/* Image URLs */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Image URLs
          </label>
          <div className="flex flex-col sm:flex-row gap-2 mb-3">
            <input
              type="url"
              value={newImageUrl}
              onChange={(e) => setNewImageUrl(e.target.value)}
              placeholder="Paste Image URL (https://...)"
              className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none max-w-full box-border"
            />
            <button
              type="button"
              onClick={handleAddImage}
              className="px-5 py-2.5 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition-colors flex-shrink-0"
            >
              Add Image
            </button>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {images.map((imgUrl, idx) => (
              <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-slate-200 bg-slate-100 group">
                <img
                  src={imgUrl}
                  alt="Preview"
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = defaultImg; }}
                />
                <button
                  type="button"
                  onClick={() => handleRemoveImage(idx)}
                  className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-full hover:bg-red-700 shadow-md transition-colors"
                  title="Remove Image"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Pickup Address */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Pickup Street Address *
            </label>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full max-w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none box-border"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              City *
            </label>
            <input
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full max-w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none box-border"
            />
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base rounded-xl shadow-lg shadow-emerald-600/20 transition-all duration-200 disabled:opacity-50"
      >
        {loading ? 'Saving Listing...' : submitLabel}
      </button>
    </form>
  );
};

export default ResourceForm;
