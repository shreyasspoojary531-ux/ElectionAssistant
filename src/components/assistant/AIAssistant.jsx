import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Send, Trash2, X } from 'lucide-react';
import { useElection } from '../../context/ElectionContext';
import AssistantMessage from './AssistantMessage';

const MotionDiv = motion.div;
const MotionSpan = motion.span;

export default function AIAssistant({
  className = '',
  onClose,
  subtitle = 'Short answers. Clear steps. Relevant sections.',
  title = 'Election Assistant',
}) {
  const { askAssistant, assistantMessages, assistantQuickActions, clearAssistantMessages } =
    useElection();
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [assistantMessages, isThinking]);

  function submitQuery(query) {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) return;

    setIsThinking(true);
    askAssistant(trimmedQuery);
    setInput('');
    window.setTimeout(() => setIsThinking(false), 240);
  }

  function handleSubmit(event) {
    event.preventDefault();
    submitQuery(input);
  }

  return (
    <div className={`surface-card flex h-full min-h-[28rem] flex-col overflow-hidden rounded-[30px] ${className}`}>
      {/* ── Header ── */}
      <div className="border-b border-[color:var(--border-soft)] px-5 py-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(255,107,0,0.12),rgba(19,136,8,0.18))] text-[color:var(--accent-green)]">
              <Bot size={18} />
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--text-strong)]">{title}</p>
              <p className="mt-0.5 text-xs leading-5 text-[var(--text-muted)]">{subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={clearAssistantMessages}
              className="rounded-full border border-[color:var(--border-soft)] p-2 text-[var(--text-soft)] transition hover:border-[color:rgba(255,107,0,0.22)] hover:text-[color:var(--accent-orange)]"
              aria-label="Clear messages"
            >
              <Trash2 size={14} />
            </button>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-[color:var(--border-soft)] p-2 text-[var(--text-soft)] transition hover:text-[var(--text-strong)]"
                aria-label="Close assistant"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* ── Inline chip suggestions (replaces large block buttons) ── */}
        <div className="mt-3 flex flex-wrap gap-2">
          {assistantQuickActions.map((action) => (
            <button
              key={action.label}
              type="button"
              onClick={() => submitQuery(action.query)}
              className="rounded-full border border-[color:var(--border-soft)] bg-[color:var(--surface-soft)] px-3 py-1 text-xs font-medium text-[var(--text-muted)] transition hover:border-[color:rgba(255,107,0,0.22)] hover:text-[var(--text-strong)]"
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Chat messages ── */}
      <div className="flex-1 space-y-3 overflow-y-auto px-5 py-5">
        {assistantMessages.map((message) => (
          <AssistantMessage key={message.id} message={message} />
        ))}

        <AnimatePresence>
          {isThinking && (
            <MotionDiv
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="flex"
            >
              <div className="surface-strong rounded-[22px] px-4 py-3">
                <div className="flex items-center gap-3 text-sm text-[var(--text-muted)]">
                  <Bot size={14} className="text-[color:var(--accent-green)]" />
                  <div className="flex gap-1">
                    {[0, 1, 2].map((dot) => (
                      <MotionSpan
                        key={dot}
                        className="h-2 w-2 rounded-full bg-[color:rgba(19,136,8,0.45)]"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.7, repeat: Infinity, delay: dot * 0.12 }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </MotionDiv>
          )}
        </AnimatePresence>

        <div ref={endRef} />
      </div>

      {/* ── Input area ── */}
      <div className="border-t border-[color:var(--border-soft)] bg-[color:var(--surface-strong)] px-4 py-4">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='Try: "I shifted house, can I vote?"'
            className="min-w-0 flex-1 rounded-full border border-[color:var(--border-soft)] bg-[color:var(--surface-soft)] px-4 py-2.5 text-sm text-[var(--text-strong)] outline-none placeholder:text-[var(--text-soft)] focus:border-[color:rgba(255,107,0,0.32)]"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="btn-primary inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Send size={14} />
          </button>
        </form>
      </div>
    </div>
  );
}
