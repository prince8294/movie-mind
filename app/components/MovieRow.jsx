'use client';

import MovieCard from './MovieCard';

export default function MovieRow({ title, movies, isLoading = false }) {
  if (isLoading) {
    return (
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">{title}</h2>
        <div className="flex space-x-6 overflow-x-auto pb-4 scrollbar-hide">
          {[...Array(8)].map((_, index) => (
            <div key={index} className="flex-shrink-0 w-64 bg-gray-800 rounded-lg animate-pulse">
              <div className="w-full h-96 bg-gray-700 rounded-lg"></div>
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
    <section className="mb-12">
      <h2 className="text-2xl font-bold text-white mb-6">{title}</h2>
      <div className="flex space-x-6 overflow-x-auto pb-4 scrollbar-hide">
        {movies.map((movie) => (
          <div key={movie.id} className="flex-shrink-0 w-64">
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </section>
  );
}