import React from 'react';

export const Card = React.memo(({ children, title, subtitle, action, className = '', headerClassName = '', bodyClassName = '', ...props }) => {
  return (
    <div
      className={`bg-white border border-slate-300 rounded-xl shadow-xs transition-colors duration-150 overflow-hidden ${className}`}
      {...props}
    >
      {(title || subtitle || action) && (
        <div className={`px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 bg-white ${headerClassName}`}>
          <div>
            {title && <h3 className="text-base font-extrabold text-slate-900 tracking-tight">{title}</h3>}
            {subtitle && <p className="text-xs text-slate-500 font-medium mt-0.5">{subtitle}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      <div className={`p-6 bg-white ${bodyClassName}`}>{children}</div>
    </div>
  );
});

Card.displayName = 'Card';
