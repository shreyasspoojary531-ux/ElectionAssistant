import React from 'react';
import PropTypes from 'prop-types';

const phaseColors = {
  before: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40',
  'election-day': 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
  after: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
};

const phaseLabels = {
  before: 'Before Election',
  'election-day': 'Election Day',
  after: 'After Election',
};

const colorMap = {
  indigo: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40',
  cyan: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
  amber: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
  emerald: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
  blue: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
  purple: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
  red: 'bg-red-500/20 text-red-300 border-red-500/40',
  green: 'bg-green-500/20 text-green-300 border-green-500/40',
};

const Badge = React.memo(function Badge({ label, phase, color, className = '' }) {
  let cls = 'bg-slate-700/50 text-slate-300 border-slate-600/40';
  let text = label;

  if (phase) {
    cls = phaseColors[phase] || cls;
    text = label || phaseLabels[phase] || phase;
  } else if (color) {
    cls = colorMap[color] || cls;
  }

  return (
    <span
      className={`
        inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium
        border backdrop-blur-sm ${cls} ${className}
      `}
    >
      {text}
    </span>
  );
});

Badge.propTypes = {
  label: PropTypes.string,
  phase: PropTypes.string,
  color: PropTypes.string,
  className: PropTypes.string,
};

export default Badge;
