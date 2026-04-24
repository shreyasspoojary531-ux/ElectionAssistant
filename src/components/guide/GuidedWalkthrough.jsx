import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, BookOpen, CheckCircle } from 'lucide-react';
import { useElection } from '../../context/ElectionContext';
import { VOTER_SCENARIOS } from '../../data/scenarios';
import { ELECTION_NODES, WHATIF_NODES, NODE_COLORS } from '../../data/nodes';

export default function GuidedWalkthrough() {
  const {
    guidedMode,
    guidedStep,
    guidedPath,
    currentGuidedNode,
    selectedScenario,
    nextGuidedStep,
    prevGuidedStep,
    stopGuidedMode,
    selectNode,
  } = useElection();

  if (!guidedMode) return null;

  const scenario = VOTER_SCENARIOS.find(s => s.id === selectedScenario);
  const allNodes = [...ELECTION_NODES, ...WHATIF_NODES];
  const currentNode = allNodes.find(n => n.id === currentGuidedNode);
  const progress = ((guidedStep + 1) / guidedPath.length) * 100;
  const isLast = guidedStep === guidedPath.length - 1;
  const isFirst = guidedStep === 0;

  if (!currentNode) return null;

  const colors = NODE_COLORS[currentNode.color] || NODE_COLORS.indigo;

  return (
    <motion.div
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[560px]"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ type: 'spring', damping: 25 }}
    >
      <div className="glass-strong rounded-2xl overflow-hidden shadow-2xl border border-slate-600/50">
        {/* Progress bar */}
        <div className="h-1 bg-slate-700/60 relative">
          <motion.div
            className="h-full rounded-full"
            style={{ background: `linear-gradient(90deg, ${colors.hex}, ${colors.light})` }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>

        <div className="p-4">
          {/* Header row */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-amber-500/20 border border-amber-500/30">
                <BookOpen size={11} className="text-amber-400" />
                <span className="text-xs font-semibold text-amber-300">Guide Mode</span>
              </div>
              {scenario && (
                <span className="text-xs text-slate-400">{scenario.label}</span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-400">
                Step {guidedStep + 1} of {guidedPath.length}
              </span>
              <button
                onClick={stopGuidedMode}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/60 transition-colors cursor-pointer"
              >
                <X size={13} />
              </button>
            </div>
          </div>

          {/* Step dots */}
          <div className="flex items-center gap-1.5 mb-3">
            {guidedPath.map((nodeId, idx) => {
              const n = allNodes.find(n => n.id === nodeId);
              const nc = NODE_COLORS[n?.color || 'indigo'];
              const isDone = idx < guidedStep;
              const isCurrent = idx === guidedStep;
              return (
                <button
                  key={nodeId}
                  onClick={() => {
                    selectNode(nodeId);
                  }}
                  className="relative group cursor-pointer"
                  title={n?.label}
                >
                  <div className={`
                    w-2.5 h-2.5 rounded-full transition-all duration-300
                    ${isCurrent ? 'w-6 rounded-full' : ''}
                    ${isDone ? 'bg-emerald-500' : isCurrent ? '' : 'bg-slate-600'}
                  `}
                    style={isCurrent ? { background: nc.hex } : {}}
                  />
                  {isCurrent && (
                    <motion.div
                      className="absolute inset-0 rounded-full opacity-40"
                      style={{ background: nc.hex }}
                      animate={{ scale: [1, 1.6, 1], opacity: [0.4, 0, 0.4] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Current Step Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentGuidedNode}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="flex items-start gap-3"
            >
              <span className="text-2xl flex-shrink-0">{currentNode.icon}</span>
              <div className="flex-1 min-w-0">
                <div className={`text-xs font-semibold ${colors.text} mb-0.5 uppercase tracking-wider`}>
                  Guide Instruction
                </div>
                <p className="text-sm text-white font-medium leading-relaxed">
                  Click on <span className={colors.text}>"{currentNode.label}"</span> on the map to understand this step.
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center gap-2 mt-3">
            <button
              onClick={prevGuidedStep}
              disabled={isFirst}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-700/60 border border-slate-600/40 text-slate-300 hover:text-white hover:bg-slate-600/60 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              <ChevronLeft size={13} />
              Back
            </button>

            <button
              onClick={() => selectNode(currentGuidedNode)}
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-700/40 border border-slate-600/30 text-slate-300 hover:text-white transition-all cursor-pointer"
            >
              View Details
            </button>

            {isLast ? (
              <button
                onClick={stopGuidedMode}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-medium bg-emerald-600/30 border border-emerald-500/50 text-emerald-300 hover:bg-emerald-600/40 transition-all cursor-pointer"
              >
                <CheckCircle size={13} />
                Complete
              </button>
            ) : (
              <button
                onClick={nextGuidedStep}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer"
                style={{ background: `${colors.hex}30`, borderColor: `${colors.hex}60`, color: colors.light, border: '1px solid' }}
              >
                Next
                <ChevronRight size={13} />
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
