import React from 'react';
import { FiInbox } from 'react-icons/fi';

export const EmptyState = React.memo(({
  title = 'No Data Available',
  description = 'There are no items matching your criteria at this time.',
  icon: Icon = FiInbox,
  action,
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center border border-dashed border-slate-300 rounded-xl bg-white">
      <div className="p-3 bg-slate-50 rounded-full text-slate-700 shadow-xs border border-slate-200 mb-3">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-base font-extrabold text-slate-900 mb-1">{title}</h3>
      <p className="text-xs text-slate-500 font-medium max-w-sm mb-4 leading-relaxed">{description}</p>
      {action}
    </div>
  );
});

EmptyState.displayName = 'EmptyState';
