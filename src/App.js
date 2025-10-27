import React, { useState, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SearchBar from './components/SearchBar';
import BookGrid from './components/BookGrid';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import Filters from './components/Filters';
import Pagination from './components/Pagination';
import BookDetail from './components/BookDetail';
import useBookSearch from './hooks/useBookSearch';

function Home() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [searchTriggered, setSearchTriggered] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');
  const [yearRange, setYearRange] = useState({ min: '', max: '' });
  const [showFilters, setShowFilters] = useState(false);
  
  const pageSize = 20;
  const { books, loading, error, hasMore, totalResults } = useBookSearch(
    query, 
    page, 
    pageSize, 
    searchTriggered
  );

  // Calculate total pages
  const totalPages = Math.ceil(totalResults / pageSize);

  // Filter and sort books - APPLIES TO BOTH SEARCHED AND DEFAULT BOOKS
  const filteredAndSortedBooks = React.useMemo(() => {
    let filtered = books.filter(book => {
      const publishYear = book.first_publish_year;
      
      // Year range filter
      if (yearRange.min && publishYear && publishYear < parseInt(yearRange.min)) {
        return false;
      }
      if (yearRange.max && publishYear && publishYear > parseInt(yearRange.max)) {
        return false;
      }
      return true;
    });

    // Sort books
    switch (sortBy) {
      case 'title-asc':
        return filtered.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
      case 'title-desc':
        return filtered.sort((a, b) => (b.title || '').localeCompare(a.title || ''));
      case 'year-asc':
        return filtered.sort((a, b) => (a.first_publish_year || 0) - (b.first_publish_year || 0));
      case 'year-desc':
        return filtered.sort((a, b) => (b.first_publish_year || 0) - (a.first_publish_year || 0));
      default:
        return filtered; // Relevance - no sorting
    }
  }, [books, sortBy, yearRange]);

  const handleSearch = useCallback(() => {
    setPage(1);
    setSearchTriggered(true);
  }, []);

  const handleFilterToggle = useCallback(() => {
    setShowFilters(prev => !prev);
  }, []);

  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setQuery('');
    setPage(1);
    setSearchTriggered(false);
    setSortBy('relevance');
    setYearRange({ min: '', max: '' });
    setShowFilters(false);
  };

  const showDefaultBooks = !searchTriggered && !query && !loading && !error;
  const hasActiveFilters = sortBy !== 'relevance' || yearRange.min || yearRange.max;
  
  // Always use filtered books for display
  const displayBooks = filteredAndSortedBooks;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="container mx-auto px-4 py-8">
        <SearchBar 
          query={query} 
          setQuery={setQuery} 
          loading={loading} 
          onSearch={handleSearch}
          onFilterToggle={handleFilterToggle}
        />
        
        {/* Show filters when toggled OR when there are active filters OR when search is active */}
        {(showFilters || hasActiveFilters || searchTriggered || query) && (
          <Filters
            sortBy={sortBy}
            setSortBy={setSortBy}
            yearRange={yearRange}
            setYearRange={setYearRange}
            onReset={handleReset}
            isVisible={showFilters || hasActiveFilters || searchTriggered || query}
          />
        )}
        
        <main className="mt-8">
          {error && <ErrorMessage message={error} />}
          {loading && page === 1 && <LoadingSpinner />}
          
          {/* Results info - shows for both searched and filtered default books */}
          {!loading && (searchTriggered || query || hasActiveFilters) && (
            <div className="mb-6 text-center animate-fade-in">
              <p className="text-gray-600 text-lg">
                {searchTriggered || query ? (
                  <>
                    Found {totalResults.toLocaleString()} result{totalResults !== 1 ? 's' : ''} 
                    {query && ` for "${query}"`}
                  </>
                ) : (
                  <>
                    Showing {displayBooks.length} book{displayBooks.length !== 1 ? 's' : ''}
                    {hasActiveFilters && ' (filtered)'}
                  </>
                )}
              </p>
              {filteredAndSortedBooks.length !== books.length && (
                <p className="text-sm text-gray-500 mt-1">
                  {books.length} total books • {filteredAndSortedBooks.length} after filtering
                </p>
              )}
            </div>
          )}

          {!loading && !error && (
            <BookGrid books={displayBooks} />
          )}

          {/* Pagination */}
          {totalPages > 1 && !loading && (searchTriggered || query) && (
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              totalResults={totalResults}
              pageSize={pageSize}
            />
          )}

          {/* Load More for default books with filters */}
          {hasMore && !loading && displayBooks.length > 0 && (
            <div className="text-center mt-8">
              <button
                onClick={() => setPage(prev => prev + 1)}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 
                         transition-all duration-200 transform hover:scale-105 
                         focus:ring-2 focus:ring-blue-500 focus:outline-none
                         shadow-sm hover:shadow-md"
              >
                Load More Books
              </button>
            </div>
          )}

          {loading && page > 1 && (
            <div className="text-center mt-4">
              <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="text-gray-600 mt-2">Loading more books...</p>
            </div>
          )}
        </main>

        {showDefaultBooks && !hasActiveFilters && displayBooks.length === 0 && (
          <div className="text-center py-16 animate-fade-in">
            <div className="max-w-2xl mx-auto">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-serif font-semibold text-gray-800 mb-4">
                Popular Fiction Books
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                Start typing to search or browse popular books below
              </p>
            </div>
          </div>
        )}

        {!loading && !error && displayBooks.length === 0 && (searchTriggered || query || hasActiveFilters) && (
          <div className="text-center py-12 animate-fade-in">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No books found</h3>
              <p className="text-gray-500">
                {hasActiveFilters 
                  ? "Try adjusting your filters" 
                  : "Try adjusting your search or filters"
                }
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book/:id" element={<BookDetail />} />
      </Routes>
    </Router>
  );
}

export default App;