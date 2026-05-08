'use client';

import { motion } from 'framer-motion';
import Card from '@/components/ui/Card';
import { Footprints, ShieldAlert, Receipt, Salad } from 'lucide-react';

export default function ProofCards() {
  return (
    <section id="features" className="py-24 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Why our plans work in the real world
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl">
            A generic LLM gives you a list of tourist traps. We provide a deterministic plan that respects physics, budgets, and dietary needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <Card padding="lg" hover className="h-full">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-accent-50 text-accent-600 rounded-lg"><Footprints size={20} /></div>
                <h3 className="text-lg font-bold text-gray-900">Route efficiency</h3>
              </div>
              <p className="text-gray-600 mb-6">
                We calculate travel times between every stop. If you schedule the Eiffel Tower and Montmartre back-to-back, we&apos;ll tell you it&apos;s a 45-minute metro ride and suggest grouping by neighborhood instead.
              </p>
              <div className="bg-gray-50 rounded-lg p-3 text-sm border border-gray-100">
                <span className="text-accent-600 font-medium">↳ Result:</span> 30% less time spent in transit.
              </div>
            </Card>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <Card padding="lg" hover className="h-full">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-warning-50 text-warning-600 rounded-lg"><ShieldAlert size={20} /></div>
                <h3 className="text-lg font-bold text-gray-900">Weather-aware fallback</h3>
              </div>
              <p className="text-gray-600 mb-6">
                Our system checks the forecast for your specific dates. If rain is predicted during your outdoor walking tour, it proactively surfaces high-quality indoor museum alternatives.
              </p>
              <div className="bg-gray-50 rounded-lg p-3 text-sm border border-gray-100">
                <span className="text-warning-600 font-medium">↳ Result:</span> No more ruined afternoons.
              </div>
            </Card>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <Card padding="lg" hover className="h-full">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-success-50 text-success-600 rounded-lg"><Receipt size={20} /></div>
                <h3 className="text-lg font-bold text-gray-900">Budget precision</h3>
              </div>
              <p className="text-gray-600 mb-6">
                Stop guessing costs. Every recommended place includes an estimated spend category. Watch your total trip cost calculate dynamically as you swap restaurants and activities.
              </p>
              <div className="bg-gray-50 rounded-lg p-3 text-sm border border-gray-100">
                <span className="text-success-600 font-medium">↳ Result:</span> Trips that actually fit your wallet.
              </div>
            </Card>
          </motion.div>

          {/* Card 4 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <Card padding="lg" hover className="h-full">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-teal-50 text-teal-600 rounded-lg"><Salad size={20} /></div>
                <h3 className="text-lg font-bold text-gray-900">Dietary-safe meals</h3>
              </div>
              <p className="text-gray-600 mb-6">
                &quot;I&apos;m celiac&quot; or &quot;We need vegan options.&quot; Tell the assistant once, and every restaurant recommendation across your entire trip will be filtered for safety and quality.
              </p>
              <div className="bg-gray-50 rounded-lg p-3 text-sm border border-gray-100">
                <span className="text-teal-600 font-medium">↳ Result:</span> Stress-free dining everywhere.
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
