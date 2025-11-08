'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { tmdb } from '../lib/tmdb';

export default function MovieCard({ movie }) {
  const [imgSrc, setImgSrc] = useState('/placeholder-movie.jpg');
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // Image source ko useEffect mein set karo
  useEffect(() => {
    if (movie?.poster_path) {
      const imageUrl = tmdb.getImageUrl(movie.poster_path, 'w342'); // Mobile ke liye smaller image
      setImgSrc(imageUrl);
    } else {
      setImgSrc('/placeholder-movie.jpg');
      setImageError(true);
    }
  }, [movie?.poster_path]);

  const handleImageError = () => {
    setImageError(true);
    setImgSrc('/placeholder-movie.jpg');
    setImageLoaded(true);
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
    setImageError(false);
  };

  const handleClick = (e) => {
    e.preventDefault();
    if (!movie || !movie.id) return;
    
    setIsLoading(true);
    
    setTimeout(() => {
      router.push(`/movie/${movie.id}`);
    }, 100);
  };

  // Agar movie data nahi hai ya poster_path nahi hai to card hi na show karein
  if (!movie || !movie.id || !movie.poster_path) {
    return null;
  }

  // Get language name
  const languageName = tmdb.getLanguageName(movie.original_language);

  return (
    <div className="block w-full">
      <div 
        onClick={handleClick}
        className="bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group border border-gray-700 relative"
      >
        {/* Loading overlay */}
        {isLoading && (
          <div className="absolute inset-0 bg-gray-900 bg-opacity-80 z-20 flex items-center justify-center rounded-xl">
            <div className="text-center">
              <div className="w-6 h-6 border-2 border-red-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
              <p className="text-white text-xs">Loading...</p>
            </div>
          </div>
        )}
        
        <div className="relative overflow-hidden bg-gray-700 aspect-[2/3]"> {/* Fixed aspect ratio for mobile */}
          {/* Loading skeleton */}
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 bg-gray-600 animate-pulse z-10 flex items-center justify-center rounded-t-xl">
              <div className="text-gray-400 text-xs">Loading...</div>
            </div>
          )}
          
          {/* Image */}
          {movie.poster_path && (
            <img
              src={imgSrc}
              alt={movie.title || 'Movie'}
              className={`w-full h-full object-cover group-hover:scale-105 transition duration-300 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onError={handleImageError}
              onLoad={handleImageLoad}
              loading="lazy"
            />
          )}
          
          <div className="absolute inset-0 bg-opacity-0 group-hover:bg-opacity-20 transition duration-300"></div>
          
          {/* Language Badge - Top Left */}
          {/* {languageName && languageName !== 'English' && (
            <div className="absolute top-2 left-2 bg-blue-600 text-white px-1.5 py-0.5 rounded-full text-[10px] font-bold backdrop-blur-sm">
              {languageName}
            </div>
          )} */}
          
          {/* Rating - Top Right */}
          {movie.vote_average > 0 && (
            <div className="absolute top-2 right-2 bg-yellow-500 text-black px-1.5 py-0.5 rounded-full text-[10px] font-bold backdrop-blur-sm flex items-center">
              ⭐ {movie.vote_average?.toFixed(1)}
            </div>
          )}
          
          {/* Watch trailer hint - Bottom */}
          <div className="absolute bottom-2 left-2 bg-red-600 text-white px-2 py-1 rounded-full text-[10px] font-semibold opacity-0 group-hover:opacity-100 transition duration-300 transform translate-y-1 group-hover:translate-y-0">
            Watch →
          </div>
        </div>
        
       
      </div>
    </div>
  );
}