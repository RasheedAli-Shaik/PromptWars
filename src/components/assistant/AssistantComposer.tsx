'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AssistantTurn } from '@/lib/types';
import AssistantMessage from './AssistantMessage';
import { Send, ChevronUp, ChevronDown, Sparkles, Wand2 } from 'lucide-react';

interface AssistantComposerProps {
  turns: AssistantTurn[];
  isThinking: boolean;
  onSend: (message: string) => void;
  onApply: (turnId: string) => void;
  onDismiss: (turnId: string) => void;
}

const PLACEHOLDER_PROMPTS = [
  'I am vegan, change the lunch plan...',
  'Make day 3 less tiring...',
  'Replace this museum with something nearby...',
  'It may rain — swap outdoor places...',
  'My parents will get tired, add a break...',
];

export default function AssistantComposer({ turns, isThinking, onSend, onApply, onDismiss }: AssistantComposerProps) {
  const [message, setMessage] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [isFocused, setIsFocused] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIdx(prev => (prev + 1) % PLACEHOLDER_PROMPTS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [turns, isThinking]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (turns.length > 0) setExpanded(true);
  }, [turns.length]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    onSend(message.trim());
    setMessage('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleSubmit(e);
    }
  };

  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-3xl px-6 z-40 flex flex-col items-center">
      
      {/* Chat History Popover */}
      <AnimatePresence>
        {expanded && turns.length > 0 && (
          <motion.div
            initial={{ height: 0, opacity: 0, y: 20 }}
            animate={{ height: 'auto', opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 0, y: 20 }}
            transition={{ duration: 0.3, type: "spring", damping: 25 }}
            className="w-full mb-4 overflow-hidden"
          >
            <div className="glass-strong rounded-3xl shadow-2xl max-h-[40vh] overflow-y-auto p-5 space-y-4 border border-white/60 scrollbar-hide relative">
              <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none" />
              {turns.map(turn => (
                <AssistantMessage key={turn.id} turn={turn} onApply={onApply} onDismiss={onDismiss} />
              ))}

              {isThinking && (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="flex items-center gap-3 text-sm text-gray-500"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-teal-400 to-accent-500 flex items-center justify-center shadow-sm">
                    <Sparkles size={14} className="text-white" />
                  </div>
                  <div className="glass px-4 py-2.5 rounded-2xl rounded-tl-sm flex items-center gap-1.5">
                    <div className="typing-dots text-gray-400"><span /><span /><span /></div>
                  </div>
                </motion.div>
              )}
              <div ref={chatEndRef} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input Bar */}
      <div className="w-full relative group">
        {/* Magical Glow */}
        <div className={`absolute -inset-2 bg-gradient-to-r from-accent-500 via-purple-500 to-teal-400 rounded-full blur-xl opacity-0 transition-opacity duration-500 ${isFocused || isThinking ? 'opacity-30' : 'group-hover:opacity-20'}`} />
        
        <form 
          onSubmit={handleSubmit} 
          className="relative flex items-center gap-3 glass-strong rounded-full border border-white shadow-[0_8px_32px_rgba(0,0,0,0.12)] p-2 pl-6 pr-2 transition-all"
        >
          {turns.length > 0 && (
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-900 transition-colors"
            >
              {expanded ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
            </button>
          )}

          <Wand2 size={20} className="text-accent-500 flex-shrink-0" />

          <input
            type="text"
            value={message}
            onChange={e => setMessage(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onKeyDown={handleKeyDown}
            placeholder={PLACEHOLDER_PROMPTS[placeholderIdx]}
            className="flex-1 bg-transparent py-3 outline-none text-gray-900 placeholder:text-gray-400 text-base font-medium"
          />

          <button
            type="submit"
            disabled={!message.trim() || isThinking}
            className="w-12 h-12 rounded-full bg-gray-900 text-white flex items-center justify-center hover:bg-accent-600 disabled:opacity-40 disabled:hover:bg-gray-900 transition-colors shadow-md"
          >
            <Send size={18} className="ml-1" />
          </button>
        </form>
      </div>
    </div>
  );
}
