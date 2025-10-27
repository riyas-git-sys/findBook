import { useState, useEffect } from 'react';

const useBookSearch = (query, page = 1, pageSize = 20, searchTriggered = false) => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(false);
  const [totalResults, setTotalResults] = useState(0);

  useEffect(() => {
    const searchBooks = async () => {
      setLoading(true);
      setError(null);
      
      try {
        let url;
        if (!query.trim() && !searchTriggered) {
          // Show popular books when no search is performed
          url = `https://openlibrary.org/search.json?q=subject:fiction&limit=${pageSize}&page=${page}`;
        } else {
          // Perform search with query
          url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=${pageSize}&page=${page}`;
        }
        
        const response = await fetch(url);
        
        if (!response.ok) {
          throw new Error('Failed to fetch books');
        }
        
        const data = await response.json();
        
        if (page === 1) {
          setBooks(data.docs || []);
        } else {
          setBooks(prevBooks => [...prevBooks, ...(data.docs || [])]);
        }
        
        setTotalResults(data.numFound || 0);
        setHasMore(data.docs && data.docs.length === pageSize);
      } catch (err) {
        setError(err.message);
        if (page === 1) {
          setBooks([]);
        }
      } finally {
        setLoading(false);
      }
    };

    // Only search if we have a query or we're showing default books
    if (query.trim() || !searchTriggered) {
      const timeoutId = setTimeout(searchBooks, 500);
      return () => clearTimeout(timeoutId);
    } else {
      setBooks([]);
      setTotalResults(0);
      setHasMore(false);
    }
  }, [query, page, pageSize, searchTriggered]);

  return { books, loading, error, hasMore, totalResults };
};

export default useBookSearch;