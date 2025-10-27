import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative">
        <div className="w-12 h-12 rounded-full border-4 border-blue-200 border-t-blue-500 animate-spin"></div>
      </div>
      <p className="mt-4 text-gray-600 font-medium">Searching for books<span className="loading-dots"></span></p>
    </div>
  );
};

export default LoadingSpinner;