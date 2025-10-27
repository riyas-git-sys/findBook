import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, User, BookOpen, Languages, FileText, Star } from 'lucide-react';

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBookDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch book details
        const response = await fetch(`https://openlibrary.org/works/${id}.json`);
        if (!response.ok) {
          throw new Error('Book not found');
        }
        
        const bookData = await response.json();
        setBook(bookData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchBookDetails();
    }
  }, [id]);

  const handleBack = () => {
    navigate(-1);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading book details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
            <h3 className="text-red-800 font-semibold mb-2">Book Not Found</h3>
            <p className="text-red-600 mb-4">{error}</p>
            <button
              onClick={handleBack}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!book) {
    return null;
  }

  const coverId = book.covers?.[0];
  const coverUrl = coverId 
    ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`
    : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <button
          onClick={handleBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 
                   mb-6 transition-colors duration-200 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Search</span>
        </button>

        {/* Book Details */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-fade-in">
          <div className="md:flex">
            {/* Book Cover */}
            <div className="md:w-1/3 p-8 bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
              {coverUrl ? (
                <img
                  src={coverUrl}
                  alt={`Cover of ${book.title}`}
                  className="w-64 h-80 object-cover rounded-lg shadow-lg"
                />
              ) : (
                <div className="w-64 h-80 bg-white rounded-lg shadow-lg flex items-center justify-center">
                  <BookOpen className="w-16 h-16 text-blue-400" />
                </div>
              )}
            </div>

            {/* Book Info */}
            <div className="md:w-2/3 p-8">
              <h1 className="text-3xl font-serif font-bold text-gray-800 mb-4">
                {book.title}
              </h1>

              <div className="space-y-4 mb-6">
                {book.description && (
                  <div>
                    <h3 className="flex items-center space-x-2 text-lg font-semibold text-gray-700 mb-2">
                      <FileText className="w-5 h-5" />
                      <span>Description</span>
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {typeof book.description === 'string' 
                        ? book.description 
                        : book.description.value || 'No description available'
                      }
                    </p>
                  </div>
                )}

                {book.first_publish_date && (
                  <div className="flex items-center space-x-4 text-gray-600">
                    <Calendar className="w-5 h-5" />
                    <span>First published: {book.first_publish_date}</span>
                  </div>
                )}

                {book.subjects && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">Subjects</h3>
                    <div className="flex flex-wrap gap-2">
                      {book.subjects.slice(0, 10).map((subject, index) => (
                        <span
                          key={index}
                          className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full"
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Book Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  {book.authors && (
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-gray-500" />
                      <span><strong>Authors:</strong> {book.authors.map(a => a.author.key).join(', ')}</span>
                    </div>
                  )}
                  
                  {book.languages && (
                    <div className="flex items-center space-x-2">
                      <Languages className="w-4 h-4 text-gray-500" />
                      <span><strong>Languages:</strong> {book.languages.map(l => l.key).join(', ')}</span>
                    </div>
                  )}
                  
                  {book.subject_places && (
                    <div>
                      <strong>Places:</strong> {book.subject_places.join(', ')}
                    </div>
                  )}
                  
                  {book.subject_people && (
                    <div>
                      <strong>People:</strong> {book.subject_people.slice(0, 5).join(', ')}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;