import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ArrowLeft, Play } from 'lucide-react';
import { useElection } from '../context/ElectionContext';
import ElectionFlowMap from '../components/flow/ElectionFlowMap';
import AIAssistant from '../components/assistant/AIAssistant';
import GuidedWalkthrough from '../components/guide/GuidedWalkthrough';
import ScenarioPicker from '../components/decision/ScenarioPicker';
import { VOTER_SCENARIOS } from '../data/scenarios';

export default function GuidedModePage() {
  const navigate = useNavigate();
  const {
    guidedMode,
    selectedScenario,
    startGuidedMode,
    stopGuidedMode,
    guidedStep,
    guidedPath,
  } = useElection();

  const scenario = VOTER_SCENARIOS.find(s => s.id === selectedScenario);

  // If guided mode is not active, show the start screen
  if (!guidedMode) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 overflow-y-auto">
        <motion.div
          className="max-w-2xl w-full mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-2xl shadow-amber-500/30">
              <BookOpen size={36} className="text-white" />
            </div>
          </div>

          <h1 className="text-4xl font-black text-white text-center mb-3">Guided Mode</h1>
          <p className="text-slate-400 text-center mb-8 text-lg leading-relaxed">
            Let us walk you through the entire election process step by step. 
            Select your scenario and start your journey.
          </p>

          {/* Scenario Picker */}
          <div className="glass border border-slate-700/50 rounded-2xl p-6 mb-6">
            <h2 className="text-sm font-semibold text-slate-300 mb-4 text-center uppercase tracking-wider">
              Step 1 — Choose Your Situation
            </h2>
            <ScenarioPicker />
          </div>

          {/* Scenario details */}
          <AnimatePresence>
            {scenario && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="glass border border-slate-700/50 rounded-2xl p-5 mb-6"
              >
                <div className="flex items-start gap-3">
                  <span className="text-3xl">{scenario.icon}</span>
                  <div>
                    <h3 className="text-base font-bold text-white mb-1">{scenario.label}</h3>
                    <p className="text-sm text-slate-400 mb-2">{scenario.description}</p>
                    <p className="text-xs text-amber-300">{scenario.tip}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 flex-wrap">
                  {scenario.guidedPath.map((nodeId, i) => (
                    <div key={nodeId} className="flex items-center gap-1">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-slate-700/60 border border-slate-600/40 text-slate-300 capitalize">
                        {nodeId.replace(/-/g, ' ')}
                      </span>
                      {i < scenario.guidedPath.length - 1 && (
                        <span className="text-slate-600 text-xs">→</span>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Start Button */}
          <motion.button
            onClick={startGuidedMode}
            disabled={!selectedScenario}
            className="w-full flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white font-bold text-base shadow-2xl shadow-amber-500/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
            whileHover={{ scale: selectedScenario ? 1.02 : 1 }}
            whileTap={{ scale: selectedScenario ? 0.98 : 1 }}
          >
            <Play size={18} />
            Start Guided Walkthrough
          </motion.button>

          <p className="text-xs text-slate-600 text-center mt-3">
            {selectedScenario ? 'The flow map will open with your path highlighted' : 'Select a scenario above to continue'}
          </p>
        </motion.div>
      </div>
    );
  }

  // Active guided mode — show flow map with guide controls
  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Guide Mode Header */}
      <div className="flex-shrink-0 flex items-center gap-4 px-4 py-2.5 bg-amber-500/10 border-b border-amber-500/20">
        <button
          onClick={() => { stopGuidedMode(); }}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft size={13} />
          Exit Guide
        </button>
        <div className="flex-1 bg-slate-700/40 rounded-full h-1.5 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-amber-500 to-orange-400 rounded-full"
            animate={{ width: `${((guidedStep + 1) / guidedPath.length) * 100}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
        <span className="text-xs text-amber-300 font-medium shrink-0">
          {guidedStep + 1} / {guidedPath.length} steps
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        <div className="flex-1 min-w-0 relative">
          <ElectionFlowMap />
        </div>
        <div className="w-72 flex-shrink-0">
          <AIAssistant />
        </div>
      </div>

      {/* Walkthrough controls */}
      <GuidedWalkthrough />
    </div>
  );
}
