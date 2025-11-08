'use client';

import React from 'react';
import { tmdb } from '../lib/tmdb';

export default function MoviePoster({ movie }) {
  const [imgSrc, setImgSrc] = React.useState(
    movie.poster_path 
      ? tmdb.getImageUrl(movie.poster_path)
      : '/placeholder-movie.svg'
  );

  return (
    <img
      src={imgSrc}
      alt={movie.title}
      className="w-full rounded-lg shadow-2xl"
      onError={() => setImgSrc('/placeholder-movie.svg')}
    />
  );
}