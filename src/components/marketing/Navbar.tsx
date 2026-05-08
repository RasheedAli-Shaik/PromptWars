'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-accent-600 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
            ✈️
          </div>
          <span className="text-lg font-bold text-gray-900 tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
            {process.env.NEXT_PUBLIC_APP_NAME || 'Travel OS'}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="#how-it-works" className="text-sm font-medium text-gray-600 hover:text-accent-600 transition-colors">
            How it works
          </Link>
          <Link href="#features" className="text-sm font-medium text-gray-600 hover:text-accent-600 transition-colors">
            Features
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/trips/demo" className="hidden sm:block text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
            Try Demo
          </Link>
          <Link href="/trips/new">
            <Button size="sm">Start Planning</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
