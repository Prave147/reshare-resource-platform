import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { resourceService } from '../../services/resourceService';
import ResourceCard from '../../components/resource/ResourceCard';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';

export const CategoryDetail = () => {
  const { categoryName } = useParams();
  const decodedCategory = decodeURIComponent(categoryName);
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategoryData = async () => {
      setLoading(true);
      try {
        const res = await resourceService.getResources({ category: decodedCategory });
        if (res.success) {
          setResources(res.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCategoryData();
  }, [decodedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex justify-between items-center border-b border-slate-200 pb-4">
        <div>
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Category</span>
          <h1 className="text-3xl font-extrabold text-slate-900">{decodedCategory}</h1>
        </div>
        <Link to="/categories" className="text-xs font-bold text-slate-600 hover:text-emerald-600">
          ← All Categories
        </Link>
      </div>

      {loading ? (
        <Loader label={`Fetching ${decodedCategory} listings...`} />
      ) : resources.length === 0 ? (
        <EmptyState
          title={`No resources available under ${decodedCategory}`}
          description="Be the first community provider to share items in this category!"
          actionText="List a Resource Now"
          onAction={() => window.location.href = '/provider/resources/new'}
        />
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

export default CategoryDetail;
