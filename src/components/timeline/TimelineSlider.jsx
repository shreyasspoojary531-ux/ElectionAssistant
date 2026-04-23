import { motion } from 'framer-motion';
import { useElection } from '../../context/ElectionContext';

const phases = [
  {
    id: 'before',
    label: 'Before Election',
    emoji: '📋',
    color: 'from-indigo-500 to-cyan-500',
    activeBg: 'bg-indigo-500/20 border-indigo-500/60 text-indigo-300',
    description: 'Registration, Verification & Campaigns',
  },
  {
    id: 'election-day',
    label: 'Election Day',
    emoji: '🗳️',
    color: 'from-emerald-500 to-teal-500',
    activeBg: 'bg-emerald-500/20 border-emerald-500/60 text-emerald-300',
    description: 'Head to the booth and cast your vote',
  },
  {
    id: 'after',
    label: 'After Election',
    emoji: '🏆',
    color: 'from-purple-500 to-pink-500',
    activeBg: 'bg-purple-500/20 border-purple-500/60 text-purple-300',
    description: 'Counting, Results & Accountability',
  },
];

export default function TimelineSlider() {
  const { timelinePhase, setTimelinePhase } = useElection();

  const handlePhaseClick = (phaseId) => {
    setTimelinePhase(prev => prev === phaseId ? null : phaseId);
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-1.5">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">
          Timeline
        </span>
        {timelinePhase && (
          <button
            onClick={() => setTimelinePhase(null)}
            className="text-xs text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
          >
            (show all)
          </button>
        )}
      </div>

      {/* Phase track */}
      <div className="flex items-stretch gap-1 relative">
        {/* Connector line */}
        <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-slate-700/60 -translate-y-1/2 rounded-full z-0" />

        {phases.map((phase, idx) => {
          const isActive = timelinePhase === phase.id;
          return (
            <motion.button
              key={phase.id}
              onClick={() => handlePhaseClick(phase.id)}
              className={`
                relative z-10 flex-1 flex flex-col items-center gap-1 px-3 py-2 rounded-xl border
                transition-all duration-300 cursor-pointer
                ${isActive
                  ? phase.activeBg
                  : 'bg-slate-800/60 border-slate-700/40 text-slate-400 hover:border-slate-600 hover:text-slate-300'}
              `}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              {/* Phase step number */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2">
                <div className={`
                  w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center
                  ${isActive
                    ? `bg-gradient-to-br ${phase.color} text-white shadow-lg`
                    : 'bg-slate-700 text-slate-400 border border-slate-600'}
                `}>
                  {idx + 1}
                </div>
              </div>

              <span className="text-xl mt-2">{phase.emoji}</span>
              <span className="text-xs font-semibold leading-tight">{phase.label}</span>
              <span className="text-[10px] text-slate-500 hidden xl:block text-center leading-tight">
                {phase.description}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
