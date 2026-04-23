import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useEffect } from 'react';
import AIAssistant from '../components/assistant/AIAssistant';
import FaqAccordion from '../components/help/FaqAccordion';

const MotionSection = motion.section;

export default function HelpPage() {
  // Always load from top — prevent any auto-scroll
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="page-wrap space-y-10 pb-10">
      <MotionSection
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="space-y-8"
      >
        <div className="max-w-[920px]">
          <p className="eyebrow">Help</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-[var(--text-strong)] lg:text-5xl">
            FAQs when you want quick answers, assistant support when you need more detail.
          </h1>
          <p className="mt-4 text-lg leading-8 text-[var(--text-muted)]">
            Scan the FAQ for common questions. Use the assistant on the right for anything more specific.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr),380px]">
          <div className="surface-card rounded-[38px] px-6 py-8 lg:px-8">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[color:rgba(255,107,0,0.18)] bg-[color:rgba(255,107,0,0.08)] px-4 py-2 text-sm font-semibold text-[color:var(--accent-orange)]">
              <Sparkles size={15} />
              Frequently asked questions
            </div>
            <FaqAccordion />
          </div>

          <div className="xl:sticky xl:top-[6.4rem]">
            {/* onJumpToStep intentionally omitted — answers stay on this page */}
            <AIAssistant
              className="min-h-[38rem]"
              subtitle="Ask anything about Indian elections — eligibility, registration, voter ID, booths, and results."
            />
          </div>
        </div>
      </MotionSection>
    </div>
  );
}
