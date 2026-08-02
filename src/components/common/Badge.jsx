import React from 'react';

export const Badge = React.memo(({ children, variant = 'neutral', size = 'md', className = '' }) => {
  const variants = {
    neutral: 'bg-slate-100 text-slate-800 border border-slate-300 font-bold',
    success: 'bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold',
    warning: 'bg-amber-50 text-amber-900 border border-amber-200 font-bold',
    danger: 'bg-rose-50 text-rose-800 border border-rose-200 font-bold',
    info: 'bg-blue-50 text-blue-800 border border-blue-200 font-bold',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs font-bold',
    md: 'px-2.5 py-1 text-xs font-bold',
  };

  return (
    <span className={`inline-flex items-center rounded-md ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </span>
  );
});

Badge.displayName = 'Badge';
