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
        {/* Outer Pulsing Aura Ring */}
        <div className="absolute -inset-4 rounded-full bg-slate-100 animate-ping opacity-75" />
        
        {/* Card Frame */}
        <div className="relative p-5 bg-white rounded-2xl border border-slate-300 shadow-xl flex items-center justify-center">
          <HexaVisionLogo size="lg" showText={false} />
        </div>

        {/* Orbiting Spinner Ring */}
        <CgSpinner className="absolute -inset-2.5 w-[calc(100%+20px)] h-[calc(100%+20px)] text-slate-900 animate-spin opacity-90 stroke-[1.5]" />
      </div>
    </div>
  );
});

HydrationSpinner.displayName = 'HydrationSpinner';
