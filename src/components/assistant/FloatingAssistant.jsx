import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircleMore, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useElection } from '../../context/ElectionContext';
import AIAssistant from './AIAssistant';

const MotionButton = motion.button;
const MotionDiv = motion.div;

export default function FloatingAssistant() {
  const {
    floatingAssistantOpen,
    selectStep,
    setFloatingAssistantOpen,
    toggleFloatingAssistant,
  } = useElection();
  const navigate = useNavigate();

  function handleJumpToStep(stepId) {
    selectStep(stepId);
    setFloatingAssistantOpen(false);
    navigate('/explore');
  }

  return (
    <>
      <div className="pointer-events-none fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        <AnimatePresence>
          {floatingAssistantOpen && (
            <MotionDiv
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="pointer-events-auto h-[min(78vh,44rem)] w-[min(24rem,calc(100vw-2rem))]"
            >
              <AIAssistant
                className="assistant-drawer-shadow h-full"
                onClose={() => setFloatingAssistantOpen(false)}
                onJumpToStep={handleJumpToStep}
                subtitle="Available everywhere in the app."
              />
            </MotionDiv>
          )}
        </AnimatePresence>

        <MotionButton
          type="button"
          onClick={toggleFloatingAssistant}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.98 }}
          className="pointer-events-auto inline-flex items-center gap-3 rounded-full bg-[linear-gradient(135deg,var(--accent-orange),#ff8b3d)] px-5 py-4 text-sm font-semibold text-white shadow-[0_24px_48px_rgba(255,107,0,0.28)]"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/18">
            <MessageCircleMore size={19} />
          </span>
          <span className="hidden sm:block">Ask Election Assistant</span>
          <Sparkles size={15} className="hidden sm:block" />
        </MotionButton>
      </div>
    </>
  );
}
