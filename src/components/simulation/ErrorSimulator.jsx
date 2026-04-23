import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, CheckCircle, ArrowRight, RotateCcw, ChevronRight } from 'lucide-react';
import { ERROR_SIMULATIONS } from '../../data/scenarios';

export default function ErrorSimulator() {
  const [selected, setSelected] = useState(null);
  const [showRecovery, setShowRecovery] = useState(false);

  const simulation = ERROR_SIMULATIONS.find(s => s.id === selected);

  const handleSelect = (id) => {
    setSelected(id);
    setShowRecovery(false);
  };

  const handleReset = () => {
    setSelected(null);
    setShowRecovery(false);
  };

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {!selected ? (
        /* Scenario Grid */
        <motion.div
          className="flex-1 overflow-y-auto p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">Error & Consequence Simulator</h2>
              <p className="text-slate-400">
                Select a mistake scenario to see the consequences and learn how to recover.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {ERROR_SIMULATIONS.map((sim, i) => (
                <motion.button
                  key={sim.id}
                  onClick={() => handleSelect(sim.id)}
                  className="p-6 rounded-2xl glass border border-slate-700/50 hover:border-slate-500 text-left group transition-all cursor-pointer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-start gap-4">
                    <div className={`text-4xl p-3 rounded-xl bg-gradient-to-br ${sim.color} bg-opacity-20`}>
                      {sim.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-bold text-white mb-1 group-hover:text-indigo-300 transition-colors">
                        {sim.label}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                        {sim.consequence}
                      </p>
                    </div>
                    <ChevronRight size={16} className="text-slate-600 group-hover:text-indigo-400 transition-colors mt-1 flex-shrink-0" />
                  </div>
                </motion.button>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30">
              <p className="text-xs text-amber-300 flex items-start gap-2">
                <AlertTriangle size={14} className="flex-shrink-0 mt-0.5" />
                These simulations show you what happens during common election mistakes and guide you through recovery steps.
              </p>
            </div>
          </div>
        </motion.div>
      ) : (
        /* Consequence View */
        <motion.div
          className="flex-1 overflow-y-auto p-6"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', damping: 25 }}
        >
          <div className="max-w-3xl mx-auto space-y-6">
            {/* Back + Title */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleReset}
                className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw size={14} />
                All scenarios
              </button>
              <span className="text-slate-600">/</span>
              <span className="text-sm text-white font-medium">{simulation.label}</span>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-5xl">{simulation.icon}</span>
              <div>
                <h2 className="text-2xl font-bold text-white">{simulation.label}</h2>
                <div className={`inline-flex items-center gap-1.5 mt-1 px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${simulation.color} text-white`}>
                  <AlertTriangle size={11} />
                  Mistake
                </div>
              </div>
            </div>

            {/* Consequence Chain */}
            <div className="rounded-2xl bg-red-500/10 border border-red-500/30 p-5">
              <h3 className="text-sm font-bold text-red-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <AlertTriangle size={14} />
                What Happens
              </h3>
              <p className="text-sm text-red-200 mb-4 leading-relaxed font-medium">{simulation.consequence}</p>

              <div className="space-y-2">
                {simulation.consequences.map((c, i) => (
                  <motion.div
                    key={i}
                    className="flex items-start gap-2.5"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.15 + 0.2 }}
                  >
                    <div className="w-5 h-5 rounded-full bg-red-500/30 border border-red-500/50 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-red-300 text-xs font-bold">{i + 1}</span>
                    </div>
                    <span className="text-sm text-red-200 leading-relaxed">{c}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Recovery arrow */}
            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
            >
              {!showRecovery ? (
                <button
                  onClick={() => setShowRecovery(true)}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600/20 border border-emerald-500/50 text-emerald-300 hover:bg-emerald-600/30 transition-all cursor-pointer font-medium text-sm"
                >
                  <ArrowRight size={16} />
                  Show Recovery Steps
                </button>
              ) : (
                <div className="flex items-center gap-2 text-emerald-400">
                  <div className="w-8 h-0.5 bg-emerald-500/50 rounded" />
                  <ArrowRight size={18} />
                  <div className="w-8 h-0.5 bg-emerald-500/50 rounded" />
                </div>
              )}
            </motion.div>

            {/* Recovery Steps */}
            <AnimatePresence>
              {showRecovery && (
                <motion.div
                  className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-5"
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', damping: 20 }}
                >
                  <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <CheckCircle size={14} />
                    How to Recover
                  </h3>
                  <div className="space-y-2">
                    {simulation.recovery.map((step, i) => (
                      <motion.div
                        key={i}
                        className="flex items-start gap-2.5"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.12 }}
                      >
                        <div className="w-5 h-5 rounded-full bg-emerald-500/30 border border-emerald-500/50 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-emerald-300 text-xs font-bold">{i + 1}</span>
                        </div>
                        <span className="text-sm text-emerald-200 leading-relaxed">{step}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-emerald-500/20">
                    <p className="text-xs text-emerald-400 font-medium">
                      ✅ Follow these steps and you can still participate in the democratic process.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </div>
  );
}
