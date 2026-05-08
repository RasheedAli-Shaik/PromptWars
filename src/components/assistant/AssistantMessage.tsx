'use client';

import { AssistantTurn } from '@/lib/types';
import { motion } from 'framer-motion';
import { Check, X, User, Sparkles } from 'lucide-react';
import Button from '@/components/ui/Button';

interface AssistantMessageProps {
  turn: AssistantTurn;
  onApply?: (id: string) => void;
  onDismiss?: (id: string) => void;
}

export default function AssistantMessage({ turn, onApply, onDismiss }: AssistantMessageProps) {
  const isUser = turn.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.3, type: "spring", damping: 20 }}
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
    >
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm ${
        isUser 
          ? 'bg-gray-900 text-white' 
          : 'bg-gradient-to-tr from-teal-400 to-accent-500 text-white'
      }`}>
        {isUser ? <User size={14} /> : <Sparkles size={14} />}
      </div>

      {/* Content Bubble */}
      <div className={`max-w-[85%] ${isUser ? 'text-right' : ''}`}>
        <div className={`inline-block px-4 py-3 rounded-2xl text-sm shadow-sm ${
          isUser
            ? 'bg-gray-900 text-white rounded-tr-sm font-medium'
            : 'bg-white text-gray-800 rounded-tl-sm border border-gray-100'
        }`}>
          {turn.content}
        </div>

        {/* Interactive Change Diff Card */}
        {turn.changes && turn.changes.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-2 p-4 bg-white/80 backdrop-blur-md border border-gray-200/60 rounded-2xl text-left shadow-lg relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-accent-500" />
            <h5 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Proposed Plan Patch</h5>
            
            <div className="space-y-3">
              {turn.changes.map((change, i) => (
                <div key={i} className="bg-gray-50 p-2.5 rounded-xl border border-gray-100 text-xs">
                  <div className="font-bold text-gray-900 mb-1">{change.field}</div>
                  <div className="flex items-center gap-2 mb-1.5 font-mono text-[11px]">
                    <span className="text-danger-600 bg-danger-50 px-1.5 py-0.5 rounded line-through">{change.from}</span>
                    <span className="text-gray-400">→</span>
                    <span className="text-success-700 bg-success-50 px-1.5 py-0.5 rounded font-medium">{change.to}</span>
                  </div>
                  <p className="text-gray-500 text-[11px] leading-relaxed italic border-l-2 border-gray-200 pl-2">
                    {change.reason}
                  </p>
                </div>
              ))}
            </div>

            {turn.status === 'pending' && (
              <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
                <Button size="sm" icon={<Check size={14} />} onClick={() => onApply?.(turn.id)} className="flex-1 shadow-sm">
                  Apply Changes
                </Button>
                <Button size="sm" variant="ghost" icon={<X size={14} />} onClick={() => onDismiss?.(turn.id)} className="text-gray-500">
                  Dismiss
                </Button>
              </div>
            )}
            {turn.status === 'applied' && (
              <p className="text-[11px] text-success-600 font-bold mt-3 pt-3 border-t border-gray-100 flex items-center gap-1.5 uppercase tracking-wide">
                <Check size={12} strokeWidth={3} /> Changes seamlessly applied
              </p>
            )}
            {turn.status === 'dismissed' && (
              <p className="text-[11px] text-gray-400 font-bold mt-3 pt-3 border-t border-gray-100 flex items-center gap-1.5 uppercase tracking-wide">
                <X size={12} strokeWidth={3} /> Changes dismissed
              </p>
            )}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
