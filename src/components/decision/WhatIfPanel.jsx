import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GitBranch, ChevronDown, ChevronUp, X } from 'lucide-react';
import { useElection } from '../../context/ElectionContext';
import { WHATIF_SCENARIOS } from '../../data/scenarios';
import { WHATIF_NODES } from '../../data/nodes';

export default function WhatIfPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const { activeWhatIf, toggleWhatIf } = useElection();

  return (
    <div className="relative">
      {/* Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium
          transition-all duration-200 cursor-pointer
          ${isOpen || activeWhatIf.length > 0
            ? 'bg-rose-500/20 border-rose-500/50 text-rose-300'
            : 'glass border-slate-700/50 text-slate-300 hover:border-slate-600'}
        `}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
      >
        <GitBranch size={14} />
        <span>What If?</span>
        {activeWhatIf.length > 0 && (
          <span className="bg-rose-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
            {activeWhatIf.length}
          </span>
        )}
        {isOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
      </motion.button>

      {/* Dropdown Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute top-full left-0 mt-2 w-80 glass-strong rounded-2xl overflow-hidden shadow-2xl z-20 border border-slate-700/50"
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-700/50">
              <div>
                <h3 className="text-sm font-bold text-white">What If Scenarios</h3>
                <p className="text-xs text-slate-400 mt-0.5">Select a problem to see recovery paths</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition-colors cursor-pointer">
                <X size={14} />
              </button>
            </div>

            {/* Scenarios */}
            <div className="p-3 space-y-2">
              {WHATIF_SCENARIOS.map((scenario) => {
                const isActive = activeWhatIf.includes(scenario.id);
                const nodeData = WHATIF_NODES.find(n => n.id === scenario.id);

                return (
                  <motion.button
                    key={scenario.id}
                    onClick={() => toggleWhatIf(scenario.id)}
                    className={`
                      w-full flex items-start gap-3 p-3 rounded-xl border text-left
                      transition-all duration-200 cursor-pointer
                      ${isActive
                        ? 'bg-rose-500/15 border-rose-500/50 text-white'
                        : 'bg-slate-800/40 border-slate-700/40 text-slate-300 hover:border-slate-600 hover:bg-slate-700/40'}
                    `}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    <span className="text-2xl flex-shrink-0">{scenario.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold leading-tight">{scenario.label}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{scenario.description}</div>
                      {isActive && nodeData && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="mt-2 text-xs text-emerald-400 font-medium"
                        >
                          ✓ Branch added to canvas
                        </motion.div>
                      )}
                    </div>
                    <div className={`
                      w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 transition-all
                      ${isActive ? 'bg-rose-500 border-rose-500' : 'border-slate-600'}
                    `}>
                      {isActive && <span className="text-white text-xs flex items-center justify-center w-full h-full">✓</span>}
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Tip */}
            <div className="px-4 py-3 bg-slate-800/40 border-t border-slate-700/50">
              <p className="text-xs text-slate-400">
                💡 Selected scenarios add <span className="text-rose-400">branch nodes</span> and recovery paths to the flow map.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
