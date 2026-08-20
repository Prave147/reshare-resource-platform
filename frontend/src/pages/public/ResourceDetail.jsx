import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { resourceService } from '../../services/resourceService';
import { requestService } from '../../services/requestService';
import { wishlistService } from '../../services/wishlistService';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import MapView from '../../components/resource/MapView';
import Loader from '../../components/common/Loader';
import {
  MapPin,
  CheckCircle2,
  Heart,
  Truck,
  Building2,
  Calendar,
  ShieldCheck,
  Info,
  Clock,
  ArrowLeft
} from 'lucide-react';

export const ResourceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const { addToast } = useNotifications();

  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Request Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [pickupMethod, setPickupMethod] = useState('SELF_PICKUP'); // 'SELF_PICKUP' or 'DELIVERY'
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [wishlistSaved, setWishlistSaved] = useState(false);

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true);
      try {
        const res = await resourceService.getResourceById(id);
        if (res.success) {
          setResource(res.data);
          if (user?.location?.address) {
            setDeliveryAddress(user.location.address);
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [id, user]);

  if (loading) return <Loader label="Loading resource specifications..." />;
  if (!resource) {
    return (
      <div className="max-w-md mx-auto my-12 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-800">Resource Listing Not Found</h2>
        <button onClick={() => navigate('/explore')} className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold">
          Back to Explore
        </button>
      </div>
    );
  }

  const isFree = resource.listingType === 'FREE';
  const pricePerUnit = isFree ? 0 : resource.price;
  const totalResourceAmount = pricePerUnit * quantity;

  // Delivery Fee calculation (₹40 base + distance rate, e.g. ₹85)
  const deliveryFee = pickupMethod === 'DELIVERY' ? 85 : 0;
  const totalAmount = totalResourceAmount + deliveryFee;

  const handleOpenRequestModal = () => {
    if (!isAuthenticated) {
      navigate(`/login?redirect=/resources/${id}`);
      return;
    }
    setModalOpen(true);
  };

  const handleSaveWishlist = async () => {
    if (!isAuthenticated) {
      navigate(`/login?redirect=/resources/${id}`);
      return;
    }
    try {
      if (wishlistSaved) {
        await wishlistService.removeFromWishlist(id);
        setWishlistSaved(false);
        addToast('Removed from saved wishlist.', 'info');
      } else {
        await wishlistService.addToWishlist(id);
        setWishlistSaved(true);
        addToast('Saved to your wishlist!', 'success');
      }
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleSubmitRequest = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await requestService.createRequest({
        resourceId: resource._id,
        requestedQuantity: quantity,
        pickupMethod,
        deliveryAddress: pickupMethod === 'DELIVERY' ? deliveryAddress : '',
        notes
      });

      if (res.success) {
        addToast('Request submitted successfully!', 'success');
        setModalOpen(false);
        navigate('/app/requests');
      }
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const images = resource.images && resource.images.length > 0
    ? resource.images
    : ['https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&auto=format&fit=crop'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Back Link */}
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-emerald-600 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Resources
      </button>

      {/* Main Grid: Images & Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Image Gallery (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="relative h-80 sm:h-96 rounded-2xl bg-slate-100 overflow-hidden border border-slate-200">
            <img
              src={images[activeImageIdx]}
              alt={resource.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 left-3">
              <Badge type={resource.listingType} text={isFree ? 'FREE' : 'AFFORDABLE'} />
            </div>
          </div>

          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImageIdx(i)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                    activeImageIdx === i ? 'border-emerald-600 ring-2 ring-emerald-500/20' : 'border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Location Map Preview */}
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-emerald-600" />
              Pickup Location Coordinates
            </h4>
            <MapView resources={[resource]} height="h-48" zoom={14} />
          </div>
        </div>

        {/* Right Column: Listing Details (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                {resource.category}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                • {resource.subcategory}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
              {resource.title}
            </h1>

            {/* Price Header */}
            <div className="mt-4 flex items-baseline gap-3 p-4 bg-slate-50 border border-slate-200/80 rounded-2xl">
              {isFree ? (
                <div>
                  <span className="text-3xl font-extrabold text-emerald-600">₹0</span>
                  <span className="text-xs text-slate-500 font-medium ml-2">Resource is completely FREE</span>
                </div>
              ) : (
                <div>
                  <span className="text-3xl font-extrabold text-amber-600">₹{resource.price?.toLocaleString()}</span>
                  <span className="text-xs text-slate-500 font-medium ml-2">Affordable Second-Hand Price</span>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleOpenRequestModal}
              disabled={resource.availableQuantity === 0}
              className={`flex-1 py-3.5 px-6 font-extrabold text-sm rounded-xl shadow-lg transition-all ${
                isFree
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20'
                  : 'bg-amber-500 hover:bg-amber-600 text-white shadow-amber-500/20'
              } disabled:opacity-50`}
            >
              {resource.availableQuantity === 0
                ? 'CURRENTLY RESERVED'
                : isFree
                ? 'REQUEST FREE RESOURCE'
                : 'BUY / REQUEST ITEM'}
            </button>

            <button
              onClick={handleSaveWishlist}
              className={`p-3.5 rounded-xl border font-semibold text-sm transition-colors flex items-center gap-2 ${
                wishlistSaved
                  ? 'bg-red-50 text-red-600 border-red-200'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Heart className={`w-5 h-5 ${wishlistSaved ? 'fill-red-600 text-red-600' : ''}`} />
              <span>{wishlistSaved ? 'Saved' : 'Save'}</span>
            </button>
          </div>

          {/* Metadata Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 bg-white border border-slate-200 rounded-xl space-y-1">
              <span className="text-slate-400 font-semibold uppercase">Condition</span>
              <p className="font-bold text-slate-800 capitalize">{resource.condition?.replace('_', ' ').toLowerCase()}</p>
            </div>
            <div className="p-3.5 bg-white border border-slate-200 rounded-xl space-y-1">
              <span className="text-slate-400 font-semibold uppercase">Available</span>
              <p className="font-bold text-slate-800">{resource.availableQuantity} of {resource.quantity} units</p>
            </div>
            <div className="p-3.5 bg-white border border-slate-200 rounded-xl space-y-1">
              <span className="text-slate-400 font-semibold uppercase">Delivery Option</span>
              <p className="font-bold text-emerald-600">Self Pickup or Partner Delivery</p>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2 pt-2">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Description</h3>
            <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line bg-white p-4 border border-slate-200/80 rounded-xl">
              {resource.description}
            </p>
          </div>

          {/* Category Specific Technical Details */}
          {resource.categoryDetails && Object.keys(resource.categoryDetails).length > 0 && (
            <div className="space-y-2 pt-2">
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                {resource.category} Specifications
              </h3>
              <div className="bg-white border border-slate-200/80 rounded-xl p-4 divide-y divide-slate-100 text-xs">
                {Object.entries(resource.categoryDetails).map(([key, val]) => {
                  if (!val) return null;
                  return (
                    <div key={key} className="py-2 flex justify-between">
                      <span className="font-semibold text-slate-500 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                      <span className="font-bold text-slate-900">{String(val)}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Provider Card */}
          <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center">
                {resource.provider?.name?.charAt(0) || 'P'}
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1">
                  {resource.provider?.name}
                  {resource.provider?.isVerified && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" title="Verified Provider" />
                  )}
                </h4>
                <p className="text-[11px] text-slate-500">📍 {resource.location?.address || 'Salem, TN'}</p>
              </div>
            </div>

            <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-lg">
              Verified Provider
            </span>
          </div>
        </div>
      </div>

      {/* Request / Checkout Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={isFree ? 'Request Free Resource' : 'Confirm Purchase Request'}
      >
        <form onSubmit={handleSubmitRequest} className="space-y-6">
          {/* Quantity Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Select Quantity *
            </label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-10 rounded-xl bg-slate-100 font-bold text-slate-700 hover:bg-slate-200"
              >
                -
              </button>
              <span className="text-base font-extrabold w-8 text-center">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(resource.availableQuantity, q + 1))}
                className="w-10 h-10 rounded-xl bg-slate-100 font-bold text-slate-700 hover:bg-slate-200"
              >
                +
              </button>
              <span className="text-xs text-slate-400 font-medium ml-2">
                (Max: {resource.availableQuantity})
              </span>
            </div>
          </div>

          {/* Receive Method Choice */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Delivery Method *
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPickupMethod('SELF_PICKUP')}
                className={`p-3.5 rounded-xl border text-xs font-bold text-left transition-all ${
                  pickupMethod === 'SELF_PICKUP'
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="font-extrabold">🚶 SELF PICKUP</div>
                <div className="text-[10px] opacity-80 font-normal mt-0.5">Delivery Fee = ₹0</div>
              </button>

              <button
                type="button"
                onClick={() => setPickupMethod('DELIVERY')}
                className={`p-3.5 rounded-xl border text-xs font-bold text-left transition-all ${
                  pickupMethod === 'DELIVERY'
                    ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="font-extrabold">🚚 REQUEST DELIVERY</div>
                <div className="text-[10px] opacity-80 font-normal mt-0.5">Delivery Partner transport</div>
              </button>
            </div>
          </div>

          {/* Delivery Address Input */}
          {pickupMethod === 'DELIVERY' && (
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Delivery Address *
              </label>
              <textarea
                required
                rows={2}
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                placeholder="Enter complete delivery street address..."
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none"
              />
            </div>
          )}

          {/* Notes */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Note for Provider (Optional)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Can pick up Saturday morning"
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none"
            />
          </div>

          {/* Transparent Cost Breakdown Display */}
          <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-2 text-xs">
            <h4 className="font-bold text-slate-900 border-b border-slate-200 pb-1.5 uppercase tracking-wider">
              Transparent Pricing Summary
            </h4>

            <div className="flex justify-between text-slate-600">
              <span>Resource Price ({quantity} unit(s)):</span>
              <span className="font-bold text-slate-900">₹{totalResourceAmount.toLocaleString()}</span>
            </div>

            <div className="flex justify-between text-slate-600">
              <span>Delivery Fee ({pickupMethod === 'DELIVERY' ? 'Est. 3.5 km' : 'Self Pickup'}):</span>
              <span className="font-bold text-blue-600">₹{deliveryFee.toLocaleString()}</span>
            </div>

            <div className="border-t border-slate-200 pt-2 flex justify-between text-sm font-extrabold text-slate-900">
              <span>Total Payment Amount:</span>
              <span className={isFree && pickupMethod === 'SELF_PICKUP' ? 'text-emerald-600' : 'text-slate-900'}>
                ₹{totalAmount.toLocaleString()}
              </span>
            </div>

            {isFree && pickupMethod === 'DELIVERY' && (
              <p className="text-[11px] text-emerald-700 font-semibold bg-emerald-50 p-2 rounded-lg border border-emerald-200 mt-2">
                "The resource is FREE. You are paying only for transportation."
              </p>
            )}
          </div>

          {/* Confirm Button */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm rounded-xl shadow-md transition-all disabled:opacity-50"
          >
            {submitting ? 'Submitting Request...' : 'Confirm & Submit Request'}
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default ResourceDetail;
