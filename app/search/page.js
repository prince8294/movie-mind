import { tmdb } from '../lib/tmdb';
import MovieCard from '../components/MovieCard';

export default async function SearchPage({ searchParams }) {
  const query = searchParams.q;
  
  if (!query) {
    return (
      <main className="min-h-screen bg-gray-900 py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-white mb-8">Search Movies</h1>
          <p className="text-gray-400">Enter a search term to find movies.</p>
        </div>
      </main>
    );
  }

  const searchData = await tmdb.searchMovies(query);
  const movies = searchData.results || [];

  return (
    <main className="min-h-screen bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-white mb-2">
          Search Results for "{query}"
        </h1>
        <p className="text-gray-400 mb-8">
          Found {movies.length} movies
        </p>

        {movies.length === 0 ? (
          <div className="text-center text-gray-400 py-12">
            <div className="text-2xl mb-4">No movies found</div>
            <p>Try different search terms.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}