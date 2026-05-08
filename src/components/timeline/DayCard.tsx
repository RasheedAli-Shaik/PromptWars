'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { TripDay, Stop, WEATHER_ICONS } from '@/lib/types';
import StopCard from './StopCard';
import { ChevronDown, MapPin, Clock, DollarSign } from 'lucide-react';

interface DayCardProps {
  day: TripDay;
  isActive: boolean;
  onToggle: () => void;
  selectedStop: Stop | null;
  onStopClick: (stop: Stop) => void;
}

export default function DayCard({ day, isActive, onToggle, selectedStop, onStopClick }: DayCardProps) {
  const dateFormatted = new Date(day.date).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className={`rounded-xl border transition-all ${isActive ? 'border-accent-200 bg-white shadow-sm' : 'border-gray-100 bg-gray-25 hover:bg-white'}`}>
      {/* Day Header */}
      <button
        onClick={onToggle}
        className="w-full px-4 py-3 flex items-center justify-between cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${isActive ? 'bg-accent-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
            {day.dayNumber}
          </div>
          <div className="text-left">
            <div className="text-sm font-semibold text-gray-900">Day {day.dayNumber}</div>
            <div className="text-xs text-gray-500">{dateFormatted}</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Weather */}
          <span className="text-sm">
            {WEATHER_ICONS[day.weather.condition]} {day.weather.tempHigh}°
          </span>
          {/* Cost */}
          <span className="text-xs text-gray-500 flex items-center gap-0.5">
            <DollarSign size={11} />€{day.totalCost}
          </span>
          {/* Travel time */}
          <span className="text-xs text-gray-500 flex items-center gap-0.5">
            <Clock size={11} />{day.totalTravelMinutes}m
          </span>
          {/* Stops count */}
          <span className="text-xs text-gray-400 flex items-center gap-0.5">
            <MapPin size={11} />{day.stops.length}
          </span>
          {/* Chevron */}
          <motion.div animate={{ rotate: isActive ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronDown size={16} className="text-gray-400" />
          </motion.div>
        </div>
      </button>

      {/* Expanded Content */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            {/* Route rationale */}
            <div className="px-4 pb-2">
              <p className="text-xs text-gray-500 italic bg-gray-50 rounded-lg px-3 py-2 border border-gray-100">
                💡 {day.routeRationale}
              </p>
            </div>

            {/* Stops */}
            <div className="px-2 pb-3">
              {day.stops.map((stop, idx) => (
                <StopCard
                  key={stop.id}
                  stop={stop}
                  index={idx}
                  isSelected={selectedStop?.id === stop.id}
                  onClick={() => onStopClick(stop)}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
