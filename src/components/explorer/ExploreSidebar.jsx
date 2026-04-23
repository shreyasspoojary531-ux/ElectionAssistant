import { CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';
import { useElection } from '../../context/ElectionContext';

export default function ExploreSidebar() {
  const {
    guideIndex,
    guideMode,
    guideSteps,
    mainSteps,
    progressValue,
    scenario,
    selectStep,
    selectedStepId,
  } = useElection();

  return (
    <aside className="surface-card rounded-[30px] p-5">
      <div className="surface-tint rounded-[24px] p-5">
        <p className="eyebrow">Current Path</p>
        <h2 className="mt-3 text-xl font-semibold text-[var(--text-strong)]">{scenario.label}</h2>
        <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">{scenario.description}</p>

        <div className="mt-5">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-soft)]">
            <span>Progress</span>
            <span>{Math.round(progressValue)}%</span>
          </div>
          <div className="mt-3 h-2 rounded-full bg-[color:var(--surface-soft-2)]">
            <div
              className="h-full rounded-full bg-[linear-gradient(90deg,var(--accent-orange),var(--accent-green))]"
              style={{ width: `${progressValue}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {mainSteps.map((step) => {
          const guidePosition = guideSteps.indexOf(step.id);
          const isActive = selectedStepId === step.id;
          const isComplete = guideMode && guidePosition >= 0 && guidePosition < guideIndex;
          const isGuideCurrent = guideMode && guidePosition === guideIndex;

          return (
            <button
              key={step.id}
              type="button"
              onClick={() => selectStep(step.id)}
              className={`w-full rounded-[24px] border px-4 py-4 text-left transition ${
                isActive
                  ? 'border-[color:rgba(255,107,0,0.22)] bg-[color:rgba(255,107,0,0.08)]'
                  : 'border-[color:var(--border-soft)] bg-[color:var(--surface-strong)] hover:-translate-y-0.5'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="eyebrow">{step.eyebrow}</p>
                  <p className="mt-2 text-sm font-semibold text-[var(--text-strong)]">
                    {step.label}
                  </p>
                </div>

                {isComplete ? (
                  <CheckCircle2 size={16} className="text-[color:var(--accent-green)]" />
                ) : isGuideCurrent ? (
                  <Sparkles size={16} className="text-[color:var(--accent-orange)]" />
                ) : (
                  <ChevronRight size={16} className="text-[var(--text-soft)]" />
                )}
              </div>

              <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">{step.summary}</p>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
