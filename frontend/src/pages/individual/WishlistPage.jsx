import React, { useState, useEffect } from 'react';
import { wishlistService } from '../../services/wishlistService';
import ResourceCard from '../../components/resource/ResourceCard';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { Heart } from 'lucide-react';

export const WishlistPage = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const res = await wishlistService.getWishlist();
        if (res.success) {
          setResources(res.data || []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchWishlist();
  }, []);

  if (loading) return <Loader label="Fetching saved resources..." />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <Heart className="w-6 h-6 text-red-500 fill-red-500" />
          My Saved Wishlist
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Keep track of items you plan to request or buy later.
        </p>
      </div>

      {resources.length === 0 ? (
        <EmptyState
          title="Your wishlist is empty"
          description="Click the heart icon on any resource card to save it here for easy access."
          actionText="Explore Resources"
          onAction={() => window.location.href = '/explore'}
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

export default WishlistPage;
