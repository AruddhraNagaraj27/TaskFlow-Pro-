// src/components/Pagination.jsx
import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const Pagination = ({ pagination, onPageChange }) => {
  const { page, pages } = pagination;

  const getPageNumbers = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (let i = Math.max(2, page - delta); i <= Math.min(pages - 1, page + delta); i++) {
      range.push(i);
    }

    if (pages <= 1) return [];
    if (pages <= 5) {
      for (let i = 1; i <= pages; i++) range.push(i);
      return range.sort((a, b) => a - b);
    }

    if (page > delta + 1) rangeWithDots.push(1, '...');
    rangeWithDots.push(...range);
    if (page < pages - delta) rangeWithDots.push('...', pages);
    else rangeWithDots.push(pages);

    return rangeWithDots;
  };

  if (pages <= 1) return null;

  return (
    <div className="flex justify-center items-center gap-2 mt-8">
      <button
        onClick={() => onPageChange(Math.max(1, page - 1))}
        disabled={page === 1}
        className="p-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {getPageNumbers().map((pageNum, index) => (
        <button
          key={index}
          onClick={() => typeof pageNum === 'number' && onPageChange(pageNum)}
          disabled={pageNum === '...'}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            pageNum === page
              ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white'
              : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
          } ${pageNum === '...' ? 'cursor-default' : 'hover:border-blue-500'}`}
        >
          {pageNum}
        </button>
      ))}

      <button
        onClick={() => onPageChange(Math.min(pages, page + 1))}
        disabled={page === pages}
        className="p-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
};
