import React from 'react';
import { Calendar, User, BookOpen } from 'lucide-react';

const BookCard = ({ book }) => {
  const coverId = book.cover_i;
  const coverUrl = coverId 
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : null;

  const title = book.title;
  const author = book.author_name?.[0] || 'Unknown Author';
  const publishYear = book.first_publish_year;
  const subjects = book.subject?.slice(0, 3) || [];

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl 
                    transition-all duration-300 transform hover:-translate-y-1 
                    border border-gray-100 animate-fade-in">
      <div className="flex h-48">
        {coverUrl ? (
          <img 
            src={coverUrl} 
            alt={`Cover of ${title}`}
            className="w-32 h-full object-cover flex-shrink-0"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}
        <div className={`flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 
                       ${coverUrl ? 'w-32 flex-shrink-0' : 'w-full'} hidden`}>
          <BookOpen className="w-12 h-12 text-blue-400" />
        </div>
        
        <div className="flex-1 p-4 flex flex-col">
          <h3 className="font-serif text-lg font-semibold text-gray-800 line-clamp-2 mb-2">
            {title}
          </h3>
          
          <div className="space-y-2 flex-1">
            <div className="flex items-center space-x-2 text-gray-600">
              <User className="w-4 h-4 flex-shrink-0" />
              <span className="text-sm truncate">{author}</span>
            </div>
            
            {publishYear && (
              <div className="flex items-center space-x-2 text-gray-600">
                <Calendar className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm">{publishYear}</span>
              </div>
            )}
          </div>

          {subjects.length > 0 && (
            <div className="mt-3">
              <div className="flex flex-wrap gap-1">
                {subjects.map((subject, index) => (
                  <span 
                    key={index}
                    className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
                  >
                    {subject.length > 20 ? subject.substring(0, 20) + '...' : subject}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookCard;