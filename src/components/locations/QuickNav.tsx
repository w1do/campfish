import React from 'react';
import { MapPin } from 'lucide-react';

interface QuickNavProps {
  locations: {
    id: string;
    title: string;
    lat: number;
    lng: number;
    image?: string;
  }[];
}

const QuickNav: React.FC<QuickNavProps> = ({ locations }) => {
  const handleLocationClick = (lat: number, lng: number) => {
    const event = new CustomEvent('map-fly-to', {
      detail: { lat, lng, zoom: 15 }
    });
    window.dispatchEvent(event);
  };

  return (
    <div className="flex gap-4 overflow-x-auto pb-4 mb-6 scrollbar-hide">
      {locations.map((loc) => (
        <button
          key={loc.id}
          onClick={() => handleLocationClick(loc.lat, loc.lng)}
          className="flex-shrink-0 flex items-center gap-3 bg-white p-2 pr-4 rounded-2xl border border-slate-200 shadow-sm hover:border-orange-500 transition-all group text-left min-w-[200px]"
        >
          <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
            {loc.image ? (
              <img src={loc.image} alt={loc.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
            ) : (
              <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-400">
                <MapPin size={20} />
              </div>
            )}
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 line-clamp-1">{loc.title}</h4>
            <span className="text-[10px] text-orange-500 font-semibold uppercase tracking-wider">Перейти на карту</span>
          </div>
        </button>
      ))}
    </div>
  );
};

export default QuickNav;
