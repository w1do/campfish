import React, { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Fish, MapPin, Anchor, ExternalLink } from 'lucide-react';

// Исправление путей к иконкам Leaflet в React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: typeof icon === 'string' ? icon : icon.src,
  shadowUrl: typeof iconShadow === 'string' ? iconShadow : iconShadow.src,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

// Custom Icons for different categories
const createCustomIcon = (type: string) => {
  const isFishing = ['Река', 'Озеро', 'Пруд'].includes(type);
  const color = isFishing ? '#f97316' : '#22c55e'; // Orange for fishing, Green for tourism
  
  return L.divIcon({
    className: 'custom-div-icon',
    html: `
      <div class="relative flex items-center justify-center w-10 h-10 transition-transform hover:scale-110">
        <div class="absolute inset-0 bg-white rounded-xl shadow-lg border-2" style="border-color: ${color}"></div>
        <div class="relative z-10" style="color: ${color}">
          ${isFishing 
            ? '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 12c.94 0 1.89.44 2.83 1.33 1.88 1.78 3.77 1.78 5.66 0 .95-.89 1.9-1.33 2.84-1.33 1.89 0 3.77.89 5.67 2.67V3.33C21.6 1.56 19.7 0 17.83 0c-.94 0-1.89.44-2.83 1.33-1.88 1.78-3.77 1.78-5.66 0C8.4.44 7.45 0 6.5 0 4.6 0 2.72 1.56.83 3.33V14.67C2.73 12.89 4.61 12 6.5 12Z"/><path d="M18 11V5"/><path d="M11 11V5"/><path d="M15 11v-1"/><path d="M8 11v-1"/></svg>' 
            : '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/></svg>'}
        </div>
        <div class="absolute -bottom-1.5 w-3 h-3 bg-white rotate-45 border-b-2 border-r-2" style="border-color: ${color}"></div>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 45],
    popupAnchor: [0, -40]
  });
};

interface MapLocation {
  id: string;
  title: string;
  lat: number;
  lng: number;
  image?: string;
  category?: string;
  fish?: string[];
  region?: string;
  tackle?: string[];
  water?: string[];
  description?: string;
}

interface MapProps {
  locations: MapLocation[];
  center?: [number, number];
  zoom?: number;
  className?: string;
}

const Map: React.FC<MapProps> = ({
  locations,
  center,
  zoom = 13,
  className = 'h-[400px] w-full rounded-2xl',
}) => {
  const mapRef = useRef<L.Map | null>(null);
  const [filteredLocations, setFilteredLocations] = React.useState<MapLocation[]>(locations);

  const defaultCenter: [number, number] =
    center ||
    (filteredLocations.length > 0
      ? [filteredLocations[0].lat, filteredLocations[0].lng]
      : [55.7558, 37.6173]);

  useEffect(() => {
    if (mapRef.current) {
      mapRef.current.invalidateSize();
      
      // Если локаций много и они изменились, пробуем вписать их в экран
      if (filteredLocations.length > 0 && mapRef.current) {
        const bounds = L.latLngBounds(filteredLocations.map(l => [l.lat, l.lng]));
        mapRef.current.fitBounds(bounds, { padding: [50, 50], maxZoom: 12 });
      }
    }
  }, [filteredLocations]);

  useEffect(() => {
    const handleFilter = (e: any) => {
      if (e.detail) {
        const filters = e.detail;
        const newFiltered = locations.filter(loc => {
          const matchesSearch = filters.search === '' || 
            loc.title.toLowerCase().includes(filters.search.toLowerCase()) || 
            (loc.description && loc.description.toLowerCase().includes(filters.search.toLowerCase()));
          
          const matchesCategory = filters.category === 'Все категории' || 
            loc.category === filters.category;
          
          const matchesRegion = filters.region === '' || 
            loc.region === filters.region ||
            (filters.region === 'fixed' && loc.region !== '');
          
          const matchesFish = filters.fish === '' || 
            (loc.fish && loc.fish.includes(filters.fish));
          
          const matchesTackle = filters.tackle === '' || 
            (loc.tackle && loc.tackle.includes(filters.tackle));
          
          const matchesWater = filters.water === undefined || filters.water === '' || 
            (loc.water && loc.water.some((w: string) => w.toLowerCase() === filters.water.toLowerCase()));

          return matchesSearch && matchesCategory && matchesRegion && matchesFish && matchesTackle && matchesWater;
        });
        setFilteredLocations(newFiltered);
      }
    };

    window.addEventListener('filter-locations', handleFilter);
    return () => window.removeEventListener('filter-locations', handleFilter);
  }, [locations]);

  useEffect(() => {
    const handleFlyTo = (e: any) => {
      if (mapRef.current && e.detail) {
        const { lat, lng, zoom: flyZoom } = e.detail;
        mapRef.current.flyTo([lat, lng], flyZoom || zoom, {
          duration: 1.5
        });
      }
    };

    window.addEventListener('map-fly-to', handleFlyTo);
    return () => window.removeEventListener('map-fly-to', handleFlyTo);
  }, [zoom]);

  return (
    <div
      className={`${className} overflow-hidden border border-slate-200 shadow-inner bg-slate-100 relative z-0`}
    >
      <style dangerouslySetInnerHTML={{ __html: `
        .leaflet-popup-content-wrapper {
          padding: 0;
          overflow: hidden;
          border-radius: 20px;
          box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
        }
        .leaflet-popup-content {
          margin: 12px;
          line-height: 1.4;
          width: 280px !important;
        }
        .leaflet-popup-tip-container {
          display: none;
        }
        .custom-div-icon {
          background: none !important;
          border: none !important;
        }
      `}} />
      <MapContainer
        center={defaultCenter}
        zoom={zoom}
        scrollWheelZoom={false}
        className="h-full w-full"
        ref={mapRef}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {filteredLocations.map((loc) => (
          <Marker 
            key={loc.id} 
            position={[loc.lat, loc.lng]}
            icon={createCustomIcon(loc.category || '')}
          >
            <Popup minWidth={280} className="custom-popup">
              <div className="flex flex-col overflow-hidden">
                {loc.image && (
                  <div className="h-40 w-full -mt-3 -mx-3 mb-3 overflow-hidden relative">
                    <img
                      src={loc.image}
                      alt={loc.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                    <div className="absolute top-3 left-3 bg-orange-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg shadow-orange-500/30">
                      {loc.category}
                    </div>
                  </div>
                )}
                
                <div className="px-1 py-1">
                  <h3 className="font-bold text-slate-900 m-0 text-lg leading-tight mb-2">
                    {loc.title}
                  </h3>
                  
                  {loc.description && (
                    <p className="text-slate-500 text-xs line-clamp-2 mb-4 leading-relaxed">
                      {loc.description}
                    </p>
                  )}

                  <div className="space-y-3 mb-5">
                    {loc.fish && loc.fish.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {loc.fish.slice(0, 4).map((f) => (
                          <span
                            key={f}
                            className="inline-flex items-center gap-1 bg-orange-50 text-orange-600 text-[10px] font-bold px-2 py-0.5 rounded-md border border-orange-100"
                          >
                            <Fish size={10} />
                            {f}
                          </span>
                        ))}
                      </div>
                    )}
                    
                    {loc.tackle && loc.tackle.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {loc.tackle.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="inline-flex items-center gap-1 bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-md border border-slate-200"
                          >
                            <Anchor size={10} />
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <a
                    href={`/locations/${loc.id.includes('/') ? loc.id.split('/')[1] : loc.id}`}
                    className="flex items-center justify-center gap-2 w-full bg-slate-900 text-white text-xs font-bold py-3 rounded-xl no-underline hover:bg-orange-500 transition-all shadow-lg shadow-slate-900/10 hover:shadow-orange-500/20"
                  >
                    Перейти к месту
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default Map;
