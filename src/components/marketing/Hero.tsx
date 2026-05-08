'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import HeroProductPreview from './HeroProductPreview';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 pb-20 overflow-hidden mesh-bg">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 mix-blend-multiply" />
      <div className="absolute inset-0 bg-noise z-0" />
      <div className="orb-1 top-0 left-[-10%]" />
      <div className="orb-2 bottom-[-10%] right-[-5%]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/90 z-0" />
      
      <div className="max-w-[1400px] mx-auto px-6 w-full relative z-10">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-center">
          
          {/* Left Text Content */}
          <div className="max-w-2xl pt-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 border border-gray-200/60 shadow-sm backdrop-blur-md mb-8"
            >
              <span className="flex h-2 w-2 rounded-full bg-accent-500 animate-pulse" />
              <span className="text-sm font-medium text-gray-700">Travel Experience OS v1.0</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="text-5xl sm:text-6xl lg:text-[76px] font-bold tracking-tight text-gray-950 mb-6 leading-[1.05]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Plan trips that <br className="hidden sm:block" />
              <span className="gradient-text">actually work.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="text-xl sm:text-2xl text-gray-600 mb-10 leading-relaxed font-light"
            >
              Route-aware, weather-smart, and budget-precise travel planning powered by AI. Don&apos;t settle for a chat summary—get a spatial operating system for your trip.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <Link href="/trips/demo" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-base shadow-lg shadow-accent-500/20 group">
                  <span className="flex items-center gap-2">
                    <Sparkles size={18} />
                    Start Planning
                  </span>
                </Button>
              </Link>
              <Link href="#how-it-works" className="w-full sm:w-auto">
                <Button size="lg" variant="ghost" className="w-full sm:w-auto h-14 px-8 text-base group">
                  How it works
                  <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          </div>
          
          {/* Right Product Preview */}
          <motion.div
            initial={{ opacity: 0, x: 40, filter: 'blur(20px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, delay: 0.4, type: 'spring', damping: 25 }}
            className="hidden lg:block relative"
          >
            {/* Glow behind the preview */}
            <div className="absolute inset-0 bg-accent-400/20 blur-[100px] rounded-full scale-110" />
            <HeroProductPreview />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
