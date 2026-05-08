import { TimeSlotWeather, WEATHER_ICONS } from '@/lib/types';

interface WeatherBadgeProps {
  weather: TimeSlotWeather;
  compact?: boolean;
}

export default function WeatherBadge({ weather, compact = false }: WeatherBadgeProps) {
  const suitabilityColors = {
    excellent: 'text-success-700 bg-success-50',
    good: 'text-accent-700 bg-accent-50',
    fair: 'text-warning-700 bg-warning-50',
    poor: 'text-danger-700 bg-danger-50',
  };

  return (
    <span
      className={`
        inline-flex items-center gap-1 rounded-full font-medium
        ${suitabilityColors[weather.suitability]}
        ${compact ? 'px-1.5 py-0.5 text-xs' : 'px-2 py-1 text-xs'}
      `}
    >
      <span>{WEATHER_ICONS[weather.condition]}</span>
      <span>{weather.temp}°</span>
    </span>
  );
}
