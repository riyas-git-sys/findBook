import { useState, useEffect } from 'react';

const useBookSearch = (query) => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query.trim()) {
      setBooks([]);
      return;
    }

    const searchBooks = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const response = await fetch(
          `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=20`
        );
        
        if (!response.ok) {
          throw new Error('Failed to fetch books');
        }
        
        const data = await response.json();
        setBooks(data.docs || []);
      } catch (err) {
        setError(err.message);
        setBooks([]);
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(searchBooks, 500);
    return () => clearTimeout(timeoutId);
  }, [query]);

  return { books, loading, error };
};

export default useBookSearch;