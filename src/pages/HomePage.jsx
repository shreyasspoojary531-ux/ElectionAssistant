import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Compass, Sparkles, CheckCircle2, Circle, RotateCcw, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import HeroScene from '../components/home/HeroScene';
import PreviewShowcase from '../components/home/PreviewShowcase';
import { useElection } from '../context/ElectionContext';
import { STEP_LABELS, TRACKED_STEP_IDS } from '../hooks/useProgress';

const MotionSection = motion.section;

export default function HomePage() {
  const {
    selectStep,
    startGuide,
    stopGuide,
    stepProgress,
    stepCompletedCount,
    stepTotalCount,
    stepPercentage,
    stepNextLabel,
    stepNextId,
    stepAllDone,
    resetStepProgress,
  } = useElection();
  const navigate = useNavigate();

  // Toggle for the status panel
  const [showStatus, setShowStatus] = useState(false);

  function openExplore(stepId) {
    stopGuide();
    selectStep(stepId);
    navigate('/explore');
  }

  function handleGuideStart() {
    startGuide();
    navigate('/explore');
  }

  function handleCheckStatus() {
    setShowStatus((prev) => !prev);
  }

  function handleGoToNextStep() {
    if (stepNextId) {
      openExplore(stepNextId);
    } else {
      navigate('/explore');
    }
  }

  return (
    <div className="page-wrap space-y-12 pb-10">
      <HeroScene
        onStartExplore={() => openExplore('registration')}
        onStartGuide={handleGuideStart}
      />

      <MotionSection
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4 }}
        className="surface-card section-accent rounded-[38px] px-6 py-8 lg:px-8 lg:py-10"
      >
        <PreviewShowcase onSelectStep={openExplore} />
      </MotionSection>

      <MotionSection
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4 }}
        className="grid gap-6 xl:grid-cols-[minmax(0,1fr),360px]"
      >
        <div className="surface-card rounded-[38px] px-6 py-8 lg:px-8">
          <p className="eyebrow">Why It Works</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-[var(--text-strong)]">
            The home page stays immersive, but <span className="highlight-orange">every next move is obvious</span>.
          </h2>
          <p className="mt-4 max-w-[760px] text-lg leading-8 text-[var(--text-muted)]">
            Open the process explorer for step-by-step guidance, visit Scenarios for common
            problems, or go straight to Help when you need FAQ-style answers.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                title: 'Explore Process',
                text: "Accordion-style step cards with checklists, do's and don'ts, plus a contextual step assistant.",
                to: '/explore',
              },
              {
                title: 'Scenarios',
                text: 'Problem cards for missing ID, missing name, and wrong booth issues with step-by-step solutions.',
                to: '/scenarios',
              },
              {
                title: 'Help',
                text: 'An FAQ layout plus assistant support when you need a faster or more specific answer.',
                to: '/help',
              },
            ].map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => navigate(item.to)}
                className="surface-strong rounded-[28px] px-5 py-5 text-left transition hover:-translate-y-0.5"
              >
                <p className="text-lg font-semibold text-[var(--text-strong)]">{item.title}</p>
                <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">{item.text}</p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--accent-orange)]">
                  Open
                  <ArrowRight size={15} />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* ── Fast Entry Points ── */}
        <div className="surface-card rounded-[38px] px-6 py-8 lg:px-8">
          <p className="eyebrow">Fast Entry Points</p>
          <div className="mt-6 space-y-4">
            <button
              type="button"
              onClick={handleGuideStart}
              className="btn-primary flex w-full items-center justify-between rounded-[24px] px-5 py-4 text-left text-base font-semibold transition hover:-translate-y-0.5"
            >
              <span className="inline-flex items-center gap-3">
                <Compass size={18} />
                Start Guide Mode
              </span>
              <ArrowRight size={16} />
            </button>

            {/* ── Check Registration Status button ── */}
            <button
              type="button"
              onClick={handleCheckStatus}
              className="btn-secondary flex w-full items-center justify-between rounded-[24px] px-5 py-4 text-left text-base font-semibold transition hover:-translate-y-0.5"
            >
              <span className="inline-flex items-center gap-3">
                <Sparkles size={18} className="text-[color:var(--accent-green)]" />
                Check my registration status
              </span>
              <ArrowRight size={16} />
            </button>

            {/* ── Status Panel (shown inline below button) ── */}
            <AnimatePresence>
              {showStatus && (
                <motion.div
                  initial={{ opacity: 0, y: -8, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, y: -8, height: 0 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <div className="rounded-[20px] border border-[var(--border-strong)] bg-[var(--surface-soft)] px-5 py-5">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold text-[var(--text-strong)]">
                          Your Progress
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--text-soft)]">
                          {stepAllDone
                            ? 'All steps completed! 🎉'
                            : stepCompletedCount === 0
                              ? 'No steps completed yet — start exploring!'
                              : `Next: ${stepNextLabel}`}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowStatus(false)}
                        className="shrink-0 text-[var(--text-soft)] hover:text-[var(--text-strong)] transition-colors"
                        aria-label="Close"
                      >
                        <X size={15} />
                      </button>
                    </div>

                    {/* Progress bar */}
                    <div className="mt-4 space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="text-[var(--text-muted)]">
                          {stepCompletedCount} / {stepTotalCount} completed
                        </span>
                        <span className="text-[var(--text-soft)]">{stepPercentage}%</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-soft-2)]">
                        <div
                          className="h-full rounded-full bg-[linear-gradient(90deg,var(--accent-orange),var(--accent-green))] transition-all duration-500"
                          style={{ width: `${stepPercentage}%` }}
                        />
                      </div>
                    </div>

                    {/* Step checklist */}
                    <div className="mt-4 space-y-2">
                      {TRACKED_STEP_IDS.map((id) => {
                        const done = stepProgress?.[id]?.completed;
                        const opened = stepProgress?.[id]?.opened;
                        return (
                          <div key={id} className="flex items-center gap-2.5">
                            {done ? (
                              <CheckCircle2
                                size={15}
                                className="shrink-0 text-[var(--accent-green)]"
                              />
                            ) : (
                              <Circle
                                size={15}
                                className="shrink-0 text-[var(--text-soft)]"
                              />
                            )}
                            <span
                              className={`text-sm font-medium ${done
                                ? 'text-[var(--text-strong)]'
                                : 'text-[var(--text-muted)]'
                                }`}
                            >
                              {STEP_LABELS[id]}
                            </span>
                            <span className="ml-auto text-[10px] font-semibold uppercase tracking-wide">
                              {done ? (
                                <span className="text-[var(--accent-green)]">Completed</span>
                              ) : opened ? (
                                <span className="text-[color:var(--accent-orange)]">In progress</span>
                              ) : (
                                <span className="text-[var(--text-soft)]">Pending</span>
                              )}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Action buttons */}
                    <div className="mt-5 flex items-center gap-3">
                      {!stepAllDone && (
                        <button
                          type="button"
                          onClick={handleGoToNextStep}
                          className="btn-primary flex-1 rounded-[16px] px-4 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5"
                        >
                          {stepCompletedCount === 0 ? 'Start Now' : `Continue: ${stepNextLabel}`}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={resetStepProgress}
                        className="btn-secondary inline-flex items-center gap-1.5 rounded-[16px] px-3 py-2.5 text-xs font-semibold transition hover:-translate-y-0.5"
                        title="Reset progress"
                      >
                        <RotateCcw size={13} />
                        Reset
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </MotionSection>
    </div>
  );
}
