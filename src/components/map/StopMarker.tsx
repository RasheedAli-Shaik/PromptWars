'use client';

import { Stop, CATEGORY_CONFIG } from '@/lib/types';

interface StopMarkerProps {
  stop: Stop;
  index: number;
  isSelected: boolean;
  onClick: () => void;
}

export default function StopMarker({ stop, index, isSelected, onClick }: StopMarkerProps) {
  const config = CATEGORY_CONFIG[stop.category];

  return (
    <button
      onClick={onClick}
      className="relative group cursor-pointer"
      aria-label={`Stop ${index + 1}: ${stop.name}`}
      style={{ transform: 'translate(-50%, -100%)' }}
    >
      {/* Pulse ring for selected */}
      {isSelected && (
        <div
          className="absolute inset-0 rounded-full"
          style={{
            animation: 'pulse-ring 1.5s cubic-bezier(0.215, 0.61, 0.355, 1) infinite',
            backgroundColor: `${config.color}30`,
            width: '44px',
            height: '44px',
            top: '-6px',
            left: '-6px',
          }}
        />
      )}

      {/* Marker pin */}
      <div
        className={`
          relative w-8 h-8 rounded-full flex items-center justify-center
          text-white text-xs font-bold shadow-md
          transition-transform group-hover:scale-110
          ${isSelected ? 'scale-125 ring-3 ring-white shadow-lg' : ''}
        `}
        style={{ backgroundColor: config.color }}
      >
        {index + 1}
      </div>

      {/* Pin tail */}
      <div
        className="w-0 h-0 mx-auto -mt-0.5"
        style={{
          borderLeft: '6px solid transparent',
          borderRight: '6px solid transparent',
          borderTop: `8px solid ${config.color}`,
        }}
      />

      {/* Tooltip */}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <div className="bg-gray-900 text-white text-xs px-2.5 py-1.5 rounded-lg whitespace-nowrap shadow-lg">
          <div className="font-medium">{stop.name}</div>
          <div className="text-gray-300">{stop.arrivalTime} · {stop.cost.amount === 0 ? 'Free' : `€${stop.cost.amount}`}</div>
        </div>
      </div>
    </button>
  );
}
