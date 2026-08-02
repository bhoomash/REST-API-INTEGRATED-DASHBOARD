import React from 'react';

export const Skeleton = React.memo(({ className = '', variant = 'text' }) => {
  const base = 'animate-pulse bg-slate-200 rounded';

  const variants = {
    text: 'h-4 w-full',
    circular: 'rounded-full',
    rectangular: 'h-24 w-full rounded-lg',
  };

  return <div className={`${base} ${variants[variant]} ${className}`} />;
});

Skeleton.displayName = 'Skeleton';
