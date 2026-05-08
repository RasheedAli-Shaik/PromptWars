'use client';

import { motion } from 'framer-motion';
import { MessageSquare, Map, CloudRain, Bot } from 'lucide-react';

const SECTIONS = [
  {
    id: 'intent',
    title: 'Describe your trip naturally',
    description: "Start with what you want, not a complex form. \"I want a 3-day trip to Paris focusing on art, keeping lunch cheap.\"",
    icon: MessageSquare,
    color: 'text-accent-600',
    bgColor: 'bg-accent-50',
  },
  {
    id: 'route',
    title: 'See your route instantly',
    description: "Your itinerary isn't just a list—it's a calculated route. We cluster stops geographically to minimize transit and maximize your time.",
    icon: Map,
    color: 'text-teal-600',
    bgColor: 'bg-teal-50',
  },
  {
    id: 'fallback',
    title: 'Handle the unexpected',
    description: "Rain forecasted on day 2? The system automatically highlights weather risks and provides indoor alternatives that fit your route.",
    icon: CloudRain,
    color: 'text-warning-600',
    bgColor: 'bg-warning-50',
  },
  {
    id: 'edit',
    title: 'Refine with a message',
    description: "Need to change something? Just tell the assistant: \"Make day 3 less tiring\" or \"I am vegan, change lunch.\" It patches the plan deterministically.",
    icon: Bot,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
];

export default function ScrollNarrative() {
  return (
    <section id="how-it-works" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            How travelers actually think
          </h2>
          <p className="text-lg text-gray-600">
            We built a workflow that respects your time and constraints, from the first prompt to the final route.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SECTIONS.map((section, index) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col"
              >
                <div className={`w-12 h-12 rounded-xl ${section.bgColor} ${section.color} flex items-center justify-center mb-6`}>
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                  {section.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {section.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
