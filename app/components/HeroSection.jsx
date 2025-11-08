'use client';

import { useState, useEffect } from 'react';
import { tmdb } from '../lib/tmdb';
import { useRouter } from 'next/navigation';

export default function ModernHeroSection({ movies = [] }) {
  const [currentMovieIndex, setCurrentMovieIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const router = useRouter();

  // Check screen size
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Filter movies with backdrop images
  const moviesWithBackdrop = movies.filter(movie => 
    movie && movie.backdrop_path && movie.title
  );

  // Auto-slide functionality
  useEffect(() => {
    if (moviesWithBackdrop.length <= 1) return;

    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentMovieIndex((prev) => (prev + 1) % moviesWithBackdrop.length);
        setIsTransitioning(false);
      }, 500);
    }, 6000);

    return () => clearInterval(interval);
  }, [moviesWithBackdrop.length]);

  if (moviesWithBackdrop.length === 0) {
    return (
      <section className="relative h-96 bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-4xl font-bold mb-4">Welcome to CineVerse</h1>
          <p className="text-gray-400">Discover amazing movies</p>
        </div>
      </section>
    );
  }

  const currentMovie = moviesWithBackdrop[currentMovieIndex];

  const handleMovieClick = () => {
    router.push(`/movie/${currentMovie.id}`);
  };

  const handleMoreInfo = () => {
    router.push(`/movie/${currentMovie.id}`);
  };

  const goToSlide = (index) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentMovieIndex(index);
      setIsTransitioning(false);
    }, 500);
  };

  const nextSlide = () => {
    goToSlide((currentMovieIndex + 1) % moviesWithBackdrop.length);
  };

  const prevSlide = () => {
    goToSlide(currentMovieIndex === 0 ? moviesWithBackdrop.length - 1 : currentMovieIndex - 1);
  };

  // Truncate overview to 2 lines
  const truncateOverview = (text, maxLength = 150) => {
    if (!text) return 'Experience this incredible cinematic journey...';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <section className={`relative ${isMobile ? 'h-[60vh]' : 'h-screen'} overflow-hidden`}>
      {/* Background Image with Parallax Effect */}
      <div 
        className={`absolute inset-0 bg-cover bg-center ${isMobile ? '' : 'bg-fixed'} transition-all duration-1000 transform ${
          isTransitioning ? 'scale-110 opacity-30' : 'scale-100 opacity-100'
        }`}
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.8)), url(${tmdb.getImageUrl(
            currentMovie.backdrop_path, 
            isMobile ? 'w780' : 'w1920'
          )})`,
          backgroundPosition: isMobile ? 'center top' : 'center'
        }}
      />
      
      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60"></div>

      {/* Content Container */}
      <div className={`relative h-full flex ${isMobile ? 'items-end pb-8' : 'items-center'}`}>
        <div className="container mx-auto px-4 lg:px-8">
          
          {/* Mobile Layout - Single Column */}
          {isMobile ? (
            <div className="text-white space-y-4">
              {/* Movie Title - Mobile */}
              <h1 className={`text-2xl md:text-3xl font-black leading-tight transition-all duration-700 ${
                isTransitioning ? 'translate-y-8 opacity-0' : 'translate-y-0 opacity-100'
              }`}>
                {currentMovie.title}
              </h1>

              {/* Movie Stats - Mobile Compact */}
              <div className={`flex flex-wrap items-center gap-2 transition-all duration-700 delay-100 ${
                isTransitioning ? 'translate-y-8 opacity-0' : 'translate-y-0 opacity-100'
              }`}>
                {currentMovie.vote_average > 0 && (
                  <div className="flex items-center space-x-1 bg-white/10 backdrop-blur-md px-2 py-1 rounded-lg border border-white/20">
                    <span className="text-yellow-400 font-bold text-sm">⭐</span>
                    <span className="font-semibold text-sm">{currentMovie.vote_average.toFixed(1)}</span>
                  </div>
                )}
                
                <div className="flex items-center space-x-1 bg-white/10 backdrop-blur-md px-2 py-1 rounded-lg border border-white/20">
                  <span className="font-semibold text-sm">
                    {currentMovie.release_date ? new Date(currentMovie.release_date).getFullYear() : 'Soon'}
                  </span>
                </div>

                {currentMovie.runtime > 0 && (
                  <div className="flex items-center space-x-1 bg-white/10 backdrop-blur-md px-2 py-1 rounded-lg border border-white/20">
                    <span className="font-semibold text-sm">
                      {Math.floor(currentMovie.runtime / 60)}h {currentMovie.runtime % 60}m
                    </span>
                  </div>
                )}
              </div>

              {/* Overview - Mobile 2 lines */}
              <div className={`transition-all duration-700 delay-200 ${
                isTransitioning ? 'translate-y-8 opacity-0' : 'translate-y-0 opacity-100'
              }`}>
                <p className="text-sm text-gray-200 leading-relaxed line-clamp-2">
                  {truncateOverview(currentMovie.overview, 120)}
                </p>
              </div>

              {/* Action Buttons - Mobile Single Row */}
              <div className={`flex gap-3 transition-all duration-700 delay-300 ${
                isTransitioning ? 'translate-y-8 opacity-0' : 'translate-y-0 opacity-100'
              }`}>
                <button
                  onClick={handleMovieClick}
                  className="flex-1 group bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <svg className="w-4 h-4 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                  <span>Watch Now</span>
                </button>

                <button 
                  onClick={handleMoreInfo}
                  className="flex-1 group bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-300 transform hover:scale-105 border border-white/20 flex items-center justify-center space-x-2"
                >
                  <svg className="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>More Info</span>
                </button>
              </div>
            </div>
          ) : (
            /* Desktop Layout - Two Columns */
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              
              {/* Left Side - Movie Info */}
              <div className="text-white space-y-6 lg:space-y-8">
                {/* Movie Title */}
                <h1 className={`text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight transition-all duration-700 ${
                  isTransitioning ? 'translate-y-8 opacity-0' : 'translate-y-0 opacity-100'
                }`}>
                  {currentMovie.title}
                </h1>

                {/* Movie Stats */}
                <div className="flex flex-wrap items-center gap-4">
                  {currentMovie.vote_average > 0 && (
                    <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg border border-white/20">
                      <span className="text-yellow-400 font-bold">⭐</span>
                      <span className="font-semibold">{currentMovie.vote_average.toFixed(1)}/10</span>
                    </div>
                  )}
                  
                  <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg border border-white/20">
                    <span className="font-semibold">
                      {currentMovie.release_date ? new Date(currentMovie.release_date).getFullYear() : 'Coming Soon'}
                    </span>
                  </div>

                  {currentMovie.runtime > 0 && (
                    <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg border border-white/20">
                      <span className="font-semibold">
                        {Math.floor(currentMovie.runtime / 60)}h {currentMovie.runtime % 60}m
                      </span>
                    </div>
                  )}
                </div>

                {/* Overview - Max 2 lines */}
                <div className={`transition-all duration-700 delay-200 ${
                  isTransitioning ? 'translate-y-8 opacity-0' : 'translate-y-0 opacity-100'
                }`}>
                  <p className="text-lg md:text-xl lg:text-2xl text-gray-200 leading-relaxed max-w-2xl line-clamp-2">
                    {truncateOverview(currentMovie.overview)}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-300 ${
                  isTransitioning ? 'translate-y-8 opacity-0' : 'translate-y-0 opacity-100'
                }`}>
                  <button
                    onClick={handleMovieClick}
                    className="group bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-red-500/30 flex items-center justify-center space-x-3"
                  >
                    <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                    <span>Watch Now</span>
                  </button>

                  <button 
                    onClick={handleMoreInfo}
                    className="group bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 border border-white/20 flex items-center justify-center space-x-3"
                  >
                    <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>More Info</span>
                  </button>
                </div>
              </div>

              {/* Right Side - Movie Poster */}
              <div className={`hidden lg:flex justify-center transition-all duration-700 delay-400 ${
                isTransitioning ? 'translate-x-8 opacity-0' : 'translate-x-0 opacity-100'
              }`}>
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gradient-to-r from-red-600 to-purple-600 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition duration-300"></div>
                  <img
                    src={tmdb.getImageUrl(currentMovie.poster_path, 'w500')}
                    alt={currentMovie.title}
                    className="relative w-80 h-[28rem] object-cover rounded-xl shadow-2xl transform group-hover:scale-105 transition duration-300"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Controls */}
      <div className={`absolute ${isMobile ? 'bottom-4' : 'bottom-8'} left-1/2 transform -translate-x-1/2 flex space-x-3`}>
        {moviesWithBackdrop.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`${isMobile ? 'w-2 h-2' : 'w-3 h-3'} rounded-full transition-all duration-300 ${
              index === currentMovieIndex 
                ? 'bg-red-600 w-6' 
                : 'bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>

      {/* Navigation Arrows - Desktop Only */}
      {!isMobile && moviesWithBackdrop.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-4 lg:left-8 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 backdrop-blur-md text-white p-4 rounded-full transition-all duration-300 hover:scale-110 border border-white/20"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-4 lg:right-8 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 backdrop-blur-md text-white p-4 rounded-full transition-all duration-300 hover:scale-110 border border-white/20"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}

      {/* Scroll Indicator - Desktop Only */}
      {!isMobile && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      )}
    </section>
  );
}