import { tmdb } from '../../lib/tmdb';
import MovieCard from '../../components/MovieCard';

export default async function GenrePage({ params }) {
  // Await the params promise
  const { id } = await params;
  
  let moviesData, genresData;
  
  try {
    [moviesData, genresData] = await Promise.all([
      tmdb.getMoviesByGenre(id),
      tmdb.getGenres()
    ]);
  } catch (error) {
    console.error('Error fetching genre data:', error);
    // Use fallback data
    moviesData = await tmdb.getMoviesByGenre(id);
    genresData = await tmdb.getGenres();
  }
  
  const movies = moviesData.results || [];
  const currentGenre = genresData.genres?.find(genre => genre.id === parseInt(id));

  return (
    <main className="min-h-screen bg-black py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-400">
            {currentGenre?.name || 'Genre'} Movies
          </h1>
          <p className="text-gray-400 mt-2">
            Discover amazing movies in this genre
          </p>
        </div>

        {movies.length === 0 ? (
          <div className="text-center text-gray-400 py-12">
            <div className="text-2xl mb-4">No movies found in this genre</div>
            <p>Try selecting a different genre or check back later.</p>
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