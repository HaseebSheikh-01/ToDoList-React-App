import React from 'react';

const TestPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Frontend is Working! 🎉
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          The React application is running successfully.
        </p>
        <div className="space-y-4">
          <a 
            href="/login" 
            className="block bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700"
          >
            Go to Login
          </a>
          <a 
            href="/register" 
            className="block bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700"
          >
            Go to Register
          </a>
        </div>
      </div>
    </div>
  );
};

export default TestPage; 