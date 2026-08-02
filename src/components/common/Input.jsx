import React, { useId, useRef, useImperativeHandle, forwardRef } from 'react';

export const Input = React.memo(
  forwardRef(({
    label,
    error,
    helperText,
    icon: Icon,
    type = 'text',
    id,
    className = '',
    required = false,
    ...props
  }, ref) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    const internalRef = useRef(null);

    useImperativeHandle(ref, () => ({
      focus: () => internalRef.current?.focus(),
      blur: () => internalRef.current?.blur(),
      select: () => internalRef.current?.select(),
      element: internalRef.current,
    }));

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="block text-xs font-extrabold text-slate-900 mb-1.5 uppercase tracking-wider">
            {label} {required && <span className="text-rose-600">*</span>}
          </label>
        )}
        <div className="relative rounded-lg shadow-xs">
          {Icon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
              <Icon className="h-4 w-4" />
            </div>
          )}
          <input
            ref={internalRef}
            id={inputId}
            type={type}
            className={`w-full text-sm rounded-lg border border-slate-300 bg-white text-slate-900 font-medium placeholder-slate-400 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 ${
              Icon ? 'pl-9' : 'px-3.5'
            } py-2 ${
              error
                ? 'border-rose-600 focus:border-rose-600 focus:ring-rose-600'
                : 'border-slate-300'
            } ${className}`}
            {...props}
          />
        </div>
        {error && <p className="mt-1 text-xs text-rose-600 font-bold">{error}</p>}
        {helperText && !error && <p className="mt-1 text-xs text-slate-500 font-medium">{helperText}</p>}
      </div>
    );
  })
);

Input.displayName = 'Input';
