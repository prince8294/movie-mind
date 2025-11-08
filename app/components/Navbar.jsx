'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { tmdb } from '../lib/tmdb';
import './Navbar.css';

export default function Navbar() {
  const [genres, setGenres] = useState([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [clickedMovieId, setClickedMovieId] = useState(null);
  const [genresLoading, setGenresLoading] = useState(true);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const router = useRouter();

  // Check screen size
  useEffect(() => {
    const checkScreenSize = () => {
      const mobile = window.innerWidth < 600;
      setIsMobile(mobile);
      // Close mobile search if screen becomes larger
      if (!mobile) {
        setIsMobileSearchOpen(false);
      }
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        setGenresLoading(true);
        const data = await tmdb.getGenres();
        
        if (data && data.genres) {
          setGenres(data.genres);
        } else {
          setGenres([]);
        }
      } catch (error) {
        console.error('Error fetching genres:', error);
        setGenres([]);
      } finally {
        setGenresLoading(false);
      }
    };
    
    fetchGenres();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setShowSearchResults(false);
      setSearchQuery('');
      setIsMobileSearchOpen(false);
    }
  };

  const handleSearchChange = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    
    if (query.trim().length > 2) {
      setSearchLoading(true);
      try {
        const data = await tmdb.searchMovies(query);
        const validResults = data.results.filter(movie => 
          movie && movie.id && movie.title
        ).slice(0, 5);
        setSearchResults(validResults);
        setShowSearchResults(true);
      } catch (error) {
        console.error('Error searching movies:', error);
        setSearchResults([]);
      } finally {
        setSearchLoading(false);
      }
    } else {
      setShowSearchResults(false);
      setSearchResults([]);
      setSearchLoading(false);
    }
  };

  const handleSearchItemClick = async (movieId) => {
    if (movieId) {
      setClickedMovieId(movieId);
      setShowSearchResults(false);
      setSearchQuery('');
      setIsMobileSearchOpen(false);
      router.push(`/movie/${movieId}`);
    }
  };

  const toggleMobileSearch = () => {
    setIsMobileSearchOpen(!isMobileSearchOpen);
    if (isMobileSearchOpen) {
      setShowSearchResults(false);
      setSearchQuery('');
    }
  };

  return (
    <div className="navbar-container">
      <nav className="navbar-glass text-white shadow-2xl sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <Link href="/" className="logo-text hover:scale-105 transition-transform duration-300">
              MovieMind
            </Link>
            
            {/* Desktop Search Bar - Hidden on mobile */}
            {!isMobile && (
              <div className="flex items-center space-x-4 flex-1 max-w-2xl mx-4">
                <div className="relative flex-1">
                  <form onSubmit={handleSearch}>
                    <input
                      type="text"
                      placeholder=" Search movies..."
                      value={searchQuery}
                      onChange={handleSearchChange}
                      className="w-full px-4 py-3 search-input text-white rounded-xl focus:outline-none transition-all duration-300"
                    />
                  </form>
                  
                  {/* Search Results Dropdown */}
                  {showSearchResults && (
                    <div className="search-results-dropdown absolute top-full left-0 right-0 mt-2 rounded-xl max-h-96 overflow-y-auto no-scrollbar">
                      {searchLoading && (
                        <div className="p-4 text-center">
                          <div className="loading-spinner w-6 h-6 mx-auto mb-2"></div>
                          <p className="text-gray-400 text-sm">Searching movies...</p>
                        </div>
                      )}
                      
                      {!searchLoading && searchResults.length > 0 && (
                        <div className="py-2">
                          {searchResults.map((movie) => (
                            <div
                              key={movie.id}
                              onClick={() => handleSearchItemClick(movie.id)}
                              className="search-result-item flex items-center space-x-3 p-3 cursor-pointer relative"
                            >
                              {clickedMovieId === movie.id && (
                                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                                  <div className="loading-spinner w-4 h-4"></div>
                                </div>
                              )}
                              
                              <img
                                src={tmdb.getImageUrl(movie.poster_path, 'w92')}
                                alt={movie.title}
                                className="w-12 h-16 object-cover rounded-lg shadow-md"
                                onError={(e) => {
                                  e.target.src = '/placeholder-movie.jpg';
                                }}
                              />
                              <div className="flex-1">
                                <p className="font-semibold text-white text-sm">{movie.title}</p>
                                <p className="text-gray-400 text-xs">
                                  {movie.release_date ? new Date(movie.release_date).getFullYear() : 'TBA'}
                                  {movie.vote_average > 0 && ` • ⭐ ${movie.vote_average.toFixed(1)}`}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {!searchLoading && searchResults.length === 0 && searchQuery.length > 2 && (
                        <div className="p-4 text-center">
                          <p className="text-gray-400">No movies found</p>
                          <p className="text-gray-500 text-sm mt-1">Try different keywords</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Mobile Search Icon - Only show on mobile */}
            {isMobile && (
              <div className="flex items-center space-x-3">
                {/* Small Search Icon for Mobile */}
                <button
                  onClick={toggleMobileSearch}
                  className="mobile-search-icon p-2 bg-red-600 hover:bg-red-700 rounded-lg transition-all duration-300"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </div>
            )}
            
            {/* Genres Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="genre-button px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-2"
              >
                <span>Genres</span>
                <svg 
                  className={`w-4 h-4 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {/* Genres Dropdown Menu */}
              {isDropdownOpen && (
                <div className="genres-dropdown absolute right-0 mt-3 w-64 rounded-xl max-h-96 overflow-y-auto no-scrollbar">
                  <div className="p-2">
                    <div className="px-4 py-2 border-b border-gray-700">
                      <h3 className="font-bold text-red-500 text-sm">MOVIE GENRES</h3>
                      <p className="text-gray-400 text-xs">
                        {genresLoading ? 'Loading...' : `${genres.length} genres`}
                      </p>
                    </div>
                    
                    {/* Loading State */}
                    {genresLoading && (
                      <div className="p-4 text-center">
                        <div className="loading-spinner w-6 h-6 mx-auto mb-2"></div>
                        <p className="text-gray-400 text-sm">Loading genres...</p>
                      </div>
                    )}
                    
                    {/* Genres List */}
                    {!genresLoading && genres.length > 0 && (
                      <div>
                        {genres.map((genre) => (
                          <Link
                            key={genre.id}
                            href={`/genre/${genre.id}`}
                            className="genre-item block px-4 py-3 text-white text-sm hover:text-red-400 transition-colors duration-300"
                            onClick={() => setIsDropdownOpen(false)}
                          >
                            {genre.name}
                          </Link>
                        ))}
                      </div>
                    )}
                    
                    {/* No Genres Found */}
                    {!genresLoading && genres.length === 0 && (
                      <div className="p-4 text-center">
                        <p className="text-gray-400 text-sm">No genres available</p>
                        <p className="text-gray-500 text-xs mt-1">Please try again later</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Search Bar - Full width when open */}
          {isMobile && isMobileSearchOpen && (
            <div className="pb-4">
              <div className="relative">
                <form onSubmit={handleSearch}>
                  <input
                    type="text"
                    placeholder="Search movies..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="w-full px-4 py-3 search-input text-white rounded-xl focus:outline-none transition-all duration-300"
                    autoFocus
                  />
                </form>
                
                {/* Close button for mobile search */}
                <button
                  onClick={toggleMobileSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                
                {/* Search Results Dropdown for Mobile */}
                {showSearchResults && (
                  <div className="search-results-dropdown absolute top-full left-0 right-0 mt-2 rounded-xl max-h-96 overflow-y-auto no-scrollbar">
                    {searchLoading && (
                      <div className="p-4 text-center">
                        <div className="loading-spinner w-6 h-6 mx-auto mb-2"></div>
                        <p className="text-gray-400 text-sm">Searching movies...</p>
                      </div>
                    )}
                    
                    {!searchLoading && searchResults.length > 0 && (
                      <div className="py-2">
                        {searchResults.map((movie) => (
                          <div
                            key={movie.id}
                            onClick={() => handleSearchItemClick(movie.id)}
                            className="search-result-item flex items-center space-x-3 p-3 cursor-pointer relative"
                          >
                            {clickedMovieId === movie.id && (
                              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                                <div className="loading-spinner w-4 h-4"></div>
                              </div>
                            )}
                            
                            <img
                              src={tmdb.getImageUrl(movie.poster_path, 'w92')}
                              alt={movie.title}
                              className="w-12 h-16 object-cover rounded-lg shadow-md"
                              onError={(e) => {
                                e.target.src = '/placeholder-movie.jpg';
                              }}
                            />
                            <div className="flex-1">
                              <p className="font-semibold text-white text-sm">{movie.title}</p>
                              <p className="text-gray-400 text-xs">
                                {movie.release_date ? new Date(movie.release_date).getFullYear() : 'TBA'}
                                {movie.vote_average > 0 && ` • ⭐ ${movie.vote_average.toFixed(1)}`}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {!searchLoading && searchResults.length === 0 && searchQuery.length > 2 && (
                      <div className="p-4 text-center">
                        <p className="text-gray-400">No movies found</p>
                        <p className="text-gray-500 text-sm mt-1">Try different keywords</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
        
        {/* Overlay to close dropdown when clicking outside */}
        {isDropdownOpen && (
          <div 
            className="dropdown-overlay fixed inset-0 bg-black bg-opacity-0" 
            onClick={() => setIsDropdownOpen(false)}
          />
        )}
      </nav>
    </div>
  );
}