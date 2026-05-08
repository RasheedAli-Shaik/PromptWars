'use client';

import { TripDay, Stop } from '@/lib/types';
import StopMarker from './StopMarker';

interface TripMapProps {
  day: TripDay;
  selectedStop: Stop | null;
  onStopClick: (stop: Stop) => void;
}

export default function TripMap({ day, selectedStop, onStopClick }: TripMapProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  const centerLat = day.stops.reduce((sum, s) => sum + s.lat, 0) / day.stops.length;
  const centerLng = day.stops.reduce((sum, s) => sum + s.lng, 0) / day.stops.length;

  return <GoogleMapView day={day} selectedStop={selectedStop} onStopClick={onStopClick} apiKey={apiKey} />;
}

/* Google Maps implementation */
function GoogleMapView({ day, selectedStop, onStopClick, apiKey }: TripMapProps & { apiKey?: string }) {
  // We construct the waypoints for directions
  const origin = `${day.stops[0]?.lat || 0},${day.stops[0]?.lng || 0}`;
  const destination = `${day.stops[day.stops.length - 1]?.lat || 0},${day.stops[day.stops.length - 1]?.lng || 0}`;
  const waypoints = day.stops.length > 2 ? `&waypoints=${day.stops.slice(1, -1).map(s => `${s.lat},${s.lng}`).join('|')}` : '';
  
  // If no API key is provided, the map will display "For development purposes only" watermark but will still show real geography
  const mapSrc = `https://www.google.com/maps/embed/v1/directions?key=${apiKey || 'YOUR_API_KEY'}&origin=${origin}&destination=${destination}${waypoints}&mode=walking&zoom=13`;

  return (
    <div className="relative w-full h-full bg-gray-100">
      <iframe
        className="w-full h-full border-0"
        loading="lazy"
        src={mapSrc}
        allowFullScreen
        title={`Day ${day.dayNumber} route map`}
      />
      
      {/* UI overlays over real map */}
      <div className="absolute top-6 left-6 glass-strong rounded-2xl px-5 py-3 shadow-xl border border-white">
        <p className="text-sm font-bold text-gray-900">
          📍 Day {day.dayNumber} Route
        </p>
        <p className="text-xs text-gray-500 mt-0.5">{day.stops.length} stops · {day.totalTravelMinutes} min travel</p>
      </div>

      <div className="absolute bottom-24 left-6 right-6 flex gap-3 overflow-x-auto pb-4 scrollbar-hide px-2">
        {day.stops.map((stop, idx) => (
          <button
            key={stop.id}
            onClick={() => onStopClick(stop)}
            className={`
              flex-shrink-0 glass-strong rounded-xl px-4 py-3 text-sm font-medium
              transition-all duration-300 ease-[--ease-spring] cursor-pointer min-w-[140px] text-left
              ${selectedStop?.id === stop.id
                ? 'ring-2 ring-accent-500 bg-white shadow-xl -translate-y-1'
                : 'hover:shadow-md hover:-translate-y-0.5 opacity-90'
              }
            `}
          >
            <div className="flex items-center gap-2 mb-1">
              <div className="w-5 h-5 rounded-full bg-accent-100 text-accent-700 flex items-center justify-center text-[10px] font-bold">
                {idx + 1}
              </div>
              <span className="text-xs text-gray-500 truncate">{stop.arrivalTime}</span>
            </div>
            <div className="font-bold text-gray-900 truncate">{stop.name}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
