import React from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

const Pagination = ({ 
  currentPage, 
  totalPages, 
  onPageChange, 
  totalResults,
  pageSize 
}) => {
  const maxVisiblePages = 5;
  
  // Calculate visible page range
  const getVisiblePages = () => {
    const half = Math.floor(maxVisiblePages / 2);
    let start = Math.max(currentPage - half, 1);
    let end = Math.min(start + maxVisiblePages - 1, totalPages);
    
    // Adjust start if we're near the end
    if (end - start + 1 < maxVisiblePages) {
      start = Math.max(end - maxVisiblePages + 1, 1);
    }
    
    const pages = [];
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  const visiblePages = getVisiblePages();
  const startResult = (currentPage - 1) * pageSize + 1;
  const endResult = Math.min(currentPage * pageSize, totalResults);

  if (totalPages <= 1) return null;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Results info */}
      <div className="text-sm text-gray-600">
        Showing <span className="font-semibold">{startResult.toLocaleString()}</span> -{' '}
        <span className="font-semibold">{endResult.toLocaleString()}</span> of{' '}
        <span className="font-semibold">{totalResults.toLocaleString()}</span> results
      </div>

      {/* Pagination controls */}
      <div className="flex items-center space-x-1">
        {/* First page */}
        <button
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="p-2 rounded-lg border border-gray-300 text-gray-600 
                   hover:bg-gray-50 hover:border-gray-400 disabled:opacity-50 
                   disabled:cursor-not-allowed disabled:hover:bg-white 
                   transition-all duration-200"
          aria-label="First page"
        >
          <ChevronsLeft className="w-4 h-4" />
        </button>

        {/* Previous page */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-2 rounded-lg border border-gray-300 text-gray-600 
                   hover:bg-gray-50 hover:border-gray-400 disabled:opacity-50 
                   disabled:cursor-not-allowed disabled:hover:bg-white 
                   transition-all duration-200"
          aria-label="Previous page"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Page numbers */}
        {visiblePages[0] > 1 && (
          <span className="px-3 py-2 text-gray-500">...</span>
        )}
        
        {visiblePages.map(page => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`px-3 py-2 rounded-lg border transition-all duration-200
                     ${currentPage === page
                       ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                       : 'border-gray-300 text-gray-600 hover:bg-gray-50 hover:border-gray-400'
                     }`}
            aria-label={`Page ${page}`}
            aria-current={currentPage === page ? 'page' : undefined}
          >
            {page}
          </button>
        ))}
        
        {visiblePages[visiblePages.length - 1] < totalPages && (
          <span className="px-3 py-2 text-gray-500">...</span>
        )}

        {/* Next page */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="p-2 rounded-lg border border-gray-300 text-gray-600 
                   hover:bg-gray-50 hover:border-gray-400 disabled:opacity-50 
                   disabled:cursor-not-allowed disabled:hover:bg-white 
                   transition-all duration-200"
          aria-label="Next page"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Last page */}
        <button
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          className="p-2 rounded-lg border border-gray-300 text-gray-600 
                   hover:bg-gray-50 hover:border-gray-400 disabled:opacity-50 
                   disabled:cursor-not-allowed disabled:hover:bg-white 
                   transition-all duration-200"
          aria-label="Last page"
        >
          <ChevronsRight className="w-4 h-4" />
        </button>
      </div>

      {/* Page size info */}
      <div className="text-sm text-gray-500">
        Page {currentPage} of {totalPages}
      </div>
    </div>
  );
};

export default Pagination;