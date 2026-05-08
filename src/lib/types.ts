/* ═══════════════════════════════════════════════════════════════
   TRAVEL EXPERIENCE OS — TYPE DEFINITIONS
   ═══════════════════════════════════════════════════════════════ */

export interface Trip {
  id: string;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  totalBudget: number;
  currency: string;
  days: TripDay[];
  preferences: TravelerPreferences;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface TripDay {
  dayNumber: number;
  date: string;
  stops: Stop[];
  weather: DayWeather;
  totalCost: number;
  totalTravelMinutes: number;
  routeRationale: string;
}

export interface Stop {
  id: string;
  name: string;
  category: StopCategory;
  lat: number;
  lng: number;
  arrivalTime: string;
  departureTime: string;
  dwellMinutes: number;
  travelFromPrevious: TravelLeg | null;
  cost: CostEstimate;
  weather: TimeSlotWeather;
  rating: number;
  address: string;
  openingHours: string;
  hoursConfidence: 'confirmed' | 'estimated' | 'unknown';
  significance: string;
  whyItFits: string;
  image: string;
  swapCandidates: SwapCandidate[];
}

export type StopCategory =
  | 'landmark'
  | 'museum'
  | 'restaurant'
  | 'cafe'
  | 'park'
  | 'market'
  | 'shopping'
  | 'entertainment'
  | 'temple'
  | 'viewpoint'
  | 'neighborhood'
  | 'transport';

export interface TravelLeg {
  mode: 'walk' | 'drive' | 'transit' | 'bike';
  durationMinutes: number;
  distanceKm: number;
}

export interface CostEstimate {
  amount: number;
  currency: string;
  category: 'free' | 'budget' | 'moderate' | 'premium';
  breakdown?: string;
}

export interface DayWeather {
  tempHigh: number;
  tempLow: number;
  condition: WeatherCondition;
  icon: string;
  humidity: number;
  windSpeed: number;
  sunrise: string;
  sunset: string;
  suitability: 'excellent' | 'good' | 'fair' | 'poor';
}

export interface TimeSlotWeather {
  temp: number;
  condition: WeatherCondition;
  icon: string;
  suitability: 'excellent' | 'good' | 'fair' | 'poor';
}

export type WeatherCondition =
  | 'sunny'
  | 'partly-cloudy'
  | 'cloudy'
  | 'overcast'
  | 'light-rain'
  | 'rain'
  | 'thunderstorm'
  | 'snow'
  | 'fog'
  | 'windy';

export interface SwapCandidate {
  id: string;
  name: string;
  category: StopCategory;
  distanceFromRoute: number;
  whyGoodSwap: string;
  rating: number;
}

export interface TravelerPreferences {
  interests: string[];
  dietaryRestrictions: string[];
  mobilityConstraints: string[];
  pacePreference: 'relaxed' | 'moderate' | 'active';
  budgetStyle: 'budget' | 'moderate' | 'premium';
}

export interface PlanPatch {
  scope: 'trip' | 'day' | 'meal' | 'stop' | 'route';
  action: 'replace' | 'remove' | 'add' | 'reorder' | 'modify';
  target: {
    dayNumber?: number;
    stopId?: string;
    mealType?: 'breakfast' | 'lunch' | 'dinner';
  };
  payload: Record<string, unknown>;
  rationale: string;
}

export interface AssistantTurn {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  patch?: PlanPatch;
  changes?: ChangeSummary[];
  timestamp: string;
  status: 'pending' | 'applied' | 'dismissed';
}

export interface ChangeSummary {
  field: string;
  from: string;
  to: string;
  reason: string;
}

export interface ScoreBreakdown {
  preferenceMatch: number;
  routeEfficiency: number;
  scheduleFit: number;
  budgetFit: number;
  weatherFit: number;
  dietaryFit: number;
  accessibilityFit: number;
  novelty: number;
  total: number;
}

/* ── Category Metadata ── */
export const CATEGORY_CONFIG: Record<StopCategory, { label: string; color: string; icon: string }> = {
  landmark: { label: 'Landmark', color: '#2970ff', icon: '🏛️' },
  museum: { label: 'Museum', color: '#7c3aed', icon: '🎨' },
  restaurant: { label: 'Restaurant', color: '#f97316', icon: '🍽️' },
  cafe: { label: 'Café', color: '#a16207', icon: '☕' },
  park: { label: 'Park', color: '#16a34a', icon: '🌳' },
  market: { label: 'Market', color: '#0891b2', icon: '🛍️' },
  shopping: { label: 'Shopping', color: '#e11d48', icon: '🛒' },
  entertainment: { label: 'Entertainment', color: '#9333ea', icon: '🎭' },
  temple: { label: 'Temple', color: '#b45309', icon: '⛩️' },
  viewpoint: { label: 'Viewpoint', color: '#0d9488', icon: '👁️' },
  neighborhood: { label: 'Neighborhood', color: '#6366f1', icon: '🏘️' },
  transport: { label: 'Transport', color: '#475467', icon: '🚇' },
};

/* ── Weather Icon Map ── */
export const WEATHER_ICONS: Record<WeatherCondition, string> = {
  'sunny': '☀️',
  'partly-cloudy': '⛅',
  'cloudy': '☁️',
  'overcast': '🌥️',
  'light-rain': '🌦️',
  'rain': '🌧️',
  'thunderstorm': '⛈️',
  'snow': '🌨️',
  'fog': '🌫️',
  'windy': '💨',
};
