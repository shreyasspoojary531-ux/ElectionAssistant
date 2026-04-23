import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CircleAlert,
  Compass,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import { useElection } from '../../context/ElectionContext';
import ScenarioPicker from '../decision/ScenarioPicker';

const MotionDiv = motion.div;

function ModeButton({ active, children, onClick, tone = 'orange' }) {
  const styles =
    tone === 'green'
      ? active
        ? 'border-[#bfe2bb] bg-[#eff8ee] text-[#126c0b]'
        : 'border-[#e8edf3] bg-white text-slate-600 hover:border-[#bfe2bb] hover:text-[#126c0b]'
      : active
        ? 'border-[#ffd7bf] bg-[#fff4ec] text-[#c35800]'
        : 'border-[#e8edf3] bg-white text-slate-600 hover:border-[#ffd7bf] hover:text-[#c35800]';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 ${styles}`}
    >
      {children}
    </button>
  );
}

function StepList({ items, tone }) {
  const badgeTone =
    tone === 'warning'
      ? 'bg-[#fff4ec] text-[#c35800]'
      : 'bg-[linear-gradient(135deg,rgba(255,107,0,0.12),rgba(19,136,8,0.15))] text-slate-950';

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div key={`${item}-${index}`} className="flex items-start gap-3 rounded-2xl bg-[#fbfcfe] px-4 py-4">
          <span className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${badgeTone}`}>
            {index + 1}
          </span>
          <p className="text-sm leading-6 text-slate-600">{item}</p>
        </div>
      ))}
    </div>
  );
}

export default function ProcessPanel() {
  const {
    activeProblem,
    activeStep,
    electionDayMode,
    enterElectionDayMode,
    exitElectionDayMode,
    guideIndex,
    guideMode,
    guideSteps,
    nextGuideStep,
    previousGuideStep,
    progressIndex,
    progressSteps,
    progressValue,
    scenario,
    selectedScenarioId,
    selectedStepId,
    startGuide,
    stopGuide,
  } = useElection();

  const isFirstGuideStep = guideIndex === 0;
  const isLastGuideStep = guideIndex === guideSteps.length - 1;

  return (
    <section
      className={`flex h-full flex-col overflow-hidden rounded-[34px] border border-[#e7ecf2] bg-white/96 shadow-[0_26px_70px_rgba(15,23,42,0.08)] ${
        guideMode ? 'ring-1 ring-[#ffd9bf]' : ''
      }`}
    >
      <div className="border-b border-[#eef2f6] px-7 py-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
              Process Explorer
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-950">
              {electionDayMode ? 'Election Day Mode' : activeStep.title}
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
              {electionDayMode
                ? 'A focused view for the most important polling-day checks and recovery actions.'
                : activeStep.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ModeButton active={guideMode} onClick={guideMode ? stopGuide : startGuide}>
              <span className="inline-flex items-center gap-2">
                <PlayCircle size={16} />
                {guideMode ? 'Guide On' : 'Guide Me'}
              </span>
            </ModeButton>

            <ModeButton
              active={electionDayMode}
              onClick={electionDayMode ? exitElectionDayMode : enterElectionDayMode}
              tone="green"
            >
              <span className="inline-flex items-center gap-2">
                <Compass size={16} />
                {electionDayMode ? 'Exit Minimal Mode' : 'Election Day Mode'}
              </span>
            </ModeButton>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between text-sm font-medium text-slate-500">
            <span>
              {guideMode ? `Guide step ${guideIndex + 1} of ${guideSteps.length}` : `Explorer step ${progressIndex + 1} of ${progressSteps.length}`}
            </span>
            <span>{scenario.shortLabel}</span>
          </div>
          <div className="mt-3 h-2 rounded-full bg-[#edf1f5]">
            <MotionDiv
              className="h-full rounded-full bg-[linear-gradient(90deg,#FF6B00,#138808)]"
              animate={{ width: `${progressValue}%` }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-7 py-7">
        <div className="mb-6 grid gap-4 xl:grid-cols-[minmax(0,1fr),320px]">
          <div className="rounded-[28px] border border-[#e8edf3] bg-[#fbfcfe] p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                  Active Step
                </p>
                <h3 className="mt-2 text-xl font-semibold text-slate-950">{activeStep.label}</h3>
              </div>

              <span className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,rgba(255,107,0,0.12),rgba(19,136,8,0.12))] px-3 py-1.5 text-sm font-semibold text-slate-900">
                <Sparkles size={15} className="text-[#FF6B00]" />
                {scenario.label}
              </span>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-600">{activeStep.callout}</p>
          </div>

          <ScenarioPicker />
        </div>

        {guideMode && !electionDayMode && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-[28px] border border-[#ffe2cf] bg-[linear-gradient(135deg,rgba(255,107,0,0.08),rgba(255,255,255,0.96))] px-5 py-4">
            <div>
              <p className="text-sm font-semibold text-[#b24c00]">Guide mode is walking you through the recommended order.</p>
              <p className="mt-1 text-sm leading-6 text-[#9a5a24]">
                Current stop: {activeStep.label}. Use the controls below to move one step at a time.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={previousGuideStep}
                disabled={isFirstGuideStep}
                className="inline-flex items-center gap-2 rounded-full border border-[#ffd7bf] bg-white px-4 py-2.5 text-sm font-semibold text-[#b24c00] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ArrowLeft size={15} />
                Previous
              </button>

              <button
                type="button"
                onClick={nextGuideStep}
                disabled={isLastGuideStep}
                className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#FF6B00,#ff8b3d)] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_18px_36px_rgba(255,107,0,0.2)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          {electionDayMode ? (
            <MotionDiv
              key="election-day-mode"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="grid gap-5 xl:grid-cols-[minmax(0,1fr),290px]"
            >
              <div className="rounded-[32px] border border-[#dcead8] bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(242,248,241,0.98))] p-6 shadow-[0_24px_55px_rgba(19,136,8,0.08)]">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#dcead8] bg-white px-3 py-1.5 text-sm font-semibold text-[#126c0b]">
                  <Compass size={15} />
                  Minimal Focus View
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-slate-950">Voting Day essentials only.</h3>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                  Strip everything down to the actions that matter most before you leave, at the booth, and when something goes wrong.
                </p>

                <div className="mt-6">
                  <StepList items={activeStep.checklist} />
                </div>
              </div>

              <div className="space-y-5">
                <div className="rounded-[28px] border border-[#e8edf3] bg-white p-5">
                  <p className="text-sm font-semibold text-slate-950">Carry with you</p>
                  <div className="mt-4 space-y-3">
                    {['Approved ID', 'Polling place details', 'Any backup proof or receipt'].map((item) => (
                      <div key={item} className="flex items-start gap-3 text-sm text-slate-600">
                        <CheckCircle2 size={17} className="mt-0.5 text-[#138808]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[28px] border border-[#ffe6d6] bg-[#fff9f4] p-5">
                  <p className="text-sm font-semibold text-[#b24c00]">If something feels wrong</p>
                  <div className="mt-4 space-y-3">
                    {activeProblem.steps.slice(0, 3).map((item) => (
                      <div key={item} className="flex items-start gap-3 text-sm leading-6 text-[#955425]">
                        <CircleAlert size={17} className="mt-0.5 text-[#FF6B00]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </MotionDiv>
          ) : (
            <MotionDiv
              key={`${selectedStepId}-${selectedScenarioId}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="grid gap-5 xl:grid-cols-[minmax(0,1fr),320px]"
            >
              <div className="space-y-5">
                <div className="rounded-[32px] border border-[#e8edf3] bg-white p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                    {activeStep.eyebrow}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold leading-tight text-slate-950">
                    {activeStep.title}
                  </h3>
                  <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">{activeStep.summary}</p>

                  <div className="mt-6">
                    <p className="text-sm font-semibold text-slate-950">Checklist</p>
                    <div className="mt-4">
                      <StepList items={activeStep.checklist} />
                    </div>
                  </div>
                </div>

                <div className="grid gap-5 xl:grid-cols-2">
                  <div className="rounded-[28px] border border-[#dcead8] bg-[#f6fbf5] p-5">
                    <p className="text-sm font-semibold text-[#126c0b]">Do</p>
                    <div className="mt-4 space-y-3">
                      {activeStep.dos.map((item) => (
                        <div key={item} className="flex items-start gap-3 text-sm leading-6 text-[#24572a]">
                          <CheckCircle2 size={17} className="mt-0.5 text-[#138808]" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[28px] border border-[#ffe6d6] bg-[#fff8f3] p-5">
                    <p className="text-sm font-semibold text-[#b24c00]">Do not</p>
                    <div className="mt-4 space-y-3">
                      {activeStep.donts.map((item) => (
                        <div key={item} className="flex items-start gap-3 text-sm leading-6 text-[#955425]">
                          <CircleAlert size={17} className="mt-0.5 text-[#FF6B00]" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <div className="rounded-[28px] border border-[#eef2f6] bg-[#fbfcfe] p-5">
                  <p className="text-sm font-semibold text-slate-950">Why this matters</p>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{activeStep.callout}</p>
                </div>

                <div className="rounded-[28px] border border-[#eef2f6] bg-white p-5">
                  <p className="text-sm font-semibold text-slate-950">Recommended path</p>
                  <div className="mt-4 space-y-3">
                    {progressSteps.map((stepId, index) => (
                      <div
                        key={stepId}
                        className={`rounded-2xl px-4 py-3 text-sm font-medium ${
                          stepId === selectedStepId
                            ? 'bg-[linear-gradient(135deg,rgba(255,107,0,0.12),rgba(19,136,8,0.1))] text-slate-950'
                            : 'bg-[#f8fafc] text-slate-500'
                        }`}
                      >
                        {index + 1}. {stepId.replace(/-/g, ' ')}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </MotionDiv>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
