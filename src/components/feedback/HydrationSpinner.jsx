import React from 'react';
import { HexaVisionLogo } from '../common/Logo';
import { CgSpinner } from 'react-icons/cg';

export const HydrationSpinner = React.memo(({
  fullscreen = true,
}) => {
  const containerClasses = fullscreen
    ? 'fixed inset-0 z-50 flex items-center justify-center bg-white p-6 select-none animate-fadeIn'
    : 'w-full py-16 flex items-center justify-center bg-white p-6 select-none';

  return (
    <div className={containerClasses}>
      <div className="relative flex items-center justify-center">
        <HexaVisionLogo size="lg" showText={false} />
        <CgSpinner className="absolute -inset-3.5 w-16 h-16 text-slate-900 animate-spin opacity-90 stroke-[1.5]" />
      </div>
    </div>
  );
});

HydrationSpinner.displayName = 'HydrationSpinner';
