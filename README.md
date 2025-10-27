# Book Finder

A React application that allows users to search for books using the Open Library API.

## Features

- Search books by title
- Display book covers, authors, and publication years
- Responsive design for desktop and mobile
- Error handling for network issues and empty results
- Clean and user-friendly interface

## Technology Stack

- React 18
- Functional components with hooks
- CSS3 with responsive design
- Open Library Search API

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm install
   ```

## API Usage
This app uses the Open Library Search API:
```text
https://openlibrary.org/search.json?title={bookTitle}
```

## Project Structure
```text
src/
  components/  
    SearchBar.js  
    BookList.js  
    BookCard.js  
    LoadingSpinner.js  
    ErrorMessage.js  
  App.js  
  App.css  
  index.js  
  index.css  
```

## Features Implemented

1. ✅ Search functionality

2. ✅ Book results with covers

3. ✅ Responsive design

4. ✅ Error handling

5. ✅ Loading states

6. ✅ Clean UI/UX

## Future Enhancements
1. Search by author

2. Advanced filters (publication year, language)

3. Book details modal

4. Favorite books feature

5. Pagination
