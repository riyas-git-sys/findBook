import React, { useRef } from 'react';
import { Search, BookOpen, Filter } from 'lucide-react';

const SearchBar = ({ query, setQuery, loading, onSearch, onFilterToggle }) => {
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputRef.current) {
      inputRef.current.blur();
    }
    onSearch();
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto animate-slide-up">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-serif font-bold text-gray-800 mb-2">Hello <span className='text-violet-800'>Alex!</span> Welcome to</h1>
        <div className="flex items-center justify-center space-x-3 mb-4">
          <BookOpen className="w-8 h-8 text-blue-600" />
          <h1 className="text-4xl font-serif font-bold text-gray-800">BookFinder</h1>
        </div>
        <p className="text-gray-600 text-lg">Discover your next favorite book</p>
      </div>

      <div className="flex gap-3">
        {/* Search Input */}
        <form onSubmit={handleSubmit} className="flex-1 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Search for books by title, author, or subject..."
            className="block w-full pl-10 pr-4 py-4 border border-gray-300 rounded-2xl 
                     focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
                     shadow-sm transition-all duration-200
                     placeholder-gray-400 text-gray-900 text-lg
                     hover:border-gray-400"
            disabled={loading}
          />
          {loading && (
            <div className="absolute inset-y-0 right-3 flex items-center">
              <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}
        </form>

        {/* Search Button */}
        <button
          onClick={handleSubmit}
          disabled={loading || !query.trim()}
          className="px-6 py-4 bg-blue-600 text-white rounded-2xl
                   hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:outline-none
                   transition-all duration-200 disabled:bg-blue-400 disabled:cursor-not-allowed
                   flex items-center space-x-2 group"
        >
          <Search className="h-5 w-5 group-hover:scale-110 transition-transform" />
          <span className="font-medium">Search</span>
        </button>

        {/* Filter Toggle Button */}
        <button
          onClick={onFilterToggle}
          className="px-6 py-4 bg-gray-600 text-white rounded-2xl
                   hover:bg-gray-700 focus:ring-2 focus:ring-gray-500 focus:outline-none
                   transition-all duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed
                   flex items-center space-x-2 group"
          title="Show filters"
        >
          <Filter className="h-5 w-5 group-hover:scale-110 transition-transform" />
          <span className="font-medium">Filters</span>
        </button>
      </div>
    </div>
  );
};

export default SearchBar;