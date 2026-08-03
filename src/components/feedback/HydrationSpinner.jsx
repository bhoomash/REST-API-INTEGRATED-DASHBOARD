import React from 'react';
import { HexaVisionLogo } from '../common/Logo';
import { CgSpinner } from 'react-icons/cg';

export const HydrationSpinner = React.memo(({
  title = 'Initializing Application',
  subtitle = 'Hydrating session context & restoring system telemetry...',
  fullscreen = true,
}) => {
  const containerClasses = fullscreen
    ? 'fixed inset-0 z-50 flex flex-col items-center justify-center bg-white p-6 select-none animate-fadeIn'
    : 'w-full py-16 flex flex-col items-center justify-center bg-white p-6 select-none';

  return (
    <div className={containerClasses}>
      <div className="relative flex items-center justify-center mb-6">
        {/* Outer Pulsing Aura Ring */}
        <div className="absolute -inset-4 rounded-full bg-slate-100 animate-ping opacity-75" />
        
        {/* Card Frame */}
        <div className="relative p-5 bg-white rounded-2xl border border-slate-300 shadow-xl flex items-center justify-center">
          <HexaVisionLogo size="lg" showText={false} />
        </div>

        {/* Orbiting Spinner Ring */}
        <CgSpinner className="absolute -inset-2.5 w-[calc(100%+20px)] h-[calc(100%+20px)] text-slate-900 animate-spin opacity-90 stroke-[1.5]" />
      </div>

      {/* Corporate Title & Status */}
      <div className="text-center max-w-sm">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-white text-[10px] font-extrabold uppercase tracking-widest mb-3">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          System Hydration
        </div>
        <h3 className="text-base font-extrabold text-slate-950 tracking-tight mb-1">
          {title}
        </h3>
        <p className="text-xs font-semibold text-slate-500 leading-relaxed">
          {subtitle}
        </p>
      </div>

      {/* Progress Bar Animation */}
      <div className="w-44 h-1.5 bg-slate-100 rounded-full overflow-hidden mt-6 border border-slate-200">
        <div className="h-full bg-slate-900 rounded-full animate-pulse w-3/4 transition-all duration-500" />
      </div>
    </div>
  );
});

HydrationSpinner.displayName = 'HydrationSpinner';
