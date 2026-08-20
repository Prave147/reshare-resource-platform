import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { resourceService } from '../../services/resourceService';
import { getCategoryBySlug, SIDEBAR_CATEGORIES } from '../../config/categoryConfig';
import ResourceFilter from '../../components/resource/ResourceFilter';
import ResourceCard from '../../components/resource/ResourceCard';
import MapView from '../../components/resource/MapView';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { Map, Grid, Compass, Sparkles } from 'lucide-react';

export const Explore = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categorySlug = searchParams.get('category');
  const searchParam = searchParams.get('search');
  const typeParam = searchParams.get('type');

  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'map'

  // Resolve slug if category param exists
  const categoryConfigMatch = getCategoryBySlug(categorySlug);
  const initialCategoryName = categoryConfigMatch ? categoryConfigMatch.backendCategory : '';

  const [filters, setFilters] = useState({
    search: searchParam || '',
    category: initialCategoryName,
    categorySlug: categorySlug || '',
    subcategory: searchParams.get('subcategory') || '',
    listingType: typeParam || '',
    sort: 'newest'
  });

  // Sync state when URL query params change (e.g. user clicks sidebar category link)
  useEffect(() => {
    const slugMatch = getCategoryBySlug(categorySlug);
    const catName = slugMatch ? slugMatch.backendCategory : (searchParams.get('categoryName') || '');

    setFilters((prev) => ({
      ...prev,
      search: searchParams.get('search') || '',
      category: catName,
      categorySlug: categorySlug || '',
      subcategory: searchParams.get('subcategory') || '',
      listingType: searchParams.get('type') || prev.listingType
    }));
  }, [searchParams, categorySlug]);

  const fetchResources = async () => {
    setLoading(true);
    try {
      const res = await resourceService.getResources({
        search: filters.search,
        category: filters.category,
        subcategory: filters.subcategory,
        listingType: filters.listingType,
        sort: filters.sort
      });
      if (res.success) {
        setResources(res.data);
      }
    } catch (err) {
      console.error('Error fetching explore resources:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, [filters]);

  const handleFilterChange = (key, value) => {
    if (key === 'category') {
      const matched = SIDEBAR_CATEGORIES.find((c) => c.backendCategory === value);
      const newParams = new URLSearchParams(searchParams);
      if (matched) {
        newParams.set('category', matched.id);
      } else {
        newParams.delete('category');
      }
      setSearchParams(newParams);
    } else {
      setFilters((prev) => ({ ...prev, [key]: value }));
    }
  };

  const handleReset = () => {
    setFilters({
      search: '',
      category: '',
      categorySlug: '',
      subcategory: '',
      listingType: '',
      sort: 'newest'
    });
    setSearchParams({});
  };

  const selectedCategoryObj = getCategoryBySlug(categorySlug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Active Category Header if query param present */}
      {selectedCategoryObj && (
        <div className="p-4 bg-emerald-950 text-white rounded-2xl flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center">
              <selectedCategoryObj.icon className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">Selected Category Filter</span>
              <h2 className="text-lg font-extrabold">{selectedCategoryObj.label}</h2>
            </div>
          </div>

          <button
            onClick={handleReset}
            className="text-xs font-bold px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl transition-colors"
          >
            Clear Category Filter ✕
          </button>
        </div>
      )}

      {/* Explore Title & View Toggle */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
            <Compass className="w-6 h-6 text-emerald-600" />
            Explore Community Resources
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Discover free items or affordable second-hand resources shared by verified community members.
          </p>
        </div>

        {/* View Mode Toggle */}
        <div className="flex bg-slate-200/80 p-1 rounded-xl font-semibold text-xs text-slate-700">
          <button
            onClick={() => setViewMode('grid')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors ${
              viewMode === 'grid' ? 'bg-white text-slate-900 shadow-xs' : 'hover:text-slate-900'
            }`}
          >
            <Grid className="w-4 h-4" />
            Grid View
          </button>

          <button
            onClick={() => setViewMode('map')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors ${
              viewMode === 'map' ? 'bg-emerald-600 text-white shadow-xs font-bold' : 'hover:text-slate-900'
            }`}
          >
            <Map className="w-4 h-4" />
            Map View
          </button>
        </div>
      </div>

      {/* Filter Component */}
      <ResourceFilter
        filters={filters}
        onFilterChange={handleFilterChange}
        onReset={handleReset}
      />

      {/* Content Rendering */}
      {loading ? (
        <Loader label="Searching ReShare catalog..." />
      ) : resources.length === 0 ? (
        <EmptyState
          title="No resources match your filters"
          description="Try broadening your search term or selecting a different category."
          actionText="Reset Filters"
          onAction={handleReset}
        />
      ) : viewMode === 'map' ? (
        <div className="space-y-4">
          <p className="text-xs font-semibold text-slate-500">
            Showing {resources.length} resource pin(s) on OpenStreetMap:
          </p>
          <MapView resources={resources} height="h-[600px]" />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {resources.map((res) => (
            <ResourceCard key={res._id} resource={res} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Explore;
