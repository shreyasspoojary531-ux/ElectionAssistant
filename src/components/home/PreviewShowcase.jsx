import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { previewCards, timelineStages } from '../../data/electionContent';

const MotionButton = motion.button;

export default function PreviewShowcase({ onSelectStep }) {
  return (
    <div className="space-y-10">
      <div className="max-w-[780px]">
        <p className="eyebrow">Interactive Preview</p>
        <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-[var(--text-strong)]">
          Preview the most important moments before you enter the full explorer.
        </h2>
        <p className="mt-4 text-lg leading-8 text-[var(--text-muted)]">
          Open a step directly from here, or scan the timeline to understand the election
          journey from registration to final results.
        </p>
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        {previewCards.map((card) => (
          <MotionButton
            key={card.id}
            type="button"
            onClick={() => onSelectStep(card.id)}
            whileHover={{ y: -8 }}
            transition={{ type: 'spring', stiffness: 220, damping: 20 }}
            className="surface-strong group rounded-[32px] px-6 py-6 text-left"
          >
            <p className="eyebrow">{card.label}</p>
            <h3 className="mt-4 text-2xl font-semibold leading-tight text-[var(--text-strong)]">
              {card.title}
            </h3>
            <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">{card.description}</p>

            <div className="mt-8 flex items-center justify-between gap-4">
              <span className="inline-flex rounded-full bg-[linear-gradient(135deg,rgba(255,107,0,0.12),rgba(19,136,8,0.12))] px-3 py-1.5 text-xs font-semibold text-[var(--text-strong)]">
                {card.stat}
              </span>

              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--accent-orange)]">
                Open step
                <ArrowRight size={15} className="transition group-hover:translate-x-1" />
              </span>
            </div>
          </MotionButton>
        ))}
      </div>

      <div className="surface-strong overflow-x-auto rounded-[30px] px-5 py-5">
        <div className="flex min-w-[860px] items-center gap-4">
          {timelineStages.map((stage, index) => (
            <div key={stage.label} className="flex min-w-[130px] flex-1 items-center gap-4">
              <div className="surface-soft w-full rounded-[24px] px-4 py-4">
                <p className="eyebrow">{String(index + 1).padStart(2, '0')}</p>
                <p className="mt-2 text-base font-semibold text-[var(--text-strong)]">
                  {stage.label}
                </p>
                <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
                  {stage.detail}
                </p>
              </div>

              {index < timelineStages.length - 1 && (
                <div className="hidden h-px flex-1 bg-[linear-gradient(90deg,rgba(255,107,0,0.28),rgba(19,136,8,0.22))] xl:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
