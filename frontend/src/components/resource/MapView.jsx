import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Link } from 'react-router-dom';

export const MapView = ({ resources = [], center = [11.6643, 78.1460], zoom = 13, height = 'h-[500px]' }) => {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapContainerRef.current).setView(center, zoom);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(mapInstanceRef.current);
    } else {
      mapInstanceRef.current.setView(center, zoom);
    }

    const map = mapInstanceRef.current;

    // Clear existing markers
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        map.removeLayer(layer);
      }
    });

    // Custom Icon Creators
    const createCustomIcon = (listingType, price) => {
      const isFree = listingType === 'FREE';
      const bgColor = isFree ? '#10b981' : '#f59e0b'; // Emerald or Amber
      const label = isFree ? 'FREE' : `₹${price}`;

      const html = `
        <div style="
          background-color: ${bgColor};
          color: white;
          font-weight: 800;
          font-size: 11px;
          padding: 4px 8px;
          border-radius: 20px;
          border: 2px solid white;
          box-shadow: 0 4px 10px rgba(0,0,0,0.3);
          white-space: nowrap;
          display: flex;
          align-items: center;
          gap: 4px;
        ">
          <span>${isFree ? '🎁' : '🏷️'}</span>
          <span>${label}</span>
        </div>
      `;

      return L.divIcon({
        html,
        className: 'custom-leaflet-marker',
        iconSize: [60, 25],
        iconAnchor: [30, 12]
      });
    };

    // Add resource markers
    resources.forEach((res) => {
      const coords = res.location?.coordinates;
      if (coords && coords.length === 2) {
        const [lng, lat] = coords;
        const icon = createCustomIcon(res.listingType, res.price);

        const popupContent = `
          <div style="font-family: sans-serif; padding: 4px; max-width: 200px;">
            <img src="${res.images?.[0] || ''}" style="width: 100%; height: 100px; object-fit: cover; border-radius: 8px; margin-bottom: 6px;" />
            <span style="font-size: 10px; font-weight: 700; color: ${res.listingType === 'FREE' ? '#059669' : '#d97706'}; uppercase;">
              ${res.listingType} • ${res.category}
            </span>
            <h4 style="font-size: 13px; font-weight: 700; margin: 2px 0; color: #0f172a;">${res.title}</h4>
            <p style="font-size: 11px; color: #64748b; margin-bottom: 8px;">📍 ${res.location?.address || 'Salem'}</p>
            <a href="/resources/${res._id}" style="display: block; text-align: center; background: #0f172a; color: white; text-decoration: none; font-weight: 700; font-size: 11px; padding: 6px; border-radius: 6px;">
              View Details →
            </a>
          </div>
        `;

        L.marker([lat, lng], { icon })
          .addTo(map)
          .bindPopup(popupContent);
      }
    });

  }, [resources, center, zoom]);

  return (
    <div className={`w-full ${height} rounded-2xl overflow-hidden border border-slate-200 shadow-md relative z-10`}>
      <div ref={mapContainerRef} className="w-full h-full" />
    </div>
  );
};

export default MapView;
