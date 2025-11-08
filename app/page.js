'use client';

import { useState, useEffect } from 'react';
import { tmdb } from './lib/tmdb';
import MovieCard from './components/MovieCard';
import HorizontalMovieScroll from './components/HorizontalMovieScroll';
import ModernHeroSection from './components/HeroSection';
import ShowMoreButton from './components/ShowMoreButton';

// Categories configuration
const CATEGORIES_CONFIG = [
  { key: 'trending', title: ' Trending Now', fetchFn: tmdb.getTrendingMovies, icon: '🔥' },
  { key: 'upcoming', title: ' Coming Soon', fetchFn: tmdb.getUpcomingMovies, icon: '🎬' },
  { key: 'bollywood', title: ' Bollywood Hits', fetchFn: tmdb.getBollywoodMovies, icon: '' },
  { key: 'southIndian', title: ' South Indian', fetchFn: tmdb.getSouthIndianMovies, icon: '' },
  { key: 'marvel', title: ' Marvel Universe', fetchFn: tmdb.getMarvelMovies, icon: '' },
  { key: 'dc', title: ' DC Universe', fetchFn: tmdb.getDCMovies, icon: '' },
  { key: 'korean', title: 'Korean Cinema', fetchFn: tmdb.getKoreanMovies, icon: '' },
  { key: 'horror', title: ' Horror Thrills', fetchFn: tmdb.getHorrorMovies, icon: '👻' },
  { key: 'comedy', title: ' Comedy Gold', fetchFn: tmdb.getComedyMovies, icon: '' },
  { key: 'action', title: ' Action Packed', fetchFn: tmdb.getActionMovies, icon: '' },
  { key: 'romance', title: ' Love Stories', fetchFn: tmdb.getRomanceMovies, icon: '' },
  { key: 'sciFi', title: ' Sci-Fi Worlds', fetchFn: tmdb.getSciFiMovies, icon: '' },
  { key: 'thriller', title: ' Edge of Seat', fetchFn: tmdb.getThrillerMovies, icon: '' },
  { key: 'animation', title: ' Animated Magic', fetchFn: tmdb.getAnimationMovies, icon: '' },
  { key: 'fantasy', title: 'Fantasy Worlds', fetchFn: tmdb.getFantasyMovies, icon: '' },
];

export default function Home() {
  const [featuredMovies, setFeaturedMovies] = useState([]);
  const [categoriesData, setCategoriesData] = useState({});
  const [visibleCategories, setVisibleCategories] = useState(6);
  const [loadingMore, setLoadingMore] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  // Load initial data
  useEffect(() => {
    const loadInitialData = async () => {
      setInitialLoading(true);
      
      try {
        // Load featured movies for hero
        const featuredData = await tmdb.getFeaturedMovies();
        setFeaturedMovies(featuredData.results || []);

        // Load initial categories
        const initialCategories = CATEGORIES_CONFIG.slice(0, 6);
        const initialData = {};
        
        for (const category of initialCategories) {
          const data = await category.fetchFn();
          initialData[category.key] = data.results || [];
        }
        
        setCategoriesData(initialData);
      } catch (error) {
        console.error('Error loading initial data:', error);
      } finally {
        setInitialLoading(false);
      }
    };

    loadInitialData();
  }, []);

  // Load more categories
  const loadMoreCategories = async () => {
    if (visibleCategories >= CATEGORIES_CONFIG.length) return;
    
    setLoadingMore(true);
    
    try {
      const nextCategories = CATEGORIES_CONFIG.slice(visibleCategories, visibleCategories + 6);
      const newData = { ...categoriesData };
      
      for (const category of nextCategories) {
        const data = await category.fetchFn();
        newData[category.key] = data.results || [];
      }
      
      setCategoriesData(newData);
      setVisibleCategories(prev => prev + 6);
    } catch (error) {
      console.error('Error loading more categories:', error);
    } finally {
      setLoadingMore(false);
    }
  };

  // Filter movies with posters
  const filterMoviesWithPoster = (movies) => {
    return movies?.filter(movie => 
      movie && movie.id && movie.title && movie.poster_path
    ) || [];
  };

  if (initialLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <div className="absolute inset-0 w-16 h-16 border-4 border-red-200 border-t-transparent rounded-full animate-spin mx-auto mb-4 opacity-20"></div>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">CineVerse</h2>
          <p className="text-gray-400">Loading cinematic experience...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-black">
      {/* Modern Hero Section */}
      <ModernHeroSection movies={filterMoviesWithPoster(featuredMovies)} />

      {/* Main Content */}
      <div className="relative z-10">
        {/* Categories Section */}
        <div className="container mx-auto px-1 lg:px-8 py-7 lg:py-16">
          {/* Header */}
          <div className="text-center mb-7 lg:mb-10">
            <h2 className="text-2xl lg:text-3xl font-black text-white mb-4">
              Explore <span className="text-red-600">Cinematic</span> Worlds
            </h2>
            <p className="text-gray-400 text-md lg:text-xl max-w-2xl mx-auto">
              Discover movies from every genre, language, and era. Your next favorite film is waiting.
            </p>
          </div>

          {/* Categories Grid */}
          <div className="space-y-6 lg:space-y-6">
            {CATEGORIES_CONFIG.slice(0, visibleCategories).map((category, index) => {
              const movies = filterMoviesWithPoster(categoriesData[category.key]);
              
              if (movies.length === 0) return null;

              return (
                <section key={category.key} className="group">
                  {/* Section Header */}
                  <div className="flex items-center justify-between mb-1 lg:mb-0 px-0">
                    <div className="flex items-center space-x-0">
                      <span className="text-2xl">{category.icon}</span>
                      <h3 className="text-2xl lg:text-3xl font-bold text-white group-hover:text-red-600 transition-colors duration-300">
                        {category.title}
                      </h3>
                    </div>
                    <div className="hidden lg:block opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-red-600 text-sm font-semibold bg-red-600/10 px-3 py-1 rounded-full">
                        {movies.length}+ Movies
                      </span>
                    </div>
                  </div>

                  {/* Movies Scroll */}
                  <HorizontalMovieScroll
                    movies={movies.slice(0, 15)}
                    loading={false}
                  />
                </section>
              );
            })}
          </div>

          {/* Load More Button */}
          {visibleCategories < CATEGORIES_CONFIG.length && (
            <div className="mt-12 lg:mt-16">
              <ShowMoreButton 
                onClick={loadMoreCategories} 
                loading={loadingMore} 
              />
            </div>
          )}

          {/* Featured Movies Grid */}
          <section className="mt-16 lg:mt-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-black text-white mb-4">
                Featured <span className="text-red-600">Collection</span>
              </h2>
              <p className="text-gray-400 text-lg">
                Handpicked selection of must-watch movies
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 lg:gap-6">
              {filterMoviesWithPoster(categoriesData.trending)?.slice(0, 12).map((movie) => (
                <div key={movie.id} className="transform hover:-translate-y-2 transition-transform duration-300">
                  <MovieCard movie={movie} />
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* CTA Section */}
        <footer class="bg-gray-900 text-gray-400 py-4">
  <div class="container mx-auto px-4 flex flex-col md:flex-row justify-center items-center">
    
    <div class="text-sm text-center md:text-left mb-2 md:mb-0">
      &copy; 2025 Your Company. All Rights Reserved.
    </div>
  </div>
</footer>
      </div>
    </main>
  );
}