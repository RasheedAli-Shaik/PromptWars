'use client';

import { useTrip } from '@/hooks/useTrip';
import TimelineSidebar from '@/components/timeline/TimelineSidebar';
import TripMap from '@/components/map/TripMap';
import PlaceDrawer from '@/components/place/PlaceDrawer';
import AssistantComposer from '@/components/assistant/AssistantComposer';
import { ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function TripWorkspaceInner() {
  const searchParams = useSearchParams();
  const prompt = searchParams.get('prompt');
  
  const {
    trip,
    isLoading,
    activeDay,
    setActiveDay,
    currentDay,
    selectedStop,
    selectStop,
    drawerOpen,
    closeDrawer,
    assistantTurns,
    isAssistantThinking,
    sendMessage,
    applyChanges,
    dismissChanges,
  } = useTrip(prompt);

  if (isLoading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-gray-50">
        <Loader2 size={40} className="text-accent-500 animate-spin mb-4" />
        <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: 'var(--font-display)' }}>Building your experience...</h2>
        <p className="text-sm text-gray-500 mt-2">Our AI is mapping coordinates and optimizing routes.</p>
      </div>
    );
  }

  if (!trip || !currentDay) return <div>Error loading trip</div>;

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <header className="h-12 bg-white border-b border-gray-100 flex items-center px-4 gap-3 z-20 flex-shrink-0">
        <Link href="/" className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors text-gray-500 hover:text-gray-700">
          <ArrowLeft size={18} />
        </Link>
        <div className="h-5 w-px bg-gray-200" />
        <h1 className="text-sm font-semibold text-gray-900" style={{ fontFamily: 'var(--font-display)' }}>
          {trip.title}
        </h1>
        <span className="text-xs text-gray-400">v{trip.version}</span>
        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs text-gray-400">
            {trip.destination} · {trip.days.length} days · €{trip.totalBudget}
          </span>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <div className="w-[380px] flex-shrink-0 overflow-hidden hidden md:block z-10">
          <TimelineSidebar
            trip={trip}
            activeDay={activeDay}
            onDayChange={setActiveDay}
            selectedStop={selectedStop}
            onStopClick={selectStop}
          />
        </div>

        <div className="flex-1 relative overflow-hidden z-0">
          <TripMap
            day={currentDay}
            selectedStop={selectedStop}
            onStopClick={selectStop}
          />

          <AssistantComposer
            turns={assistantTurns}
            isThinking={isAssistantThinking}
            onSend={sendMessage}
            onApply={applyChanges}
            onDismiss={dismissChanges}
          />
        </div>
      </div>

      <PlaceDrawer
        stop={selectedStop}
        open={drawerOpen}
        onClose={closeDrawer}
      />
    </div>
  );
}

export default function TripWorkspacePage() {
  return (
    <Suspense fallback={<div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin text-accent-500" /></div>}>
      <TripWorkspaceInner />
    </Suspense>
  );
}
