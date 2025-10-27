// utils/api.js
const PROXY_URL = 'https://cors-anywhere.herokuapp.com/'; // or use your own proxy
const BASE_URL = 'https://openlibrary.org';

export const fetchBooks = async (query = 'subject:fiction', page = 1, limit = 20) => {
  try {
    // Option 1: Use CORS Anywhere proxy
    const response = await fetch(`${PROXY_URL}${BASE_URL}/search.json?q=${encodeURIComponent(query)}&limit=${limit}&page=${page}`);
    
    // Option 2: Use no-cors mode (but limited)
    // const response = await fetch(`${BASE_URL}/search.json?q=${encodeURIComponent(query)}&limit=${limit}&page=${page}`, {
    //   mode: 'no-cors'
    // });
    
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching books:', error);
    throw error;
  }
};