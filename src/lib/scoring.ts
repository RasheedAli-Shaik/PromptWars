import { ScoreBreakdown } from './types';

const WEIGHTS = {
  preferenceMatch: 0.28,
  routeEfficiency: 0.20,
  scheduleFit: 0.15,
  budgetFit: 0.12,
  weatherFit: 0.10,
  dietaryFit: 0.08,
  accessibilityFit: 0.05,
  novelty: 0.02,
};

export function computeScore(factors: Omit<ScoreBreakdown, 'total'>): ScoreBreakdown {
  const total =
    factors.preferenceMatch * WEIGHTS.preferenceMatch +
    factors.routeEfficiency * WEIGHTS.routeEfficiency +
    factors.scheduleFit * WEIGHTS.scheduleFit +
    factors.budgetFit * WEIGHTS.budgetFit +
    factors.weatherFit * WEIGHTS.weatherFit +
    factors.dietaryFit * WEIGHTS.dietaryFit +
    factors.accessibilityFit * WEIGHTS.accessibilityFit +
    factors.novelty * WEIGHTS.novelty;

  return { ...factors, total: Math.round(total * 100) / 100 };
}

export function formatScoreLabel(score: number): string {
  if (score >= 0.85) return 'Excellent fit';
  if (score >= 0.70) return 'Good fit';
  if (score >= 0.55) return 'Fair fit';
  return 'Weak fit';
}

export function getScoreColor(score: number): string {
  if (score >= 0.85) return 'var(--success-500)';
  if (score >= 0.70) return 'var(--accent-500)';
  if (score >= 0.55) return 'var(--warning-500)';
  return 'var(--danger-500)';
}
