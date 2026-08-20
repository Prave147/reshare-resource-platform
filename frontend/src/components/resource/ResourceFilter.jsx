import React from 'react';
import { CATEGORIES_CONFIG } from '../../config/categoryConfig';
import { Search, Filter, RotateCcw } from 'lucide-react';

export const ResourceFilter = ({ filters, onFilterChange, onReset }) => {
  const currentCategoryConfig = filters.category ? CATEGORIES_CONFIG[filters.category] : null;

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs space-y-4">
      {/* Top Search Row */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={filters.search || ''}
            onChange={(e) => onFilterChange('search', e.target.value)}
            placeholder="Search by keyword, book name, laptop model..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 rounded-xl text-sm outline-none transition-all"
          />
        </div>

        {/* FREE vs AFFORDABLE Quick Filter Buttons */}
        <div className="flex bg-slate-100 p-1 rounded-xl font-semibold text-xs text-slate-600">
          <button
            onClick={() => onFilterChange('listingType', '')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              !filters.listingType ? 'bg-white text-slate-900 shadow-xs' : 'hover:text-slate-900'
            }`}
          >
            All
          </button>
          <button
            onClick={() => onFilterChange('listingType', 'FREE')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              filters.listingType === 'FREE' ? 'bg-emerald-600 text-white shadow-xs font-bold' : 'hover:text-slate-900'
            }`}
          >
            🎁 FREE
          </button>
          <button
            onClick={() => onFilterChange('listingType', 'AFFORDABLE')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              filters.listingType === 'AFFORDABLE' ? 'bg-amber-500 text-white shadow-xs font-bold' : 'hover:text-slate-900'
            }`}
          >
            🏷️ AFFORDABLE
          </button>
        </div>
      </div>

      {/* Second Filter Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100 text-xs">
        {/* Category */}
        <div>
          <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
            Category
          </label>
          <select
            value={filters.category || ''}
            onChange={(e) => {
              onFilterChange('category', e.target.value);
              onFilterChange('subcategory', '');
            }}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium outline-none"
          >
            <option value="">All 8 Categories</option>
            {Object.keys(CATEGORIES_CONFIG).map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Subcategory */}
        <div>
          <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
            Subcategory
          </label>
          <select
            value={filters.subcategory || ''}
            onChange={(e) => onFilterChange('subcategory', e.target.value)}
            disabled={!currentCategoryConfig}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium outline-none disabled:opacity-50"
          >
            <option value="">All Subcategories</option>
            {currentCategoryConfig?.subcategories.map((sub) => (
              <option key={sub} value={sub}>
                {sub}
              </option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <div>
          <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
            Sort By
          </label>
          <select
            value={filters.sort || 'newest'}
            onChange={(e) => onFilterChange('sort', e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium outline-none"
          >
            <option value="newest">Newest First</option>
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>

      {/* Reset Action */}
      <div className="flex justify-end pt-1">
        <button
          onClick={onReset}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset All Filters
        </button>
      </div>
    </div>
  );
};

export default ResourceFilter;
