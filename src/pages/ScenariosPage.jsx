import { motion } from 'framer-motion';
import { ArrowRight, CircleAlert } from 'lucide-react';
import { useRef } from 'react';
import ProblemAccordion from '../components/problems/ProblemAccordion';
import { useElection } from '../context/ElectionContext';
import { commonProblems } from '../data/electionContent';

const MotionButton = motion.button;
const MotionSection = motion.section;

export default function ScenariosPage() {
  const { selectProblem } = useElection();
  const solutionRef = useRef(null);

  function openProblem(problemId) {
    selectProblem(problemId);
    setTimeout(() => {
      solutionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }

  return (
    <div className="page-wrap space-y-12 pb-16">
      <MotionSection
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="space-y-10"
      >
        <div className="max-w-[920px]">
          <p className="eyebrow">Scenarios</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-[var(--text-strong)] lg:text-5xl">
            Solve the most common election-day problems without clutter.
          </h1>
          <p className="mt-5 text-lg leading-8 text-[var(--text-muted)]">
            Click a problem card below — the solution scrolls into view with clear, step-by-step recovery actions.
          </p>
        </div>

        <div className="grid gap-5 xl:grid-cols-3">
          {commonProblems.map((problem) => (
            <MotionButton
              key={problem.id}
              type="button"
              onClick={() => openProblem(problem.id)}
              whileHover={{ y: -6 }}
              className="surface-card rounded-[30px] px-6 py-7 text-left"
            >
              {/*
                FIX: Icon and title are now in the same flex row.
                Icon is shrink-0 so it never wraps below the title.
              */}
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[rgba(255,107,0,0.12)] text-[var(--accent-orange)]">
                  <CircleAlert size={18} />
                </div>
                <h3 className="text-xl font-semibold leading-snug text-[var(--text-strong)]">
                  {problem.title}
                </h3>
              </div>

              <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">{problem.summary}</p>

              <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-orange)]">
                View solution
                <ArrowRight size={15} />
              </div>
            </MotionButton>
          ))}
        </div>

        {/* Solution panel — scroll target */}
        <div ref={solutionRef} className="scroll-mt-28">
          <ProblemAccordion />
        </div>
      </MotionSection>
    </div>
  );
}
