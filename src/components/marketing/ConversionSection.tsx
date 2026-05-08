'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Card from '@/components/ui/Card';
import { Sparkles, ArrowRight, MapPin, Compass, Coffee, Landmark } from 'lucide-react';

const TEMPLATES = [
  { id: 'paris', name: 'Paris', days: 3, desc: 'Art & Culture', icon: Landmark, color: 'text-accent-500', bg: 'bg-accent-50' },
  { id: 'tokyo', name: 'Tokyo', days: 5, desc: 'Food & Tech', icon: Coffee, color: 'text-teal-500', bg: 'bg-teal-50' },
  { id: 'rome', name: 'Rome', days: 2, desc: 'Ancient History', icon: Compass, color: 'text-warning-500', bg: 'bg-warning-50' },
];

export default function ConversionSection() {
  const router = useRouter();
  const [prompt, setPrompt] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handlePromptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    router.push(`/trips/demo?prompt=${encodeURIComponent(prompt.trim())}`);
  };

  return (
    <section className="py-32 bg-gray-950 relative overflow-hidden text-white mesh-bg" style={{ backgroundColor: '#020617', backgroundImage: 'radial-gradient(at 0% 0%, hsla(253,16%,15%,0.5) 0, transparent 50%), radial-gradient(at 100% 100%, hsla(180,49%,15%,0.5) 0, transparent 50%)' }}>
      
      {/* Intense Glowing Orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-accent-600/30 to-teal-500/30 rounded-full blur-[100px] opacity-60 pointer-events-none mix-blend-screen" />
      <div className="absolute inset-0 bg-grid-pattern opacity-10 mix-blend-overlay" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="inline-flex items-center justify-center p-3 bg-white/5 rounded-2xl mb-8 border border-white/10 shadow-glow backdrop-blur-md">
            <Sparkles className="w-8 h-8 text-accent-400" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
            Stop planning. <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-teal-300">Start experiencing.</span>
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-light">
            Create an account to save trips, collaborate with friends, and get live, context-aware weather updates while you travel.
          </p>

          {/* Prompt Input (Premium) */}
          <form onSubmit={handlePromptSubmit} className="max-w-2xl mx-auto mb-16 relative group">
            {/* Glow effect behind input */}
            <div className={`absolute -inset-1 bg-gradient-to-r from-accent-500 to-teal-400 rounded-2xl blur opacity-20 transition-opacity duration-500 ${isFocused ? 'opacity-60' : 'group-hover:opacity-40'}`} />
            
            <div className="relative flex items-center shadow-2xl rounded-2xl overflow-hidden bg-gray-900/80 border border-white/10 backdrop-blur-xl transition-all p-2 pl-6">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="E.g., 5 days in Tokyo for a family of four..."
                className="flex-1 bg-transparent py-4 outline-none text-white placeholder:text-gray-500 text-lg font-light"
                required
              />
              <button 
                type="submit" 
                className="flex-shrink-0 bg-white text-gray-950 px-6 py-4 rounded-xl font-semibold flex items-center gap-2 hover:bg-gray-100 transition-colors"
              >
                Generate Trip
                <ArrowRight size={18} />
              </button>
            </div>
          </form>

          {/* Templates */}
          <div>
            <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-8">
              Or explore popular templates
            </p>
            <div className="grid sm:grid-cols-3 gap-5 max-w-3xl mx-auto">
              {TEMPLATES.map((t, i) => (
                <motion.div 
                  key={t.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <Card 
                    padding="lg"
                    className="text-left group bg-gray-900/50 border-white/10 hover:bg-gray-800/80 hover:border-white/20 transition-all cursor-pointer backdrop-blur-md relative overflow-hidden"
                    onClick={() => router.push('/trips/demo')}
                  >
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity group-hover:scale-110 duration-500">
                      <t.icon size={64} className={t.color} />
                    </div>
                    <div className="relative z-10">
                      <div className={`w-10 h-10 rounded-lg ${t.bg} ${t.color} flex items-center justify-center mb-4 shadow-sm`}>
                        <MapPin size={20} />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'var(--font-display)' }}>{t.name}</h3>
                      <div className="text-sm text-gray-400">
                        {t.days} days · {t.desc}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
