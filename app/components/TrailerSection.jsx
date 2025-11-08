'use client';

import React from 'react';
import TrailerPlayer from './TrailerPlayer';

export default function TrailerSection({ movieId }) {
  const [showTrailer, setShowTrailer] = React.useState(false);

  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-white">Trailer</h2>
        <button
          onClick={() => setShowTrailer(!showTrailer)}
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition duration-200 flex items-center space-x-2"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
          </svg>
          <span>{showTrailer ? 'Hide Trailer' : 'Watch Trailer'}</span>
        </button>
      </div>

      {showTrailer && <TrailerPlayer movieId={movieId} />}
    </div>
  );
}