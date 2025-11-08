const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL = process.env.NEXT_PUBLIC_TMDB_BASE_URL;
const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE_URL;

const fetchWithTimeout = async (url, options = {}, timeout = 8000) => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal
    });
    clearTimeout(id);
    
    if (!response.ok) {
      return null;
    }
    
    return await response.json();
  } catch (error) {
    clearTimeout(id);
    return null;
  }
};

export const tmdb = {
  // Get movies by genre ID - YEH IMPORTANT FUNCTION ADD KARNA HAI
  getMoviesByGenre: async (genreId) => {
    try {
      const data = await fetchWithTimeout(
        `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&language=en-US&page=1&sort_by=popularity.desc`
      );
      
      console.log(`Movies by genre ${genreId}:`, data); // Debugging
      
      if (!data || !data.results) {
        return { results: [] };
      }
      
      return { results: data.results };
    } catch (error) {
      console.error(`Error fetching movies for genre ${genreId}:`, error);
      return { results: [] };
    }
  },

  // Get genres list
  getGenres: async () => {
    try {
      const data = await fetchWithTimeout(
        `${BASE_URL}/genre/movie/list?api_key=${API_KEY}&language=en-US`
      );
      
      console.log('Genres API Response:', data);
      
      if (!data || !data.genres) {
        console.log('No genres data received, using fallback');
        return { 
          genres: [
            { id: 28, name: "Action" },
            { id: 35, name: "Comedy" },
            { id: 18, name: "Drama" },
            { id: 10749, name: "Romance" },
            { id: 53, name: "Thriller" },
            { id: 27, name: "Horror" },
            { id: 878, name: "Science Fiction" },
            { id: 14, name: "Fantasy" },
            { id: 36, name: "History" },
            { id: 10402, name: "Music" }
          ]
        };
      }
      
      return data;
    } catch (error) {
      console.error('Error fetching genres:', error);
      return { 
        genres: [
          { id: 28, name: "Action" },
          { id: 35, name: "Comedy" },
          { id: 18, name: "Drama" },
          { id: 10749, name: "Romance" },
          { id: 53, name: "Thriller" }
        ]
      };
    }
  },

  // 1. Trending Movies
  getTrendingMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/trending/movie/week?api_key=${API_KEY}`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // 2. Upcoming Movies
  getUpcomingMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/movie/upcoming?api_key=${API_KEY}&language=en-US&page=1`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // 3. Bollywood Movies
  getBollywoodMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_original_language=hi&language=en-US&page=1&sort_by=popularity.desc`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // 4. South Indian Movies
  getSouthIndianMovies: async () => {
    try {
      const languages = ['ta', 'te', 'ml', 'kn'];
      const allMovies = [];
      
      for (const language of languages) {
        const data = await fetchWithTimeout(
          `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_original_language=${language}&language=en-US&page=1&sort_by=popularity.desc`
        );
        if (data && data.results) allMovies.push(...data.results);
        await new Promise(resolve => setTimeout(resolve, 100));
      }
      
      const uniqueMovies = allMovies.filter((movie, index, self) =>
        index === self.findIndex(m => m.id === movie.id)
      );
      uniqueMovies.sort((a, b) => b.popularity - a.popularity);
      return { results: uniqueMovies.slice(0, 30) };
    } catch (error) {
      return { results: [] };
    }
  },

  // 5. Marvel Movies
  getMarvelMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_companies=420|19551|38679&language=en-US&page=1&sort_by=popularity.desc`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // 6. DC Movies
  getDCMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_companies=9993|174|128064&language=en-US&page=1&sort_by=popularity.desc`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // 7. Korean Movies
  getKoreanMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_original_language=ko&language=en-US&page=1&sort_by=popularity.desc`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // 8. Horror Movies
  getHorrorMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=27&language=en-US&page=1&sort_by=popularity.desc`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // 9. Comedy Movies
  getComedyMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=35&language=en-US&page=1&sort_by=popularity.desc`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // 10. Action Movies
  getActionMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=28&language=en-US&page=1&sort_by=popularity.desc`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // 11. 90s Movies
  get90sMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&primary_release_date.gte=1990-01-01&primary_release_date.lte=1999-12-31&language=en-US&page=1&sort_by=popularity.desc`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // 12. Romance Movies
  getRomanceMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=10749&language=en-US&page=1&sort_by=popularity.desc`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // 13. Sci-Fi Movies
  getSciFiMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=878&language=en-US&page=1&sort_by=popularity.desc`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // 14. Thriller Movies
  getThrillerMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=53&language=en-US&page=1&sort_by=popularity.desc`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // 15. Drama Movies
  getDramaMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=18&language=en-US&page=1&sort_by=popularity.desc`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // 16. Animation Movies
  getAnimationMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=16&language=en-US&page=1&sort_by=popularity.desc`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // 17. Fantasy Movies
  getFantasyMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=14&language=en-US&page=1&sort_by=popularity.desc`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // 18. Adventure Movies
  getAdventureMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=12&language=en-US&page=1&sort_by=popularity.desc`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // 19. Mystery Movies
  getMysteryMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=9648&language=en-US&page=1&sort_by=popularity.desc`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // 20. Crime Movies
  getCrimeMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=80&language=en-US&page=1&sort_by=popularity.desc`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // 21. Family Movies
  getFamilyMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=10751&language=en-US&page=1&sort_by=popularity.desc`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // 22. War Movies
  getWarMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=10752&language=en-US&page=1&sort_by=popularity.desc`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // 23. History Movies
  getHistoryMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=36&language=en-US&page=1&sort_by=popularity.desc`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // 24. Music Movies
  getMusicMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=10402&language=en-US&page=1&sort_by=popularity.desc`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // 25. Documentary Movies
  getDocumentaryMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=99&language=en-US&page=1&sort_by=popularity.desc`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // 26. Western Movies
  getWesternMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=37&language=en-US&page=1&sort_by=popularity.desc`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // 27. TV Movies
  getTVMovies: async () => {
    const data = await fetchWithTimeout(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=10770&language=en-US&page=1&sort_by=popularity.desc`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // Featured Movies for Hero
  getFeaturedMovies: async () => {
    try {
      const [trendingData, upcomingData] = await Promise.all([
        fetchWithTimeout(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}`),
        fetchWithTimeout(`${BASE_URL}/movie/upcoming?api_key=${API_KEY}&language=en-US&page=1`)
      ]);
      
      const trendingMovies = trendingData?.results || [];
      const upcomingMovies = upcomingData?.results || [];
      const mixedMovies = [...trendingMovies.slice(0, 6), ...upcomingMovies.slice(0, 4)];
      const moviesWithBackdrop = mixedMovies.filter(movie => movie && movie.backdrop_path && movie.title);
      
      return { results: moviesWithBackdrop.slice(0, 8) };
    } catch (error) {
      return { results: [] };
    }
  },

  // Search movies
  searchMovies: async (query) => {
    if (!query || query.trim().length < 2) return { results: [] };
    const data = await fetchWithTimeout(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query.trim())}&language=en-US&page=1`
    );
    return data && data.results ? { results: data.results } : { results: [] };
  },

  // Get movie details
  getMovieDetails: async (id) => {
    if (!id) return null;
    const data = await fetchWithTimeout(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`);
    return data || {
      id: id, title: "Movie Information", overview: "Movie details are currently unavailable.",
      backdrop_path: null, poster_path: null, release_date: null, vote_average: 0,
      vote_count: 0, runtime: 0, budget: 0, revenue: 0, genres: []
    };
  },

  // Get movie videos
  getMovieVideos: async (id) => {
    if (!id) return { results: [] };
    const data = await fetchWithTimeout(`${BASE_URL}/movie/${id}/videos?api_key=${API_KEY}&language=en-US`);
    return data && data.results ? data : { results: [] };
  },

  // Image URL helper
  getImageUrl: (path, size = 'w500') => {
    return path ? `https://image.tmdb.org/t/p/${size}${path}` : '/placeholder-movie.jpg';
  },

  // Get language name
  getLanguageName: (code) => {
    const languages = {
      'hi': 'Hindi', 'ta': 'Tamil', 'te': 'Telugu', 'ml': 'Malayalam', 'bn': 'Bengali',
      'pa': 'Punjabi', 'mr': 'Marathi', 'gu': 'Gujarati', 'kn': 'Kannada', 'or': 'Odia',
      'ko': 'Korean', 'en': 'English', 'ja': 'Japanese', 'fr': 'French', 'de': 'German',
      'es': 'Spanish', 'it': 'Italian', 'zh': 'Chinese', 'ru': 'Russian'
    };
    return languages[code] || code;
  },

  // Get genre name from ID
  getGenreName: (genreId) => {
    const genres = {
      28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy',
      80: 'Crime', 99: 'Documentary', 18: 'Drama', 10751: 'Family',
      14: 'Fantasy', 36: 'History', 27: 'Horror', 10402: 'Music',
      9648: 'Mystery', 10749: 'Romance', 878: 'Sci-Fi', 10770: 'TV Movie',
      53: 'Thriller', 10752: 'War', 37: 'Western'
    };
    return genres[genreId] || 'Movie';
  }
};