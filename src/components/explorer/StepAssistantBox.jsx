import { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, MessageSquareText, Send } from 'lucide-react';
import {
  findStepAssistantResponse,
  getStepAssistantSuggestions,
} from '../../data/electionContent';
import { sanitizeInput } from '../../utils/security';

const MotionDiv = motion.div;

export default function StepAssistantBox({ stepId }) {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState(null);
  
  const suggestions = useMemo(() => 
    getStepAssistantSuggestions(stepId), 
    [stepId]
  );

  const handleAsk = useCallback((query) => {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) {
      return;
    }

    // SECURITY: Sanitize user input
    const sanitizedQuery = sanitizeInput(trimmedQuery);
    setResponse(findStepAssistantResponse(stepId, sanitizedQuery));
    setInput('');
  }, [stepId]);

  const handleSubmit = useCallback((event) => {
    event.preventDefault();
    handleAsk(input);
  }, [handleAsk, input]);

  return (
    <div className="surface-soft rounded-[24px] p-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(255,107,0,0.12),rgba(19,136,8,0.14))] text-[color:var(--accent-green)]">
          <MessageSquareText size={18} />
        </div>
        <div>
          <p className="text-sm font-semibold text-[var(--text-strong)]">Have doubts?</p>
          <p className="mt-1 text-sm leading-6 text-[var(--text-muted)]">
            Ask a quick question about this step and get a focused answer.
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => handleAsk(suggestion)}
            className="rounded-full border border-[color:var(--border-soft)] bg-[color:var(--surface-strong)] px-3 py-2 text-xs font-semibold text-[var(--text-muted)] transition hover:-translate-y-0.5 hover:text-[var(--text-strong)]"
          >
            {suggestion}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3 md:flex-row">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask about this step..."
          className="surface-strong min-w-0 flex-1 rounded-2xl px-4 py-3 text-sm text-[var(--text-strong)] outline-none placeholder:text-[var(--text-soft)]"
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className="btn-primary inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Ask
          <Send size={14} />
        </button>
      </form>

      <AnimatePresence>
        {response && (
          <MotionDiv
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="surface-strong mt-4 rounded-[22px] px-4 py-4"
          >
            <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--text-soft)]">
              <Bot size={12} className="text-[color:var(--accent-green)]" />
              Step Assistant
            </div>
            <p className="text-sm font-semibold text-[var(--text-strong)]">{response.title}</p>
            <div className="mt-3 space-y-2">
              {response.steps.map((step, index) => (
                <div key={`${response.id}-${index}`} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[linear-gradient(135deg,rgba(255,107,0,0.12),rgba(19,136,8,0.14))] text-xs font-semibold text-[var(--text-strong)]">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-6 text-[var(--text-muted)]">{step}</p>
                </div>
              ))}
            </div>

            {response.note && (
              <div className="mt-4 rounded-2xl border border-[color:rgba(255,107,0,0.16)] bg-[color:rgba(255,107,0,0.08)] px-4 py-3 text-sm leading-6 text-[var(--text-muted)]">
                {response.note}
              </div>
            )}
          </MotionDiv>
        )}
      </AnimatePresence>
    </div>
  );
}
