import React from 'react';
import { CgSpinner } from 'react-icons/cg';

export const Button = React.memo(({
  children,
  type = 'button',
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon: Icon,
  onClick,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-bold rounded-lg transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const variants = {
    primary: 'bg-slate-900 text-white hover:bg-black border border-slate-900 shadow-xs',
    secondary: 'bg-white text-slate-900 hover:bg-slate-100 border border-slate-300 shadow-xs',
    outline: 'bg-white text-slate-900 hover:bg-slate-900 hover:text-white border border-slate-300 shadow-xs',
    danger: 'bg-rose-600 text-white hover:bg-rose-700 border border-transparent shadow-xs',
    ghost: 'bg-white text-slate-800 hover:bg-slate-100 border border-transparent',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2 text-sm gap-2',
    lg: 'px-5 py-2.5 text-base gap-2.5',
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {loading ? (
        <CgSpinner className="animate-spin text-current h-4 w-4" />
      ) : Icon ? (
        <Icon className="h-4 w-4 shrink-0" />
      ) : null}
      <span>{children}</span>
    </button>
  );
});

Button.displayName = 'Button';
