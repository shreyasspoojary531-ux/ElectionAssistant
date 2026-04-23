import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, XCircle, HelpCircle, List, MessageSquare, ChevronRight } from 'lucide-react';
import { useElection } from '../../context/ElectionContext';
import { NODE_COLORS } from '../../data/nodes';
import Badge from '../ui/Badge';

const tabs = [
  { id: 'overview', label: 'Overview', icon: HelpCircle },
  { id: 'checklist', label: 'Checklist', icon: List },
  { id: 'dosdont', label: "Do's & Don'ts", icon: CheckCircle },
  { id: 'faqs', label: 'FAQs', icon: MessageSquare },
];

export default function NodeCard({ node, onClose }) {
  const [activeTab, setActiveTab] = useState('overview');
  const { addAssistantMessage, highlightNodesFromAssistant } = useElection();
  const colors = NODE_COLORS[node.color] || NODE_COLORS.indigo;

  const handleAskAssistant = (question) => {
    addAssistantMessage({ type: 'user', text: question, id: Date.now() });
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed right-[320px] top-1/2 -translate-y-1/2 z-30 w-96"
        initial={{ opacity: 0, x: 40, scale: 0.95 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: 40, scale: 0.95 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      >
        <div className="glass-strong rounded-2xl overflow-hidden shadow-2xl">
          {/* Color bar */}
          <div
            className="h-1.5"
            style={{ background: `linear-gradient(90deg, ${colors.hex}, ${colors.light})` }}
          />

          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-700/50">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{node.icon}</span>
              <div>
                <Badge phase={node.phase} label={node.phase === 'election-day' ? 'Election Day' : node.phase === 'before' ? 'Before Election' : 'After Election'} />
                <h3 className="text-base font-bold text-white mt-1">{node.label}</h3>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/60 transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-slate-700/50">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex-1 flex flex-col items-center gap-0.5 py-2.5 text-xs font-medium transition-colors cursor-pointer
                  ${activeTab === id
                    ? `${colors.text} border-b-2 border-current`
                    : 'text-slate-500 hover:text-slate-300'}`}
              >
                <Icon size={13} />
                <span>{label}</span>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="p-5 max-h-80 overflow-y-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
              >
                {activeTab === 'overview' && (
                  <p className="text-sm text-slate-300 leading-relaxed">{node.description}</p>
                )}

                {activeTab === 'checklist' && (
                  <ul className="space-y-2">
                    {node.checklist?.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <div className={`w-5 h-5 rounded-full ${colors.bg} ${colors.border} border flex items-center justify-center flex-shrink-0 mt-0.5`}>
                          <span className={`text-xs font-bold ${colors.text}`}>{i + 1}</span>
                        </div>
                        <span className="text-sm text-slate-300 leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {activeTab === 'dosdont' && (
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <CheckCircle size={12} /> Do's
                      </h4>
                      <ul className="space-y-1.5">
                        {node.dos?.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                            <CheckCircle size={13} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <XCircle size={12} /> Don'ts
                      </h4>
                      <ul className="space-y-1.5">
                        {node.donts?.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                            <XCircle size={13} className="text-red-400 flex-shrink-0 mt-0.5" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {activeTab === 'faqs' && (
                  <div className="space-y-3">
                    {node.faqs?.map((faq, i) => (
                      <div key={i} className="rounded-xl bg-slate-700/40 border border-slate-600/40 overflow-hidden">
                        <div className="px-3 py-2.5">
                          <p className={`text-xs font-semibold ${colors.text} mb-1`}>Q: {faq.q}</p>
                          <p className="text-xs text-slate-300 leading-relaxed">A: {faq.a}</p>
                        </div>
                        <button
                          onClick={() => handleAskAssistant(faq.q)}
                          className="w-full flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-400 hover:text-white hover:bg-slate-600/40 transition-colors border-t border-slate-600/30 cursor-pointer"
                        >
                          <MessageSquare size={10} />
                          Ask Assistant
                          <ChevronRight size={10} className="ml-auto" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
