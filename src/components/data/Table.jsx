import React from 'react';
import { FiChevronUp, FiChevronDown } from 'react-icons/fi';
import { Skeleton } from '../common/Skeleton';
import { EmptyState } from '../common/EmptyState';

export const Table = React.memo(({
  columns = [],
  data = [],
  loading = false,
  sortBy,
  sortOrder,
  onSort,
  emptyTitle = 'No records found',
  emptyDescription = 'Try adjusting your filters or search query.',
}) => {
  return (
    <div className="w-full overflow-x-auto border border-slate-300 rounded-xl bg-white shadow-xs">
      <table className="w-full text-left border-collapse bg-white">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            {columns.map((col) => {
              const isSorted = sortBy === col.key;
              return (
                <th
                  key={col.key}
                  onClick={() => col.sortable && onSort && onSort(col.key)}
                  className={`px-6 py-3.5 text-xs font-extrabold text-slate-900 uppercase tracking-wider select-none ${
                    col.sortable ? 'cursor-pointer hover:bg-slate-100 hover:text-blue-600' : ''
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span>{col.title}</span>
                    {col.sortable && (
                      <span className="text-slate-700">
                        {isSorted ? (
                          sortOrder === 'asc' ? (
                            <FiChevronUp className="h-3.5 w-3.5 text-slate-900" />
                          ) : (
                            <FiChevronDown className="h-3.5 w-3.5 text-slate-900" />
                          )
                        ) : (
                          <div className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </span>
                    )}
                  </div>
                </th>
              );
            })}
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100 text-xs bg-white">
          {loading ? (
            Array.from({ length: 5 }).map((_, rIdx) => (
              <tr key={rIdx}>
                {columns.map((col, cIdx) => (
                  <td key={cIdx} className="px-6 py-4">
                    <Skeleton className="h-4 w-full" />
                  </td>
                ))}
              </tr>
            ))
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-6 py-8 text-center bg-white">
                <EmptyState title={emptyTitle} description={emptyDescription} />
              </td>
            </tr>
          ) : (
            data.map((row, rIdx) => (
              <tr key={row.id || rIdx} className="hover:bg-slate-50 transition-colors">
                {columns.map((col) => (
                  <td key={col.key} className="px-6 py-4 text-slate-900 font-semibold whitespace-nowrap">
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
});

Table.displayName = 'Table';
