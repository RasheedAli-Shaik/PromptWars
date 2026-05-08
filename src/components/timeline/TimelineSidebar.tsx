'use client';

import { Trip, Stop } from '@/lib/types';
import DayCard from './DayCard';
import { Wallet, Navigation } from 'lucide-react';
import { motion } from 'framer-motion';

interface TimelineSidebarProps {
  trip: Trip;
  activeDay: number;
  onDayChange: (day: number) => void;
  selectedStop: Stop | null;
  onStopClick: (stop: Stop) => void;
}

export default function TimelineSidebar({
  trip,
  activeDay,
  onDayChange,
  selectedStop,
  onStopClick,
}: TimelineSidebarProps) {
  const totalSpend = trip.days.reduce((sum, d) => sum + d.totalCost, 0);
  const budgetRemaining = trip.totalBudget - totalSpend;

  return (
    <div className="h-full flex flex-col bg-gray-50/50 backdrop-blur-md border-r border-white/50 relative overflow-hidden">
      
      {/* Subtle Noise Texture */}
      <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none z-0" />
      
      {/* Header */}
      <div className="px-6 py-5 border-b border-gray-200/50 bg-white/40 backdrop-blur-xl relative z-10 sticky top-0">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="flex items-center gap-2.5 mb-1.5">
            <div className="p-1.5 bg-gradient-to-tr from-accent-600 to-teal-400 rounded-lg shadow-sm">
              <Navigation size={18} className="text-white fill-white/20" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
              {trip.title}
            </h2>
          </div>
          <p className="text-sm text-gray-500 font-medium pl-10">{trip.destination}</p>
        </motion.div>

        {/* Premium Budget Tracker */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-5 p-4 bg-white/80 rounded-2xl border border-white shadow-[0_4px_20px_rgba(0,0,0,0.03)] backdrop-blur-md relative overflow-hidden"
        >
          {/* Subtle glow inside card */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent-50 rounded-full blur-2xl opacity-50 -mr-10 -mt-10 pointer-events-none" />
          
          <div className="flex items-center justify-between mb-2 relative z-10">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
              <Wallet size={12} /> Budget
            </span>
            <span className="text-sm font-bold text-gray-900">
              €{totalSpend} <span className="text-gray-400 font-medium">/ €{trip.totalBudget}</span>
            </span>
          </div>
          
          {/* Animated Progress Bar */}
          <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden relative z-10 shadow-inner">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min((totalSpend / trip.totalBudget) * 100, 100)}%` }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
              className="h-full rounded-full relative overflow-hidden"
              style={{ backgroundColor: budgetRemaining > 0 ? 'var(--accent-500)' : 'var(--danger-500)' }}
            >
              <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.3),transparent)] -translate-x-full animate-[shimmer_2s_infinite]" />
            </motion.div>
          </div>
          
          <div className="flex justify-between mt-2 relative z-10">
            <span className="text-xs text-gray-500 font-medium">Spent</span>
            <span className={`text-xs font-bold ${budgetRemaining > 0 ? 'text-teal-600' : 'text-danger-600'}`}>
              €{budgetRemaining} remaining
            </span>
          </div>
        </motion.div>
      </div>

      {/* Day Cards List */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 relative z-10 scrollbar-hide">
        {trip.days.map((day, i) => (
          <motion.div 
            key={day.dayNumber}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.2 + (i * 0.1) }}
          >
            <DayCard
              day={day}
              isActive={activeDay === day.dayNumber}
              onToggle={() => onDayChange(day.dayNumber)}
              selectedStop={selectedStop}
              onStopClick={onStopClick}
            />
          </motion.div>
        ))}
        {/* Bottom padding for assistant composer overlap */}
        <div className="h-32" />
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}} />
    </div>
  );
}
