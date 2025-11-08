'use client';

import React from 'react';
import { tmdb } from '../lib/tmdb';

export default function TrailerPlayer({ movieId }) {
  const [trailer, setTrailer] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    const fetchTrailer = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const data = await tmdb.getMovieVideos(movieId);
        
        // Find trailer (prefer official trailer, then any trailer)
        const trailerData = data.results?.find(
          video => video.type === 'Trailer' && video.site === 'YouTube'
        ) || data.results?.[0];
        
        setTrailer(trailerData);
      } catch (err) {
        console.error('Error fetching trailer:', err);
        setError('Failed to load trailer. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    if (movieId) {
      fetchTrailer();
    }
  }, [movieId]);

  if (loading) {
    return (
      <div className="w-full h-64 bg-gray-700 rounded-lg flex items-center justify-center">
        <div className="text-white flex items-center space-x-2">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-red-600"></div>
          <span>Loading trailer...</span>
        </div>
      </div>
    );
  }

  if (error || !trailer) {
    return (
      <div className="w-full h-64 bg-gray-700 rounded-lg flex flex-col items-center justify-center text-white p-4 text-center">
        <svg className="w-12 h-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-lg font-semibold mb-2">No trailer available</p>
        <p className="text-gray-300">Trailer cannot be loaded at the moment</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="relative aspect-w-16 aspect-h-9 bg-black rounded-lg overflow-hidden">
        <iframe
          src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
          title={trailer.name}
          className="w-full h-64 md:h-96"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <p className="mt-3 text-sm text-gray-300 font-medium">{trailer.name}</p>
      {trailer.type && (
        <p className="text-xs text-gray-400 capitalize">{trailer.type}</p>
      )}
    </div>
  );
}