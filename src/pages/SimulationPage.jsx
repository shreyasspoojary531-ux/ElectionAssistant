import { useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';
import ErrorSimulator from '../components/simulation/ErrorSimulator';

export default function SimulationPage() {
  const navigate = useNavigate();

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Page Header */}
      <div className="flex-shrink-0 flex items-center gap-4 px-6 py-3 glass border-b border-slate-700/50">
        <button
          onClick={() => navigate('/map')}
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft size={15} />
          Back to Map
        </button>

        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
            <AlertTriangle size={12} className="text-white" />
          </div>
          <div>
            <span className="text-sm font-bold text-white">Error & Consequence Simulation</span>
            <span className="ml-2 text-xs text-slate-500">Learn from common election mistakes</span>
          </div>
        </div>

        <div className="ml-auto">
          <motion.div
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-300 text-xs font-medium"
            animate={{ opacity: [1, 0.6, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 inline-block" />
            Interactive Simulation
          </motion.div>
        </div>
      </div>

      {/* Simulator */}
      <div className="flex-1 overflow-hidden">
        <ErrorSimulator />
      </div>
    </div>
  );
}
