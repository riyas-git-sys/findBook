import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md mx-4">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-4">
          Tailwind CSS Works! ✅
        </h1>
        <div className="space-y-4">
          <div className="flex justify-center space-x-2">
            <div className="w-6 h-6 bg-red-500 rounded-full"></div>
            <div className="w-6 h-6 bg-green-500 rounded-full"></div>
            <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
          </div>
          <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-200">
            Test Button
          </button>
          <p className="text-center text-gray-600 text-sm">
            If you see colors, rounded corners, and shadows, Tailwind is working!
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;