import { AnimatePresence, motion } from 'framer-motion';
import { CircleAlert } from 'lucide-react';
import { commonProblems } from '../../data/electionContent';
import { useElection } from '../../context/ElectionContext';

const MotionDiv = motion.div;

export default function ProblemAccordion() {
  const { activeProblem } = useElection();

  return (
    <AnimatePresence mode="wait">
      <MotionDiv
        key={activeProblem.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        className="surface-card rounded-[30px] p-6"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[color:rgba(255,107,0,0.12)] text-[color:var(--accent-orange)]">
            <CircleAlert size={20} />
          </div>
          <div>
            <p className="eyebrow">Common Problem</p>
            <h3 className="mt-1 text-xl font-semibold text-[var(--text-strong)]">
              {activeProblem.title}
            </h3>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          {activeProblem.steps.map((step, index) => (
            <div
              key={`${activeProblem.id}-${index}`}
              className="surface-soft flex items-start gap-3 rounded-2xl px-4 py-4"
            >
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[color:rgba(255,107,0,0.12)] text-sm font-semibold text-[color:var(--accent-orange)]">
                {index + 1}
              </span>
              <p className="text-sm leading-6 text-[var(--text-muted)]">{step}</p>
            </div>
          ))}
        </div>
      </MotionDiv>
    </AnimatePresence>
  );
}
