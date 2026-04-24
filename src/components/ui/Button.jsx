

const variants = {
  primary: 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 border border-indigo-500/50',
  secondary: 'bg-slate-700/80 hover:bg-slate-600/80 text-slate-200 border border-slate-600/60',
  ghost: 'bg-transparent hover:bg-slate-700/60 text-slate-300 border border-slate-600/40',
  danger: 'bg-red-600/80 hover:bg-red-500/80 text-white border border-red-500/50',
  success: 'bg-emerald-600/80 hover:bg-emerald-500/80 text-white border border-emerald-500/50',
  gradient: 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/25 border-0',
};

const sizes = {
  sm: 'px-3 py-1.5 text-xs rounded-lg',
  md: 'px-4 py-2 text-sm rounded-xl',
  lg: 'px-6 py-3 text-base rounded-xl',
  xl: 'px-8 py-4 text-lg rounded-2xl',
};

import PropTypes from 'prop-types';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  icon,
  iconRight,
  disabled = false,
  onClick,
  ...props
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        inline-flex items-center gap-2 font-medium
        transition-all duration-200 ease-out
        active:scale-95 cursor-pointer
        disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
      {iconRight && <span className="flex-shrink-0">{iconRight}</span>}
    </button>
  );
}

Button.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary', 'ghost', 'danger', 'success', 'gradient']),
  size: PropTypes.oneOf(['sm', 'md', 'lg', 'xl']),
  className: PropTypes.string,
  icon: PropTypes.node,
  iconRight: PropTypes.node,
  disabled: PropTypes.bool,
  onClick: PropTypes.func,
};
