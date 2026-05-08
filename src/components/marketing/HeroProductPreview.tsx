'use client';

import { motion } from 'framer-motion';

export default function HeroProductPreview() {
  return (
    <div className="relative w-full max-w-[680px] aspect-[4/3] rounded-[24px] bg-[#f8fafc] shadow-2xl border border-gray-200/60 overflow-hidden ml-auto transform-gpu" style={{ boxShadow: '0 24px 80px -12px rgba(2, 6, 23, 0.15), 0 0 0 1px rgba(255,255,255,0.5) inset' }}>
      
      {/* Mac-style Browser Bar */}
      <div className="h-12 bg-white/80 backdrop-blur-md border-b border-gray-200/80 flex items-center px-5 gap-3">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e]" />
          <div className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123]" />
          <div className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29]" />
        </div>
        <div className="mx-auto h-7 w-64 bg-gray-100/80 border border-gray-200 rounded-md text-[11px] font-medium text-gray-500 flex items-center justify-center shadow-inner">
          <span className="opacity-50 mr-1">🔒</span> travel-os.com/trips/paris
        </div>
        <div className="w-[52px]" /> {/* Spacer for balance */}
      </div>

      <div className="flex h-[calc(100%-48px)] bg-gray-50">
        
        {/* Sidebar mockup */}
        <div className="w-[32%] border-r border-gray-200/80 bg-white p-4 flex flex-col gap-3 relative z-10 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
          <div className="h-5 w-32 bg-gray-800 rounded-md mb-1" />
          <div className="h-3 w-20 bg-gray-300 rounded mb-4" />
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.5, type: "spring" }}
            className="p-3 border border-accent-200 bg-accent-50/50 rounded-xl shadow-sm relative overflow-hidden"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent-500" />
            <div className="flex items-center gap-3 mb-3">
              <div className="w-6 h-6 rounded-full bg-accent-600 flex items-center justify-center text-[10px] font-bold text-white shadow-sm">1</div>
              <div className="flex-1">
                <div className="h-3 w-full bg-gray-800 rounded mb-1.5" />
                <div className="h-2 w-2/3 bg-gray-400 rounded" />
              </div>
            </div>
            <div className="flex gap-2 pl-9">
              <div className="h-5 w-16 bg-white rounded-full border border-gray-200 shadow-xs" />
              <div className="h-5 w-12 bg-white rounded-full border border-gray-200 shadow-xs" />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.5, type: "spring" }}
            className="p-3 border border-gray-100 bg-white rounded-xl shadow-xs"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-[10px] font-bold text-gray-500">2</div>
              <div className="flex-1">
                <div className="h-3 w-11/12 bg-gray-800 rounded mb-1.5" />
                <div className="h-2 w-1/2 bg-gray-400 rounded" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Map mockup */}
        <div className="flex-1 relative bg-[#eef2f6] overflow-hidden">
          {/* Abstract Topo Map Background */}
          <div className="absolute inset-0 opacity-[0.05]" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='a'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.015' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23a)'/%3E%3C/svg%3E")`
          }} />
          
          <div className="absolute inset-0 bg-grid-pattern opacity-50" />

          {/* Animated SVG Route */}
          <svg className="absolute inset-0 w-full h-full drop-shadow-md" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="routeGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--accent-500)" />
                <stop offset="100%" stopColor="var(--teal-400)" />
              </linearGradient>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            <motion.path
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ delay: 1.2, duration: 2.5, ease: "easeInOut" }}
              d="M 25 75 Q 40 40 60 55 T 85 25"
              fill="none"
              stroke="url(#routeGlow)"
              strokeWidth="1.5"
              filter="url(#glow)"
            />
          </svg>

          {/* Markers */}
          {[
            { delay: 1.4, left: '25%', top: '75%', color: 'var(--accent-600)', active: true },
            { delay: 2.2, left: '60%', top: '55%', color: 'var(--teal-500)', active: false },
            { delay: 3.2, left: '85%', top: '25%', color: 'var(--warning-500)', active: false },
          ].map((marker, i) => (
            <motion.div 
              key={i}
              initial={{ scale: 0, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ delay: marker.delay, type: "spring", stiffness: 300, damping: 20 }}
              className="absolute w-6 h-6 -ml-3 -mt-3 rounded-full border-[3px] border-white shadow-lg flex items-center justify-center z-10"
              style={{ left: marker.left, top: marker.top, backgroundColor: marker.color }}
            >
              {marker.active && (
                <span className="absolute w-full h-full rounded-full animate-ping opacity-50" style={{ backgroundColor: marker.color }} />
              )}
            </motion.div>
          ))}

          {/* Chat Composer Overlay */}
          <motion.div 
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 3.8, type: "spring", damping: 25 }}
            className="absolute bottom-5 left-5 right-5 glass-strong rounded-[16px] border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.08)] flex items-center px-4 py-3"
          >
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-accent-600 to-teal-400 flex items-center justify-center mr-3 shadow-inner">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </div>
            <motion.div 
              className="h-2.5 bg-gray-200/80 rounded-full overflow-hidden relative w-[60%]"
            >
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 4.5, duration: 1.5, ease: "easeOut" }}
                className="absolute inset-y-0 left-0 bg-gray-400 rounded-full"
              />
            </motion.div>
            <div className="ml-auto w-7 h-7 rounded-full bg-accent-50 flex items-center justify-center">
              <div className="w-3 h-3 bg-accent-600 rounded-[3px]" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
