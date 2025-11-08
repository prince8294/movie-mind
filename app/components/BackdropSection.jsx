'use client';

import { tmdb } from '../lib/tmdb';
import { useState } from 'react';

export default function BackdropSection({ movie }) {
  const [backdropSrc, setBackdropSrc] = useState(
    movie.backdrop_path 
      ? tmdb.getImageUrl(movie.backdrop_path, 'w1280')
      : '/placeholder-backdrop.jpg'
  );

  return (
    <div 
      className="h-96 bg-cover bg-center relative"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url(${backdropSrc})`
      }}
    >
      <div className="container mx-auto px-4 h-full flex items-end pb-8">
        <div className="text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            {movie.title || "Movie Information"}
          </h1>
          <div className="flex items-center space-x-4 flex-wrap gap-2">
            {movie.vote_average > 0 && (
              <span className="bg-yellow-500 text-black px-3 py-1 rounded-full font-bold">
                ⭐ {movie.vote_average?.toFixed(1)}
              </span>
            )}
            <span>{movie.release_date ? new Date(movie.release_date).getFullYear() : 'TBA'}</span>
            {movie.runtime && (
              <span>{Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}