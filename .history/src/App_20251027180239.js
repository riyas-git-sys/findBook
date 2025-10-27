import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import BookGrid from './components/BookGrid';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import useBookSearch from './hooks/useBookSearch';

function App() {
  const [query, setQuery] = useState('');
  const { books, loading, error } = useBookSearch(query);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="container mx-auto px-4 py-8">
        <SearchBar query={query} setQuery={setQuery} loading={loading} />
        
        <main className="mt-8">
          {error && <ErrorMessage message={error} />}
          {loading && <LoadingSpinner />}
          {!loading && !error && (
            <>
              {query && (
                <div className="mb-6 text-center animate-fade-in">
                  <p className="text-gray-600">
                    Found {books.length} result{books.length !== 1 ? 's' : ''} for "{query}"
                  </p>
                </div>
              )}
              <BookGrid books={books} />
            </>
          )}
        </main>

        {!query && !loading && !error && (
          <div className="text-center py-16 animate-fade-in">
            <div className="max-w-2xl mx-auto">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-serif font-semibold text-gray-800 mb-4">
                Start Your Literary Journey
              </h2>
              <p className="text-gray-600 text-lg">
                Search for books by title, author, or subject to discover your next great read.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;