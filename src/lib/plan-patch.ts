import { PlanPatch, ChangeSummary } from './types';

export function createPatch(
  scope: PlanPatch['scope'],
  action: PlanPatch['action'],
  target: PlanPatch['target'],
  payload: Record<string, unknown>,
  rationale: string
): PlanPatch {
  return { scope, action, target, payload, rationale };
}

export function describePatch(patch: PlanPatch): string {
  const scopeLabel = patch.scope.charAt(0).toUpperCase() + patch.scope.slice(1);
  const actionLabel = patch.action.charAt(0).toUpperCase() + patch.action.slice(1);
  return `${actionLabel} ${scopeLabel}${patch.target.dayNumber ? ` (Day ${patch.target.dayNumber})` : ''}${patch.target.stopId ? ` — Stop ${patch.target.stopId}` : ''}: ${patch.rationale}`;
}

export function generateMockChanges(userMessage: string): ChangeSummary[] {
  const lower = userMessage.toLowerCase();
  if (lower.includes('vegan') || lower.includes('vegetarian')) {
    return [
      { field: 'Lunch restaurant', from: 'Le Bouillon Chartier', to: 'Le Potager du Marais', reason: 'Fully vegan menu with organic French cuisine' },
      { field: 'Menu options', from: 'Traditional French (meat-based)', to: 'Plant-based French cuisine', reason: 'Matches vegan dietary restriction' },
      { field: 'Cost estimate', from: '€22', to: '€24', reason: 'Slightly higher for specialty vegan dishes' },
    ];
  }
  if (lower.includes('rain') || lower.includes('weather') || lower.includes('indoor')) {
    return [
      { field: 'Afternoon activity', from: 'Seine River Walk', to: 'Galeries Lafayette rooftop (covered)', reason: 'Weather-protected alternative with views' },
      { field: 'Route', from: 'Outdoor walking route', to: 'Indoor-connected path via metro', reason: 'Minimizes rain exposure' },
    ];
  }
  if (lower.includes('tired') || lower.includes('rest') || lower.includes('break')) {
    return [
      { field: 'Afternoon stop', from: 'Centre Pompidou (2.25h)', to: 'Jardin du Luxembourg (1h rest)', reason: 'Added rest period to reduce fatigue' },
      { field: 'Day pace', from: '5 stops, 7.5h active', to: '4 stops, 6h active', reason: 'Reduced intensity per request' },
    ];
  }
  if (lower.includes('cheaper') || lower.includes('budget') || lower.includes('save')) {
    return [
      { field: 'Restaurant', from: 'Pink Mamma (€25)', to: 'Bouillon Pigalle (€15)', reason: 'Historic bouillon with much lower prices' },
      { field: 'Daily spend', from: '€78', to: '€68', reason: 'Saved €10 without reducing experience quality' },
    ];
  }
  return [
    { field: 'Plan updated', from: 'Previous version', to: 'New version', reason: 'Applied your requested changes' },
  ];
}
