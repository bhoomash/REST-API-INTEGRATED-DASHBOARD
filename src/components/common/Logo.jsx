import React from 'react';

export const HexaVisionLogo = React.memo(({ size = 'md', showText = true, className = '' }) => {
  const iconSizes = {
    sm: 'h-7 w-7',
    md: 'h-9 w-9',
    lg: 'h-11 w-11',
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-xl',
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <div className={`${iconSizes[size]} shrink-0 flex items-center justify-center`}>
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-xs">
          {/* Hexagon Outer Frame */}
          <polygon points="20,2 36,11 36,29 20,38 4,29 4,11" fill="#0f172a" />
          {/* Inner Vision V Geometry */}
          <path d="M12 14L20 28L28 14" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="20" cy="13" r="2" fill="#ffffff" />
        </svg>
      </div>
      {showText && (
        <div className="flex flex-col min-w-0">
          <span className={`font-extrabold tracking-wider text-slate-900 leading-none ${textSizes[size]}`}>
            HEXAVISION
          </span>
          <span className="text-[9px] text-slate-500 font-bold tracking-widest uppercase mt-0.5">
            Enterprise API
          </span>
        </div>
      )}
    </div>
  );
});

HexaVisionLogo.displayName = 'HexaVisionLogo';
