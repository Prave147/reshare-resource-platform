import React, { useState, useEffect } from 'react';
import { resourceService } from '../../services/resourceService';
import MapView from '../../components/resource/MapView';
import Loader from '../../components/common/Loader';

export const ExploreMap = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMapData = async () => {
      try {
        const res = await resourceService.getResources({ limit: 50 });
        if (res.success) {
          setResources(res.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadMapData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Resource Location Discovery Map
          </h1>
          <p className="text-xs text-slate-500">
            Interactive OpenStreetMap view of nearby free and affordable listings.
          </p>
        </div>
      </div>

      {loading ? (
        <Loader label="Loading Leaflet map layers..." />
      ) : (
        <MapView resources={resources} height="h-[75vh]" />
      )}
    </div>
  );
};

export default ExploreMap;
