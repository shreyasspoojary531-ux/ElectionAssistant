import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  ShieldCheck,
  Sparkles,
  Vote,
} from 'lucide-react';

const MotionDiv = motion.div;
const MotionSection = motion.section;

const sideCards = [
  {
    title: 'Eligibility check',
    text: 'Confirm whether your age, address, and status are ready before you spend time on forms.',
    icon: ShieldCheck,
  },
  {
    title: 'Polling place clarity',
    text: 'Verify your booth early so voting day feels organized instead of rushed.',
    icon: Compass,
  },
];

export default function HeroScene({ onStartExplore, onStartGuide }) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const glowLeftX = useSpring(useTransform(pointerX, [-0.5, 0.5], [-24, 24]), {
    stiffness: 90,
    damping: 18,
  });
  const glowLeftY = useSpring(useTransform(pointerY, [-0.5, 0.5], [-18, 18]), {
    stiffness: 90,
    damping: 18,
  });
  const glowRightX = useSpring(useTransform(pointerX, [-0.5, 0.5], [16, -16]), {
    stiffness: 80,
    damping: 20,
  });
  const glowRightY = useSpring(useTransform(pointerY, [-0.5, 0.5], [14, -14]), {
    stiffness: 80,
    damping: 20,
  });

  function handlePointerMove(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <MotionSection
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="surface-card relative overflow-hidden rounded-[42px] px-6 py-10 sm:px-8 lg:px-12 lg:py-14"
    >
      <div className="pointer-events-none absolute inset-0">
        <MotionDiv
          style={{ x: glowLeftX, y: glowLeftY }}
          className="absolute -left-12 top-10 h-72 w-72 rounded-full bg-[color:var(--hero-glow-orange)] blur-3xl"
        />
        <MotionDiv
          style={{ x: glowRightX, y: glowRightY }}
          className="absolute right-0 top-16 h-80 w-80 rounded-full bg-[color:var(--hero-glow-green)] blur-3xl"
        />
        <MotionDiv
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,107,0,0.12),transparent_72%)]"
        />
      </div>

      <div className="relative z-10 grid items-center gap-10 xl:grid-cols-[260px,minmax(0,1fr),260px]">
        <div className="hidden space-y-5 xl:block">
          {sideCards.slice(0, 1).map((card) => {
            const Icon = card.icon;

            return (
              <MotionDiv
                key={card.title}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                className="surface-strong rounded-[28px] p-5"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(255,107,0,0.12),rgba(19,136,8,0.14))] text-[color:var(--accent-green)]">
                  <Icon size={18} />
                </div>
                <h3 className="text-lg font-semibold text-[var(--text-strong)]">{card.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">{card.text}</p>
              </MotionDiv>
            );
          })}
        </div>

        <div className="mx-auto flex max-w-[860px] flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[color:rgba(255,107,0,0.18)] bg-[color:rgba(255,107,0,0.08)] px-4 py-2 text-sm font-semibold text-[color:var(--accent-orange)]">
            <Sparkles size={15} />
            Structured guidance for the full election journey
          </div>

          <h1 className="gradient-heading mt-7 max-w-[760px] text-5xl font-semibold tracking-[-0.05em] sm:text-6xl xl:text-7xl">
            Understand Elections.
            <br />
            Step by Step.
          </h1>

          <p className="mt-6 max-w-[700px] text-lg leading-8 text-[var(--text-muted)]">
            Learn registration, verification, voting day, and results in a refined interface
            that keeps the process clear, structured, and easy to navigate.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onStartExplore}
              className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold transition hover:-translate-y-0.5"
            >
              <Vote size={17} />
              Start Exploring
              <ArrowRight size={16} />
            </button>

            <button
              type="button"
              onClick={onStartGuide}
              className="btn-secondary inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold transition hover:-translate-y-0.5"
            >
              <Compass size={17} className="text-[color:var(--accent-green)]" />
              Guide Me
            </button>
          </div>

          <div className="mt-12 grid w-full gap-4 md:grid-cols-3">
            {[
              'Clarity-first design with consistent spacing and hierarchy.',
              'Interactive process pages that explain what to do and what to avoid.',
              'Built-in help for missing names, ID issues, and booth confusion.',
            ].map((item) => (
              <div key={item} className="surface-strong rounded-[24px] px-5 py-4 text-left">
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="mt-1 text-[color:var(--accent-green)]" />
                  <p className="text-sm leading-6 text-[var(--text-muted)]">{item}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden space-y-5 xl:block">
          {sideCards.slice(1).map((card) => {
            const Icon = card.icon;

            return (
              <MotionDiv
                key={card.title}
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
                className="surface-strong rounded-[28px] p-5"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(255,107,0,0.12),rgba(19,136,8,0.14))] text-[color:var(--accent-orange)]">
                  <Icon size={18} />
                </div>
                <h3 className="text-lg font-semibold text-[var(--text-strong)]">{card.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">{card.text}</p>
              </MotionDiv>
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}
