'use client';

import { useRef, useState, useEffect } from 'react';
import MovieCard from './MovieCard';

export default function HorizontalMovieScroll({ title, movies, loading = false }) {
  const scrollContainerRef = useRef(null);
  const [showLeftButton, setShowLeftButton] = useState(false);
  const [showRightButton, setShowRightButton] = useState(true);

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = window.innerWidth < 768 ? 200 : 300;
      const container = scrollContainerRef.current;
      
      if (direction === 'left') {
        container.scrollLeft -= scrollAmount;
      } else {
        container.scrollLeft += scrollAmount;
      }

      setTimeout(updateButtonVisibility, 300);
    }
  };

  const updateButtonVisibility = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const { scrollLeft, scrollWidth, clientWidth } = container;
      
      setShowLeftButton(scrollLeft > 0);
      setShowRightButton(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    updateButtonVisibility();
    window.addEventListener('resize', updateButtonVisibility);
    return () => window.removeEventListener('resize', updateButtonVisibility);
  }, [movies]);

  const handleScroll = () => {
    updateButtonVisibility();
  };

  if (loading) {
    return (
      <section className="py-6 relative">
        <h2 className="text-xl font-bold text-white mb-4 px-4">{title}</h2>
        <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide px-4 no-scrollbar">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex-shrink-0 w-32 bg-black rounded-lg animate-pulse">
              <div className="w-full aspect-[2/3] bg-gray-700 rounded-t-lg"></div>
              <div className="p-2">
                <div className="h-3 bg-gray-700 rounded mb-1"></div>
                <div className="h-2 bg-gray-700 rounded w-3/4"></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (!movies || movies.length === 0) {
    return null;
  }

  return (
    <section className="py-1 relative">
      <h2 className="text-xl font-bold text-white mb-4 px-4">{title}</h2>
      
      {/* Scroll Buttons */}
      {showLeftButton && (
        <button
          onClick={() => scroll('left')}
          className="absolute left-1 top-1/2 transform -translate-y-1/2 z-10 bg-black hover:to-black text-white p-2 rounded-full shadow-lg transition-all duration-300 hover:scale-110 md:ml-2 scroll-button"
          aria-label="Scroll left"
        >
          <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}

      {showRightButton && (
        <button
          onClick={() => scroll('right')}
          className="absolute right-1 top-1/2 transform -translate-y-1/2 z-10 bg-black hover:bg-gray-700 text-white p-2 rounded-full shadow-lg transition-all duration-300 hover:scale-110 md:mr-2 scroll-button"
          aria-label="Scroll right"
        >
          <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}

      {/* Movies Container - SCROLLBAR COMPLETELY HIDDEN */}
      <div 
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide scroll-smooth px-4 no-scrollbar"
        style={{ 
          scrollBehavior: 'smooth',
          msOverflowStyle: 'none', // IE 10+
          scrollbarWidth: 'none'   // Firefox
        }}
      >
        {movies.map((movie) => (
          <div key={movie.id} className="flex-shrink-0 w-32 md:w-48 lg:w-64">
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </section>
  );
}