import React, { useId, useRef, useImperativeHandle, forwardRef } from 'react';

export const Select = React.memo(
  forwardRef(({
    label,
    options = [],
    error,
    id,
    className = '',
    required = false,
    ...props
  }, ref) => {
    const generatedId = useId();
    const selectId = id || generatedId;
    const internalRef = useRef(null);

    useImperativeHandle(ref, () => ({
      focus: () => internalRef.current?.focus(),
      blur: () => internalRef.current?.blur(),
      element: internalRef.current,
    }));

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={selectId} className="block text-xs font-extrabold text-slate-900 mb-1.5 uppercase tracking-wider">
            {label} {required && <span className="text-rose-600">*</span>}
          </label>
        )}
        <select
          ref={internalRef}
          id={selectId}
          className={`w-full text-sm rounded-lg border border-slate-300 bg-white text-slate-900 font-semibold px-3.5 py-2 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 ${
            error ? 'border-rose-600' : 'border-slate-300'
          } ${className}`}
          {...props}
        >
          {options.map((opt, idx) => {
            const value = typeof opt === 'object' ? opt.value : opt;
            const optLabel = typeof opt === 'object' ? opt.label : opt;
            return (
              <option key={idx} value={value}>
                {optLabel}
              </option>
            );
          })}
        </select>
        {error && <p className="mt-1 text-xs text-rose-600 font-bold">{error}</p>}
      </div>
    );
  })
);

Select.displayName = 'Select';
