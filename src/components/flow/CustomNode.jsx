import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { motion } from 'framer-motion';
import { useElection } from '../../context/ElectionContext';
import { NODE_COLORS } from '../../data/nodes';

const phaseLabels = {
  before: 'Before',
  'election-day': 'Election Day',
  after: 'After',
};

const CustomNode = memo(function CustomNode({ data, id }) {
  const { selectNode, getNodeHighlightState, getNodePhaseOpacity } = useElection();
  const highlightState = getNodeHighlightState(id);
  const opacity = getNodePhaseOpacity(data.phase);
  const colors = NODE_COLORS[data.color] || NODE_COLORS.indigo;

  const isActive = highlightState === 'active';
  const isGuided = highlightState === 'guided';
  const isAssistant = highlightState === 'assistant';

  let borderClass = colors.border;
  let glowClass = colors.glow;
  let ringClass = '';

  if (isGuided) {
    borderClass = 'border-yellow-400/80';
    glowClass = 'guided-pulse';
    ringClass = 'ring-2 ring-yellow-400/60';
  } else if (isActive) {
    borderClass = `${colors.border} border-2`;
    glowClass = 'node-glow-active';
  } else if (isAssistant) {
    borderClass = 'border-cyan-400/80';
    glowClass = 'node-glow-cyan';
    ringClass = 'ring-2 ring-cyan-400/40';
  }

  return (
    <motion.div
      className="relative"
      style={{ opacity }}
      animate={{ opacity }}
      transition={{ duration: 0.4 }}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!w-2.5 !h-2.5 !border-2 !border-slate-600 !bg-slate-800"
      />

      <motion.div
        onClick={() => selectNode(id)}
        className={`
          relative cursor-pointer select-none
          w-52 rounded-2xl border backdrop-blur-xl
          transition-all duration-300
          ${colors.bg} ${borderClass} ${glowClass} ${ringClass}
          hover:scale-105 hover:${colors.glow}
        `}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
        layout
      >
        {/* Color accent top bar */}
        <div
          className="h-1 w-full rounded-t-2xl"
          style={{ background: `linear-gradient(90deg, ${colors.hex}90, ${colors.light}60)` }}
        />

        <div className="p-4">
          {/* Header */}
          <div className="flex items-start justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{data.icon}</span>
              <div>
                <div className={`text-xs font-medium ${colors.text} mb-0.5`}>
                  {phaseLabels[data.phase]}
                </div>
                <div className="text-sm font-semibold text-white leading-tight">
                  {data.label}
                </div>
              </div>
            </div>
          </div>

          {/* Description preview */}
          <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
            {data.description}
          </p>

          {/* Click hint */}
          <div className={`mt-3 text-xs ${colors.text} opacity-70 flex items-center gap-1`}>
            <span>Click to explore</span>
            <span>→</span>
          </div>
        </div>

        {/* Active indicator pulse */}
        {(isActive || isGuided) && (
          <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full shadow-lg ${isGuided ? 'bg-yellow-400 animate-pulse' : 'bg-white/90'}`} />
        )}

        {/* Guided Mode "Click Me" Hint */}
        {isGuided && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-yellow-400 text-black text-[10px] font-bold rounded-lg shadow-xl whitespace-nowrap"
          >
            CLICK TO EXPLORE
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-yellow-400 rotate-45" />
          </motion.div>
        )}
      </motion.div>

      <Handle
        type="source"
        position={Position.Right}
        className="!w-2.5 !h-2.5 !border-2 !border-slate-600 !bg-slate-800"
      />
    </motion.div>
  );
});

export default CustomNode;
