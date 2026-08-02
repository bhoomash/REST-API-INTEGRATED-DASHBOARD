import React from 'react';
import { CgSpinner } from 'react-icons/cg';

export const Loader = React.memo(({ size = 'md', text = 'Loading...' }) => {
  const sizes = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 gap-3 bg-white">
      <CgSpinner className={`animate-spin text-slate-900 ${sizes[size]}`} />
      {text && <span className="text-xs font-bold text-slate-700">{text}</span>}
    </div>
  );
});

Loader.displayName = 'Loader';
