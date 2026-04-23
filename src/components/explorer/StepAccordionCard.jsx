import {
  CheckCircle2,
  ChevronDown,
  CircleAlert,
  Compass,
  Sparkles,
} from 'lucide-react';
import StepAssistantBox from './StepAssistantBox';
import { useElection } from '../../context/ElectionContext';

export default function StepAccordionCard({
  isExpanded,
  isGuideCurrent,
  onToggle,
  step,
}) {
  const { markStepOpened } = useElection();

  function handleToggle() {
    // Only mark as opened when OPENING (not when collapsing)
    if (!isExpanded) {
      markStepOpened(step.id);
    }
    onToggle();
  }
  return (
    <div
      className={`rounded-[30px] border transition-all duration-300 ${isExpanded
          ? 'border-[color:rgba(255,107,0,0.22)] bg-[linear-gradient(180deg,rgba(255,107,0,0.07),var(--surface-strong))] shadow-[0_22px_52px_rgba(255,107,0,0.08)]'
          : 'border-[color:var(--border-soft)] bg-[color:var(--surface-base)]'
        }`}
    >
      {/* ── Clickable header ── */}
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={isExpanded}
        className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <p className="eyebrow">{step.eyebrow}</p>
            {isGuideCurrent && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[color:rgba(255,107,0,0.1)] px-2.5 py-1 text-[11px] font-semibold text-[color:var(--accent-orange)]">
                <Sparkles size={12} />
                Guide focus
              </span>
            )}
          </div>
          <h3 className="mt-3 text-2xl font-semibold text-[var(--text-strong)]">
            {step.label}
          </h3>
          <p className="mt-3 max-w-[820px] text-sm leading-7 text-[var(--text-muted)]">
            {step.summary}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <span className="hidden items-center gap-2 rounded-full bg-[color:rgba(19,136,8,0.08)] px-3 py-1.5 text-xs font-semibold text-[color:var(--accent-green)] md:inline-flex">
            <Compass size={12} />
            {isExpanded ? 'Collapse' : 'Open details'}
          </span>
          {/* Arrow icon – rotates 180° when expanded */}
          <span
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--border-soft)] text-[var(--text-muted)] transition-transform duration-300 ${isExpanded ? 'rotate-180' : 'rotate-0'
              }`}
          >
            <ChevronDown size={18} />
          </span>
        </div>
      </button>

      {/* ── Expanded content – CSS max-height accordion (no absolute positioning) ── */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isExpanded ? 'max-h-[9999px] opacity-100' : 'max-h-0 opacity-0'
          }`}
      >
        <div className="border-t border-[color:var(--border-soft)] px-6 pb-6 pt-6">
          {/* Why this step matters */}
          <div className="surface-soft rounded-[24px] px-5 py-4">
            <p className="text-sm font-semibold text-[var(--text-strong)]">
              Why this step matters
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
              {step.callout}
            </p>
          </div>

          {/* Checklist + Do / Don't */}
          <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.1fr),minmax(0,0.9fr)]">
            {/* Checklist */}
            <div className="surface-soft rounded-[24px] p-5">
              <p className="text-sm font-semibold text-[var(--text-strong)]">
                Checklist
              </p>
              <div className="mt-4 space-y-3">
                {step.checklist.map((item, index) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,rgba(255,107,0,0.12),rgba(19,136,8,0.14))] text-xs font-semibold text-[var(--text-strong)]">
                      {index + 1}
                    </span>
                    <p className="text-sm leading-6 text-[var(--text-muted)]">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Do / Don't */}
            <div className="grid gap-5">
              <div className="rounded-[24px] border border-[color:rgba(19,136,8,0.16)] bg-[color:rgba(19,136,8,0.08)] p-5">
                <p className="text-sm font-semibold text-[color:var(--accent-green)]">
                  Do
                </p>
                <div className="mt-4 space-y-3">
                  {step.dos.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-[color:var(--accent-green)]"
                      />
                      <p className="text-sm leading-6 text-[var(--text-muted)]">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[24px] border border-[color:rgba(255,107,0,0.16)] bg-[color:rgba(255,107,0,0.08)] p-5">
                <p className="text-sm font-semibold text-[color:var(--accent-orange)]">
                  Do not
                </p>
                <div className="mt-4 space-y-3">
                  {step.donts.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CircleAlert
                        size={17}
                        className="mt-0.5 shrink-0 text-[color:var(--accent-orange)]"
                      />
                      <p className="text-sm leading-6 text-[var(--text-muted)]">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Assistant box */}
          <div className="mt-5">
            <StepAssistantBox stepId={step.id} />
          </div>
        </div>
      </div>
    </div>
  );
}
