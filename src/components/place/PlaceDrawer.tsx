'use client';

import { Stop, CATEGORY_CONFIG } from '@/lib/types';
import Drawer from '@/components/ui/Drawer';
import Badge from '@/components/ui/Badge';
import WeatherBadge from '@/components/timeline/WeatherBadge';
import SwapCandidates from './SwapCandidates';
import { Clock, MapPin, Star, DollarSign, Footprints, Car, Train, Info, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface PlaceDrawerProps {
  stop: Stop | null;
  open: boolean;
  onClose: () => void;
}

const modeLabels = { walk: 'Walking', drive: 'Driving', transit: 'Transit', bike: 'Cycling' };
const modeIcons = { walk: Footprints, drive: Car, transit: Train, bike: Footprints };

export default function PlaceDrawer({ stop, open, onClose }: PlaceDrawerProps) {
  if (!stop) return null;

  const catConfig = CATEGORY_CONFIG[stop.category];

  return (
    <Drawer open={open} onClose={onClose} width="480px">
      {/* Magazine Style Header */}
      <div className="-mx-5 -mt-5 mb-6 relative h-[280px] overflow-hidden bg-gray-900 flex items-center justify-center">
        {/* Real Place Image from Google Places API */}
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src={`/api/place/photo?name=${encodeURIComponent(stop.name)}&lat=${stop.lat}&lng=${stop.lng}`}
          alt={stop.name}
          className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay"
        />
        
        {/* Dynamic gradient overlay to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent z-10" />
        
        {/* Floating Badges */}
        <div className="absolute top-4 left-4 z-20">
          <Badge className="bg-black/60 text-white backdrop-blur-md border-white/20 shadow-lg">
            {catConfig.icon} {catConfig.label}
          </Badge>
        </div>
        <div className="absolute top-4 right-4 z-20">
          <WeatherBadge weather={stop.weather} />
        </div>
      </div>

      <div className="space-y-8 px-2 relative z-20 -mt-16">
        
        {/* Title Card */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="glass-strong rounded-2xl p-5 shadow-xl border border-white/60"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-2 leading-tight" style={{ fontFamily: 'var(--font-display)' }}>
            {stop.name}
          </h2>
          <div className="flex items-start gap-2 text-sm text-gray-500 mb-3">
            <MapPin size={16} className="mt-0.5 flex-shrink-0 text-accent-500" />
            <span className="leading-snug">{stop.address}</span>
          </div>
          <div className="flex items-center gap-4 border-t border-gray-100 pt-3">
            <span className="flex items-center gap-1.5 text-sm font-semibold text-yellow-500 bg-yellow-50 px-2 py-1 rounded-lg">
              <Star size={16} fill="currentColor" /> {stop.rating}
            </span>
            <span className="flex items-center gap-1.5 text-sm text-gray-600 bg-gray-50 px-2 py-1 rounded-lg">
              <Clock size={16} className="text-gray-400" /> {stop.openingHours}
            </span>
          </div>
        </motion.div>

        {/* The Magic Why It Fits Box */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative overflow-hidden rounded-2xl p-5 border border-accent-200/60 bg-accent-50/50 shadow-sm"
        >
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-accent-500 to-teal-400" />
          <h4 className="text-sm font-bold text-accent-900 mb-2 flex items-center gap-2 uppercase tracking-widest" style={{ fontFamily: 'var(--font-display)' }}>
            <Sparkles size={16} className="text-accent-500" /> Why this works
          </h4>
          <p className="text-sm text-accent-800/80 leading-relaxed font-medium">
            {stop.whyItFits}
          </p>
        </motion.div>

        {/* Schedule & Logistics Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Timing</h4>
              <Clock size={14} className="text-gray-400" />
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-gray-900">{stop.arrivalTime}</p>
              <p className="text-xs text-gray-500">Duration: <span className="font-semibold text-gray-700">{stop.dwellMinutes}m</span></p>
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Spend</h4>
              <DollarSign size={14} className="text-gray-400" />
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-success-600">
                {stop.cost.amount === 0 ? 'Free' : `€${stop.cost.amount}`}
              </p>
              <p className="text-xs text-gray-500">{stop.cost.category}</p>
            </div>
          </div>
        </div>

        {/* Travel Leg (If exists) */}
        {stop.travelFromPrevious && (
          <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
              {(() => { const MIcon = modeIcons[stop.travelFromPrevious.mode]; return <MIcon size={20} />; })()}
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900 flex items-center gap-2">
                {stop.travelFromPrevious.durationMinutes} min {modeLabels[stop.travelFromPrevious.mode]}
              </p>
              <p className="text-xs text-gray-500">From previous stop ({stop.travelFromPrevious.distanceKm}km)</p>
            </div>
          </div>
        )}

        {/* Significance */}
        <div>
          <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3 px-2 flex items-center gap-2">
            <Info size={14} /> Cultural Context
          </h4>
          <p className="text-sm text-gray-700 leading-relaxed px-2">
            {stop.significance}
          </p>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

        {/* Swap Candidates */}
        <div className="pb-6">
          <SwapCandidates candidates={stop.swapCandidates} />
        </div>
      </div>
    </Drawer>
  );
}
