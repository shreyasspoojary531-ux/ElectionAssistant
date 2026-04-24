import React, { useState, useCallback } from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, HelpCircle, List, MessageSquare } from 'lucide-react';
import { useElection } from '../../context/ElectionContext';
import { NODE_COLORS } from '../../data/nodes';
import Badge from '../ui/Badge';
import NodeCardTabs from './NodeCardTabs';

const tabs = [
  { id: 'overview', label: 'Overview', icon: HelpCircle },
  { id: 'checklist', label: 'Checklist', icon: List },
  { id: 'dosdont', label: "Do's & Don'ts", icon: CheckCircle },
  { id: 'faqs', label: 'FAQs', icon: MessageSquare },
];

const NodeCard = React.memo(function NodeCard({ node, onClose }) {
  const [activeTab, setActiveTab] = useState('overview');
  const { addAssistantMessage } = useElection();
  const colors = NODE_COLORS[node.color] || NODE_COLORS.indigo;

  const handleAskAssistant = useCallback((question) => {
    addAssistantMessage({ type: 'user', text: question, id: Date.now() });
  }, [addAssistantMessage]);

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
            {tabs.map(({ id, label, icon: Icon }) => ( // eslint-disable-line no-unused-vars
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
          <NodeCardTabs 
            activeTab={activeTab} 
            node={node} 
            colors={colors} 
            onAskAssistant={handleAskAssistant} 
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
});

NodeCard.propTypes = {
  node: PropTypes.shape({
    id: PropTypes.string,
    color: PropTypes.string,
    icon: PropTypes.string,
    phase: PropTypes.string,
    label: PropTypes.string,
    description: PropTypes.string,
  }).isRequired,
  onClose: PropTypes.func.isRequired,
};

export default NodeCard;
