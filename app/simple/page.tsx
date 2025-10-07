'use client';

import { useState } from 'react';

export default function SimplePage() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold mb-4">Simple Test Page</h1>
        <p className="mb-4">This page tests basic React functionality without complex dependencies.</p>
        <div className="space-y-4">
          <div>
            <p>Count: {count}</p>
            <button 
              onClick={() => setCount(count + 1)}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Increment
            </button>
          </div>
          <div>
            <p className="text-sm text-gray-600">
              If you can see this page and the button works, the basic Next.js setup is working.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
