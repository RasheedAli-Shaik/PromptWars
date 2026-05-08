'use client';

import { useLenis } from '@/hooks/useLenis';
import Navbar from '@/components/marketing/Navbar';

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  // Initialize smooth scroll for marketing pages
  useLenis();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">{children}</main>
      
      {/* Simple Footer */}
      <footer className="bg-gray-50 py-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">✈️</span>
            <span className="font-bold text-gray-900" style={{ fontFamily: 'var(--font-display)' }}>
              {process.env.NEXT_PUBLIC_APP_NAME || 'Travel Experience OS'}
            </span>
          </div>
          <div className="text-sm text-gray-500">
            Phase 1 MVP built for PromptWars.
          </div>
        </div>
      </footer>
    </div>
  );
}
