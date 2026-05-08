'use client';

import { Stop, CATEGORY_CONFIG } from '@/lib/types';
import WeatherBadge from './WeatherBadge';
import Badge from '@/components/ui/Badge';
import { Clock, Footprints, Car, Train } from 'lucide-react';

interface StopCardProps {
  stop: Stop;
  index: number;
  isSelected: boolean;
  onClick: () => void;
}

const modeIcons = {
  walk: Footprints,
  drive: Car,
  transit: Train,
  bike: Footprints,
};

export default function StopCard({ stop, index, isSelected, onClick }: StopCardProps) {
  const catConfig = CATEGORY_CONFIG[stop.category];
  const ModeIcon = stop.travelFromPrevious ? modeIcons[stop.travelFromPrevious.mode] : null;

  return (
    <div className="relative">
      {/* Travel leg connector */}
      {stop.travelFromPrevious && (
        <div className="flex items-center gap-2 py-1.5 px-3 ml-4">
          <div className="w-px h-4 bg-gray-200" />
          <div className="flex items-center gap-1 text-xs text-gray-400">
            {ModeIcon && <ModeIcon size={12} />}
            <span>{stop.travelFromPrevious.durationMinutes} min</span>
            <span>·</span>
            <span>{stop.travelFromPrevious.distanceKm} km</span>
          </div>
        </div>
      )}

      {/* Stop card */}
      <button
        onClick={onClick}
        className={`
          w-full text-left p-3 rounded-xl transition-all cursor-pointer
          ${isSelected
            ? 'bg-accent-50 border border-accent-200 shadow-sm'
            : 'hover:bg-gray-50 border border-transparent'
          }
        `}
      >
        <div className="flex items-start gap-3">
          {/* Stop number */}
          <div
            className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
            style={{ backgroundColor: catConfig.color }}
          >
            {index + 1}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="text-sm font-semibold text-gray-900 truncate">{stop.name}</h4>
              <WeatherBadge weather={stop.weather} compact />
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <Badge color={catConfig.color}>
                {catConfig.icon} {catConfig.label}
              </Badge>
              <span className="text-xs text-gray-500 flex items-center gap-1">
                <Clock size={11} />
                {stop.arrivalTime} – {stop.departureTime}
              </span>
            </div>

            <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-500">
              <span>{stop.dwellMinutes} min</span>
              <span>·</span>
              <span className={stop.cost.amount === 0 ? 'text-success-700 font-medium' : ''}>
                {stop.cost.amount === 0 ? 'Free' : `€${stop.cost.amount}`}
              </span>
              <span>·</span>
              <span>★ {stop.rating}</span>
            </div>
          </div>
        </div>
      </button>
    </div>
  );
}
