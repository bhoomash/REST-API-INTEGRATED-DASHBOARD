import React, { useState, useEffect, useTransition, useDeferredValue } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';

export const Search = React.memo(({
  placeholder = 'Search...',
  onSearch,
  debounceMs = 300,
  className = '',
}) => {
  const [term, setTerm] = useState('');
  const deferredTerm = useDeferredValue(term);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const handler = setTimeout(() => {
      startTransition(() => {
        if (onSearch) onSearch(deferredTerm);
      });
    }, debounceMs);

    return () => clearTimeout(handler);
  }, [deferredTerm, onSearch, debounceMs]);

  const handleClear = () => {
    setTerm('');
    if (onSearch) onSearch('');
  };

  return (
    <div className={`relative flex items-center min-w-[240px] ${className}`}>
      <FiSearch className={`absolute left-3 h-4 w-4 transition-colors ${isPending ? 'text-blue-600 animate-spin' : 'text-slate-400'}`} />
      <input
        type="text"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder={placeholder}
        className="w-full text-xs rounded-lg border border-slate-300 bg-white text-slate-900 font-medium placeholder-slate-400 pl-9 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-colors"
      />
      {term && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-2.5 p-0.5 rounded text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors"
        >
          <FiX className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
});

Search.displayName = 'Search';
