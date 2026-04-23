import { motion } from 'framer-motion';
import { CheckCircle2, ChevronRight, Compass, Sparkles } from 'lucide-react';
import { useElection } from '../../context/ElectionContext';

const MotionSpan = motion.span;

export default function StepSidebar() {
  const {
    guideIndex,
    guideMode,
    guideSteps,
    mainSteps,
    scenario,
    selectStep,
    selectedStepId,
  } = useElection();

  return (
    <aside className="flex h-full flex-col rounded-[30px] border border-[#e7ecf2] bg-white/95 p-5 shadow-[0_24px_60px_rgba(15,23,42,0.08)]">
      <div className="rounded-[24px] border border-[#eef2f6] bg-[linear-gradient(135deg,rgba(255,107,0,0.08),rgba(19,136,8,0.07))] p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">Current Path</p>
        <h2 className="mt-3 text-xl font-semibold text-slate-950">{scenario.label}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">{scenario.description}</p>
      </div>

      <div className="mt-6 flex-1 space-y-3 overflow-y-auto">
        {mainSteps.map((step) => {
          const guidePosition = guideSteps.indexOf(step.id);
          const isActive = selectedStepId === step.id;
          const isComplete = guideMode && guidePosition >= 0 && guidePosition < guideIndex;
          const isGuideCurrent = guideMode && guidePosition === guideIndex;
          const isRecommended = guidePosition >= 0;

          return (
            <button
              key={step.id}
              type="button"
              onClick={() => selectStep(step.id)}
              className={`relative w-full overflow-hidden rounded-[24px] border px-4 py-4 text-left transition ${
                isActive
                  ? 'border-[#ffd7bf] bg-[linear-gradient(135deg,rgba(255,107,0,0.12),rgba(255,255,255,0.98))] shadow-[0_18px_35px_rgba(255,107,0,0.12)]'
                  : 'border-[#eef2f6] bg-[#fbfcfe] hover:-translate-y-0.5 hover:border-[#d8e0e8] hover:bg-white'
              }`}
            >
              {isActive && (
                <MotionSpan
                  layoutId="active-step-card"
                  className="absolute inset-0 rounded-[24px] border border-[#ffd8bf] bg-[linear-gradient(135deg,rgba(255,107,0,0.08),rgba(19,136,8,0.05))]"
                />
              )}

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                      {step.eyebrow}
                    </p>
                    <h3 className="mt-2 text-sm font-semibold text-slate-950">{step.label}</h3>
                  </div>

                  {isGuideCurrent ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#fff2e8] px-2.5 py-1 text-[11px] font-semibold text-[#c35800]">
                      <Sparkles size={12} />
                      Guide
                    </span>
                  ) : isComplete ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#eef8ed] px-2.5 py-1 text-[11px] font-semibold text-[#0f6b08]">
                      <CheckCircle2 size={12} />
                      Done
                    </span>
                  ) : isRecommended ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#f5f8fb] px-2.5 py-1 text-[11px] font-semibold text-slate-500">
                      <Compass size={12} />
                      Relevant
                    </span>
                  ) : null}
                </div>

                <p className="mt-3 text-sm leading-6 text-slate-600">{step.summary}</p>

                <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-500">
                  Open step
                  <ChevronRight size={15} />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
