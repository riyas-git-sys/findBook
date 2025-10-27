import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Tailwind CSS is Working! 🎉
        </h1>
        
        <div className="space-y-4">
          <div className="flex justify-center space-x-4">
            <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center text-white font-bold">R</div>
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-white font-bold">G</div>
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold">B</div>
          </div>
          
          <div className="bg-gray-100 p-4 rounded-lg">
            <p className="text-gray-700 text-center">
              If you see colors, rounded corners, shadows, and gradients, 
              then Tailwind CSS is properly configured!
            </p>
          </div>
          
          <button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold py-3 px-4 rounded-lg hover:from-blue-600 hover:to-purple-700 transition duration-300 transform hover:scale-105">
            Test Button
          </button>
          
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="bg-yellow-100 border-l-4 border-yellow-500 p-3 rounded">
              <p className="text-yellow-700 text-sm">Responsive</p>
            </div>
            <div className="bg-green-100 border-l-4 border-green-500 p-3 rounded">
              <p className="text-green-700 text-sm">Styled</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;