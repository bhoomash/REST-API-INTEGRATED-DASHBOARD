import React from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { Button } from '../common/Button';

export const Pagination = React.memo(({
  currentPage = 1,
  totalPages = 1,
  totalItems = 0,
  itemsPerPage = 10,
  onPageChange,
  onLimitChange,
}) => {
  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-3.5 bg-white border-t-2 border-black text-xs text-black font-semibold">
      {/* Information & Page Size Selector */}
      <div className="flex items-center gap-4">
        <span>
          Showing <span className="font-black text-black">{startItem}</span> to{' '}
          <span className="font-black text-black">{endItem}</span> of{' '}
          <span className="font-black text-black">{totalItems}</span> results
        </span>
        {onLimitChange && (
          <div className="flex items-center gap-1.5">
            <label htmlFor="pageSize" className="text-black font-bold">
              Per page:
            </label>
            <select
              id="pageSize"
              value={itemsPerPage}
              onChange={(e) => onLimitChange(Number(e.target.value))}
              className="text-xs bg-white border-2 border-black rounded px-2 py-1 text-black font-extrabold focus:outline-none focus:ring-1 focus:ring-black"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
          </div>
        )}
      </div>

      {/* Buttons */}
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          icon={FiChevronLeft}
        >
          Previous
        </Button>
        <span className="px-2 font-black text-black">
          Page {currentPage} of {totalPages || 1}
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          icon={FiChevronRight}
        >
          Next
        </Button>
      </div>
    </div>
  );
});

Pagination.displayName = 'Pagination';
