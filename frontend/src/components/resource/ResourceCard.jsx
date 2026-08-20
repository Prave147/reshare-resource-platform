import React from 'react';
import { Link } from 'react-router-dom';
import Badge from '../common/Badge';
import { MapPin, CheckCircle2, ArrowRight, Package } from 'lucide-react';

export const ResourceCard = ({ resource }) => {
  if (!resource) return null;

  const isFree = resource.listingType === 'FREE';
  const defaultImg = 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&auto=format&fit=crop';
  const mainImage = resource.images && resource.images.length > 0 ? resource.images[0] : defaultImg;

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden group">
      {/* Image Container */}
      <div className="relative h-48 bg-slate-100 overflow-hidden">
        <img
          src={mainImage}
          alt={resource.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => { e.target.src = defaultImg; }}
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge type={resource.listingType} text={isFree ? 'FREE' : 'AFFORDABLE'} />
        </div>
        <div className="absolute bottom-3 right-3 bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg">
          {resource.availableQuantity} Available
        </div>
      </div>

      {/* Body Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium mb-1.5">
            <span className="uppercase tracking-wider font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
              {resource.category}
            </span>
            <span className="capitalize">{resource.condition?.replace('_', ' ').toLowerCase()}</span>
          </div>

          <h3 className="text-base font-bold text-slate-900 line-clamp-2 group-hover:text-emerald-600 transition-colors">
            {resource.title}
          </h3>

          <p className="text-xs text-slate-500 mt-1.5 line-clamp-2">
            {resource.description}
          </p>
        </div>

        {/* Price & Location Details */}
        <div className="pt-3 border-t border-slate-100 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              {isFree ? (
                <span className="text-lg font-extrabold text-emerald-600">₹0</span>
              ) : (
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-extrabold text-amber-600">₹{resource.price?.toLocaleString()}</span>
                  <span className="text-[10px] text-slate-400 font-medium">second-hand price</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-1 text-xs text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span>{resource.location?.city || 'Salem'}</span>
            </div>
          </div>

          {/* Provider & Action */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <span>{resource.provider?.name || 'Community Provider'}</span>
              {resource.provider?.isVerified && (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" title="Verified Provider" />
              )}
            </div>

            <Link
              to={`/resources/${resource._id}`}
              className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 hover:text-emerald-700 group-hover:translate-x-0.5 transition-all"
            >
              View Details
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourceCard;
