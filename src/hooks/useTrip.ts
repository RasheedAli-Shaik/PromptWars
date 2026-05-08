'use client';

import { useState, useEffect, useCallback } from 'react';
import { Trip, Stop, AssistantTurn } from '@/lib/types';
import { MOCK_TRIP } from '@/lib/mock-data';

export function useTrip(initialPrompt?: string | null) {
  const [trip, setTrip] = useState<Trip | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeDay, setActiveDay] = useState(1);
  const [selectedStop, setSelectedStop] = useState<Stop | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [assistantTurns, setAssistantTurns] = useState<AssistantTurn[]>([]);
  const [isAssistantThinking, setIsAssistantThinking] = useState(false);

  // Initial load
  useEffect(() => {
    async function loadTrip() {
      setIsLoading(true);
      try {
        if (initialPrompt) {
          const res = await fetch('/api/trip/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt: initialPrompt }),
          });
          const data = await res.json();
          setTrip(data);
        } else {
          setTrip(MOCK_TRIP);
        }
      } catch (e) {
        console.error(e);
        setTrip(MOCK_TRIP);
      } finally {
        setIsLoading(false);
      }
    }
    loadTrip();
  }, [initialPrompt]);

  const currentDay = trip?.days.find(d => d.dayNumber === activeDay) || trip?.days[0];

  const selectStop = useCallback((stop: Stop) => {
    setSelectedStop(stop);
    setDrawerOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
    setTimeout(() => setSelectedStop(null), 300);
  }, []);

  const sendMessage = useCallback(async (message: string) => {
    if (!trip) return;

    const userTurn: AssistantTurn = {
      id: `turn-${Date.now()}-user`,
      role: 'user',
      content: message,
      timestamp: new Date().toISOString(),
      status: 'applied',
    };
    setAssistantTurns(prev => [...prev, userTurn]);
    setIsAssistantThinking(true);

    try {
      const response = await fetch('/api/trip/patch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, activeDay, currentTrip: trip }),
      });
      
      const data = await response.json();
      
      if (data.error) throw new Error(data.error);

      const assistantTurn: AssistantTurn & { updatedTrip?: Trip } = {
        id: `turn-${Date.now()}-assistant`,
        role: 'assistant',
        content: data.conversationalResponse || `I've prepared the updates you requested.`,
        changes: data.diffSummary || [],
        timestamp: new Date().toISOString(),
        status: (data.diffSummary && data.diffSummary.length > 0) ? 'pending' : 'applied',
        updatedTrip: data.updatedTrip,
      };
      setAssistantTurns(prev => [...prev, assistantTurn]);
    } catch (error) {
      console.error("Failed to get agent response:", error);
      const errorTurn: AssistantTurn = {
        id: `turn-${Date.now()}-error`,
        role: 'assistant',
        content: `I'm sorry, I encountered a systemic issue while restructuring your trip. Let's try again.`,
        timestamp: new Date().toISOString(),
        status: 'applied',
      };
      setAssistantTurns(prev => [...prev, errorTurn]);
    }
    
    setIsAssistantThinking(false);
  }, [activeDay, trip]);

  const applyChanges = useCallback((turnId: string) => {
    setAssistantTurns(prev => {
      const turnToApply = prev.find(t => t.id === turnId) as AssistantTurn & { updatedTrip?: Trip };
      
      // Physically update the trip state with the agent's generated JSON
      if (turnToApply && turnToApply.updatedTrip) {
        setTrip({ ...turnToApply.updatedTrip, version: (trip?.version || 0) + 1, updatedAt: new Date().toISOString() });
      }

      return prev.map(t => (t.id === turnId ? { ...t, status: 'applied' as const } : t));
    });
  }, [trip]);

  const dismissChanges = useCallback((turnId: string) => {
    setAssistantTurns(prev =>
      prev.map(t => (t.id === turnId ? { ...t, status: 'dismissed' as const } : t))
    );
  }, []);

  return {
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
  };
}
