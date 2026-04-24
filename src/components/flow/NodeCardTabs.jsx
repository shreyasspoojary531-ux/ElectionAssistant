import React from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, MessageSquare, ChevronRight } from 'lucide-react';

export default function NodeCardTabs({ activeTab, node, colors, onAskAssistant }) {
  return (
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
                    onClick={() => onAskAssistant(faq.q)}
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
  );
}

NodeCardTabs.propTypes = {
  activeTab: PropTypes.string.isRequired,
  node: PropTypes.shape({
    description: PropTypes.string,
    checklist: PropTypes.arrayOf(PropTypes.string),
    dos: PropTypes.arrayOf(PropTypes.string),
    donts: PropTypes.arrayOf(PropTypes.string),
    faqs: PropTypes.arrayOf(
      PropTypes.shape({
        q: PropTypes.string.isRequired,
        a: PropTypes.string.isRequired,
      })
    ),
  }).isRequired,
  colors: PropTypes.shape({
    bg: PropTypes.string,
    border: PropTypes.string,
    text: PropTypes.string,
  }).isRequired,
  onAskAssistant: PropTypes.func.isRequired,
};
