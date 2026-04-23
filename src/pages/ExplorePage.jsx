import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ScenarioPicker from '../components/decision/ScenarioPicker';
import { useElection } from '../context/ElectionContext';

const MotionDiv = motion.div;

// Step number → accent color index
const STEP_ACCENTS = [
  { badge: 'bg-[rgba(255,107,0,0.12)] text-[#c35800]', border: 'hover:border-[rgba(255,107,0,0.35)]' },
  { badge: 'bg-[rgba(19,136,8,0.12)] text-[#126c0b]', border: 'hover:border-[rgba(19,136,8,0.35)]' },
  { badge: 'bg-[rgba(255,107,0,0.12)] text-[#c35800]', border: 'hover:border-[rgba(255,107,0,0.35)]' },
  { badge: 'bg-[rgba(19,136,8,0.12)] text-[#126c0b]', border: 'hover:border-[rgba(19,136,8,0.35)]' },
];

export default function ExplorePage() {
  const { mainSteps, scenario, stepProgress, stepCompletedCount, stepTotalCount } = useElection();
  const navigate = useNavigate();

  const completedIds = Object.entries(stepProgress ?? {})
    .filter(([, v]) => v?.completed)
    .map(([k]) => k);

  return (
    <div className="page-wrap pb-16">
      <MotionDiv
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="space-y-12"
      >
        {/* ── Header ── */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[760px]">
            <p className="eyebrow">Explore Process</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-[var(--text-strong)] lg:text-5xl">
              Your election journey, step by step.
            </h1>
            <p className="mt-4 text-lg leading-8 text-[var(--text-muted)]">
              Select any stage below to open a focused guide with a checklist,
              key actions, and a built-in assistant.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ScenarioPicker compact />
            <div className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,rgba(255,107,0,0.1),rgba(19,136,8,0.1))] px-4 py-2 text-sm font-semibold text-[var(--text-strong)]">
              <Sparkles size={14} className="text-[var(--accent-orange)]" />
              {scenario.label}
            </div>
          </div>
        </div>

        {/* ── Progress summary bar ── */}
        {stepCompletedCount > 0 && (
          <MotionDiv
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4 rounded-[20px] border border-[rgba(19,136,8,0.2)] bg-[rgba(19,136,8,0.06)] px-5 py-4"
          >
            <div className="flex-1 space-y-2">
              <div className="flex items-center justify-between text-sm font-semibold">
                <span className="text-[var(--text-strong)]">
                  {stepCompletedCount} of {stepTotalCount} steps completed
                </span>
                <span className="text-[var(--text-soft)]">
                  {Math.round((stepCompletedCount / stepTotalCount) * 100)}%
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-soft-2)]">
                <div
                  className="h-full rounded-full bg-[linear-gradient(90deg,var(--accent-orange),var(--accent-green))] transition-all duration-500"
                  style={{ width: `${Math.round((stepCompletedCount / stepTotalCount) * 100)}%` }}
                />
              </div>
            </div>
          </MotionDiv>
        )}

        {/* ── Step overview cards ── */}
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {mainSteps.map((step, index) => {
            const accent = STEP_ACCENTS[index] ?? STEP_ACCENTS[0];
            const isDone = completedIds.includes(step.id);

            return (
              <MotionDiv
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.07 }}
              >
                <button
                  type="button"
                  onClick={() => navigate(`/explore/${step.id}`)}
                  className={`group flex h-full w-full flex-col rounded-[28px] border border-[var(--border-soft)] bg-[var(--surface-base)] p-7 text-left shadow-[var(--shadow-soft)] transition duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-strong)] ${accent.border}`}
                >
                  {/* Step badge row: badge + done indicator */}
                  <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-bold tracking-wide ${accent.badge}`}>
                      {step.eyebrow}
                    </span>
                    {isDone && (
                      <span className="inline-flex items-center rounded-full bg-[rgba(19,136,8,0.12)] px-2.5 py-1 text-[10px] font-bold text-[var(--accent-green)]">
                        ✓ Done
                      </span>
                    )}
                  </div>

                  {/* Title — clear separation below badge */}
                  <h2 className="mt-5 text-xl font-semibold leading-snug text-[var(--text-strong)]">
                    {step.label}
                  </h2>

                  {/* Summary — readable line-height, flex-1 pushes CTA to bottom */}
                  <p className="mt-3 flex-1 text-sm leading-7 text-[var(--text-muted)]">
                    {step.summary.length > 120
                      ? step.summary.slice(0, 120).trimEnd() + '…'
                      : step.summary}
                  </p>

                  {/* CTA — clear separation above */}
                  <div className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-orange)] transition group-hover:gap-3">
                    Open step
                    <ArrowRight size={15} />
                  </div>
                </button>
              </MotionDiv>
            );
          })}
        </div>

        {/* ── Tip strip ── */}
        <div className="surface-soft rounded-[24px] px-6 py-5">
          <p className="text-sm leading-7 text-[var(--text-muted)]">
            <span className="font-semibold text-[var(--text-strong)]">Tip: </span>
            Each step page has a progress bar, a checklist, do&apos;s &amp; don&apos;ts, and a
            context-aware assistant. Use the scenario picker above to personalise the content for
            your situation.
          </p>
        </div>
      </MotionDiv>
    </div>
  );
}
