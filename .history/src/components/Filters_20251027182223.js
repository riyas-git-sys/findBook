import React from 'react';
import { Filter, X } from 'lucide-react';

const Filters = ({ 
  sortBy, 
  setSortBy, 
  yearRange, 
  setYearRange, 
  onReset,
  isVisible 
}) => {
  const hasActiveFilters = sortBy !== 'relevance' || yearRange.min || yearRange.max;

  if (!isVisible) return null;

  return (
    <div className="max-w-4xl mx-auto mb-6 bg-white rounded-lg shadow-sm border border-gray-200 p-4 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-800">Filters</h3>
        </div>
        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="flex items-center space-x-1 text-sm text-red-600 hover:text-red-700 
                     transition-colors duration-200"
          >
            <X className="w-4 h-4" />
            <span>Reset</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sort By
          </label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 
                     focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                     transition-all duration-200"
          >
            <option value="relevance">Relevance</option>
            <option value="title-asc">Title (A-Z)</option>
            <option value="title-desc">Title (Z-A)</option>
            <option value="year-asc">Year (Oldest First)</option>
            <option value="year-desc">Year (Newest First)</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Min Year
            </label>
            <input
              type="number"
              value={yearRange.min}
              onChange={(e) => setYearRange(prev => ({ ...prev, min: e.target.value }))}
              placeholder="1900"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 
                       focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                       transition-all duration-200"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Max Year
            </label>
            <input
              type="number"
              value={yearRange.max}
              onChange={(e) => setYearRange(prev => ({ ...prev, max: e.target.value }))}
              placeholder="2024"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 
                       focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                       transition-all duration-200"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Filters;