import React from 'react';
import { Search, BookOpen } from 'lucide-react';

const SearchBar = ({ query, setQuery, loading }) => {
  return (
    <div className="w-full max-w-2xl mx-auto animate-slide-up">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <BookOpen className="w-8 h-8 text-blue-600" />
          <h1 className="text-4xl font-serif font-bold text-gray-800">BookFinder</h1>
        </div>
        <p className="text-gray-600 text-lg">Discover your next favorite book</p>
      </div>

      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for books by title, author, or subject..."
          className="block w-full pl-10 pr-4 py-4 border border-gray-300 rounded-2xl 
                   focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
                   shadow-sm transition-all duration-200
                   placeholder-gray-400 text-gray-900 text-lg
                   hover:border-gray-400"
          disabled={loading}
        />
        {loading && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBar;