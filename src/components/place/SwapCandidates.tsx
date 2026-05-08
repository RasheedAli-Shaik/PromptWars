import { SwapCandidate, CATEGORY_CONFIG } from '@/lib/types';
import Badge from '@/components/ui/Badge';

interface SwapCandidatesProps {
  candidates: SwapCandidate[];
}

export default function SwapCandidates({ candidates }: SwapCandidatesProps) {
  if (candidates.length === 0) return null;

  return (
    <div>
      <h4 className="text-sm font-semibold text-gray-900 mb-2">Swap Alternatives</h4>
      <div className="space-y-2">
        {candidates.map(candidate => {
          const config = CATEGORY_CONFIG[candidate.category];
          return (
            <div
              key={candidate.id}
              className="p-3 rounded-xl border border-gray-100 hover:border-gray-200 hover:bg-gray-50 transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-gray-900">{candidate.name}</span>
                    <Badge color={config.color}>{config.icon} {config.label}</Badge>
                  </div>
                  <p className="text-xs text-gray-500">{candidate.whyGoodSwap}</p>
                </div>
                <div className="text-right flex-shrink-0 ml-3">
                  <div className="text-xs text-gray-500">★ {candidate.rating}</div>
                  <div className="text-xs text-gray-400">{candidate.distanceFromRoute} km</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
