import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { helpFaqs } from '../../data/electionContent';

const MotionDiv = motion.div;

export default function FaqAccordion() {
  const [openId, setOpenId] = useState(helpFaqs[0].id);

  return (
    <div className="space-y-3">
      {helpFaqs.map((item) => {
        const isOpen = item.id === openId;

        return (
          <div
            key={item.id}
            className={`overflow-hidden rounded-[26px] border transition ${
              isOpen
                ? 'border-[color:rgba(255,107,0,0.22)] bg-[color:rgba(255,107,0,0.06)]'
                : 'border-[color:var(--border-soft)] bg-[color:var(--surface-strong)]'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenId((current) => (current === item.id ? '' : item.id))}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="text-base font-semibold text-[var(--text-strong)]">
                {item.question}
              </span>
              <span
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--border-soft)] text-[var(--text-muted)] transition ${
                  isOpen ? 'rotate-180' : ''
                }`}
              >
                <ChevronDown size={18} />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <MotionDiv
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-[color:var(--border-soft)] px-5 py-5">
                    <p className="text-sm leading-7 text-[var(--text-muted)]">{item.answer}</p>
                  </div>
                </MotionDiv>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
