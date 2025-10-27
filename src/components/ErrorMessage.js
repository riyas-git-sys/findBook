import React from 'react';
import { AlertCircle } from 'lucide-react';

const ErrorMessage = ({ message }) => {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md w-full animate-fade-in">
        <div className="flex items-center space-x-3">
          <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0" />
          <div>
            <h3 className="text-red-800 font-semibold">Oops! Something went wrong</h3>
            <p className="text-red-600 text-sm mt-1">{message}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorMessage;