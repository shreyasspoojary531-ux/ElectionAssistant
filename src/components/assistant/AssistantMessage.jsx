import { motion } from 'framer-motion';
import { ArrowRight, Bot, User } from 'lucide-react';
import { getStepById } from '../../data/electionContent';

const MotionDiv = motion.div;

export default function AssistantMessage({ message, onJumpToStep }) {
  if (message.type === 'user') {
    return (
      <MotionDiv
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-end"
      >
        <div className="max-w-[88%] rounded-[22px] rounded-br-md bg-[linear-gradient(135deg,var(--accent-orange),#ff8b3d)] px-4 py-3 text-sm text-white shadow-[0_18px_34px_rgba(255,107,0,0.22)]">
          <div className="mb-1 flex items-center justify-end gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80">
            You
            <User size={12} />
          </div>
          <p className="leading-6">{message.text}</p>
        </div>
      </MotionDiv>
    );
  }

  if (message.type === 'assistant') {
    const suggestedStep = message.suggestedStepId ? getStepById(message.suggestedStepId) : null;

    return (
      <MotionDiv
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex"
      >
        <div className="surface-strong w-full rounded-[24px] px-4 py-4">
          <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--text-soft)]">
            <Bot size={12} className="text-[color:var(--accent-green)]" />
            Assistant
          </div>

          <h4 className="text-sm font-semibold text-[var(--text-strong)]">{message.title}</h4>

          <div className="mt-3 space-y-2">
            {message.steps.map((step, index) => (
              <div
                key={`${message.id}-${index}`}
                className="flex items-start gap-3 text-sm leading-6 text-[var(--text-muted)]"
              >
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,rgba(255,107,0,0.12),rgba(19,136,8,0.14))] text-xs font-semibold text-[var(--text-strong)]">
                  {index + 1}
                </span>
                <p>{step}</p>
              </div>
            ))}
          </div>

          {message.note && (
            <div className="mt-4 rounded-2xl border border-[color:rgba(255,107,0,0.18)] bg-[color:rgba(255,107,0,0.08)] px-4 py-3 text-sm leading-6 text-[var(--text-muted)]">
              {message.note}
            </div>
          )}


        </div>
      </MotionDiv>
    );
  }

  return null;
}
