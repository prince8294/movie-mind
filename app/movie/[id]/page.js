import { tmdb } from '../../lib/tmdb';
import BackdropSection from '../../components/BackdropSection';
import MoviePoster from '../../components/MoviePoster';
import TrailerSection from '../../components/TrailerSection';
// import BackButton from '../../components/BackButton';

export default async function MovieDetail({ params }) {
  const { id } = await params;
  
  // Movie details fetch karo
  const movie = await tmdb.getMovieDetails(id);

  return (
    <main className="min-h-screen bg-black">
      {/* Back Button */}
      <div className="container mx-auto px-4 lg:px-8 pt-6">
        {/* <BackButton /> */}
      </div>

      {/* Backdrop Image */}
      <BackdropSection movie={movie} />

      {/* Movie Content */}
      <div className="container mx-auto px-4 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Left Column - Poster */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              {/* Poster with Glow Effect */}
              <div className="relative group">
                <div className="absolute -inset-3 bg-gradient-to-r from-red-600 to-purple-600 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition duration-300"></div>
                <MoviePoster movie={movie} />
              </div>
              
              {/* Quick Actions */}
              <div className="mt-6 flex flex-col space-y-3">
                <button className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                  <span>Watch Trailer</span>
                </button>
                
                <button className="w-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 border border-white/20 flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  <span>Add to Watchlist</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Movie Details */}
          <div className="lg:col-span-3">
            <div className="space-y-8">
              
              {/* Movie Header */}
              <div className="bg-gradient-to-r from-gray-900 to-black rounded-2xl p-6 lg:p-8 border border-gray-800">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                  <div className="flex-1">
                    <h1 className="text-3xl lg:text-5xl font-black text-white mb-4">
                      {movie.title}
                    </h1>
                    
                    {/* Movie Meta */}
                    <div className="flex flex-wrap items-center gap-4 mb-6">
                      {movie.vote_average > 0 && (
                        <div className="flex items-center space-x-2 bg-yellow-500/20 backdrop-blur-md px-4 py-2 rounded-full border border-yellow-500/30">
                          <span className="text-yellow-400 font-bold text-lg">⭐</span>
                          <span className="text-white font-semibold">{movie.vote_average?.toFixed(1)}/10</span>
                        </div>
                      )}
                      
                      <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                        <span className="text-white font-semibold">
                          {movie.release_date ? new Date(movie.release_date).getFullYear() : 'TBA'}
                        </span>
                      </div>

                      {movie.runtime > 0 && (
                        <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                          <span className="text-white font-semibold">
                            {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Genres */}
                    {movie.genres && movie.genres.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {movie.genres.map(genre => (
                          <span key={genre.id} className="bg-red-600/80 text-white px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm border border-red-400/30">
                            {genre.name}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  {/* Stats */}
                  <div className="bg-black/50 backdrop-blur-md rounded-xl p-4 border border-gray-800 min-w-48">
                    <div className="space-y-3">
                      <div className="text-center">
                        <div className="text-2xl font-black text-white">{movie.vote_count?.toLocaleString() || '0'}</div>
                        <div className="text-gray-400 text-sm">Votes</div>
                      </div>
                      {movie.budget > 0 && (
                        <div className="text-center">
                          <div className="text-lg font-bold text-white">${(movie.budget / 1000000).toFixed(1)}M</div>
                          <div className="text-gray-400 text-sm">Budget</div>
                        </div>
                      )}
                      {movie.revenue > 0 && (
                        <div className="text-center">
                          <div className="text-lg font-bold text-white">${(movie.revenue / 1000000).toFixed(1)}M</div>
                          <div className="text-gray-400 text-sm">Revenue</div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Overview Section */}
              <div className="bg-gradient-to-r from-gray-900 to-black rounded-2xl p-6 lg:p-8 border border-gray-800">
                <h2 className="text-2xl lg:text-3xl font-black text-white mb-6 flex items-center">
                  <svg className="w-6 h-6 mr-3 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Storyline
                </h2>
                <p className="text-gray-300 text-lg lg:text-xl leading-relaxed">
                  {movie.overview || 'No overview available for this movie. Check back later for updates.'}
                </p>
              </div>

              {/* Detailed Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Movie Info Card */}
                <div className="bg-gradient-to-r from-gray-900 to-black rounded-2xl p-6 border border-gray-800">
                  <h3 className="text-xl font-black text-white mb-4 flex items-center">
                    <svg className="w-5 h-5 mr-2 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Movie Details
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-2 border-b border-gray-800">
                      <span className="text-gray-400 font-medium">Release Date</span>
                      <span className="text-white font-semibold">
                        {movie.release_date ? new Date(movie.release_date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        }) : 'TBA'}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center py-2 border-b border-gray-800">
                      <span className="text-gray-400 font-medium">Status</span>
                      <span className="text-white font-semibold">{movie.status || 'Unknown'}</span>
                    </div>
                    
                    <div className="flex justify-between items-center py-2 border-b border-gray-800">
                      <span className="text-gray-400 font-medium">Original Language</span>
                      <span className="text-white font-semibold uppercase">{movie.original_language || 'EN'}</span>
                    </div>
                    
                    {movie.production_companies && movie.production_companies.length > 0 && (
                      <div className="pt-2">
                        <span className="text-gray-400 font-medium block mb-2">Production</span>
                        <div className="flex flex-wrap gap-2">
                          {movie.production_companies.slice(0, 3).map(company => (
                            <span key={company.id} className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm">
                              {company.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Additional Info Card */}
                <div className="bg-gradient-to-r from-gray-900 to-black rounded-2xl p-6 border border-gray-800">
                  <h3 className="text-xl font-black text-white mb-4 flex items-center">
                    <svg className="w-5 h-5 mr-2 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    Additional Info
                  </h3>
                  <div className="space-y-4">
                    {movie.budget > 0 && (
                      <div className="flex justify-between items-center py-2 border-b border-gray-800">
                        <span className="text-gray-400 font-medium">Budget</span>
                        <span className="text-white font-semibold">${movie.budget?.toLocaleString()}</span>
                      </div>
                    )}
                    
                    {movie.revenue > 0 && (
                      <div className="flex justify-between items-center py-2 border-b border-gray-800">
                        <span className="text-gray-400 font-medium">Revenue</span>
                        <span className="text-white font-semibold">${movie.revenue?.toLocaleString()}</span>
                      </div>
                    )}
                    
                    <div className="flex justify-between items-center py-2 border-b border-gray-800">
                      <span className="text-gray-400 font-medium">Popularity</span>
                      <span className="text-white font-semibold">{movie.popularity?.toFixed(0) || '0'}</span>
                    </div>
                    
                    <div className="pt-2">
                      <span className="text-gray-400 font-medium block mb-2">Tagline</span>
                      <p className="text-white italic">
                        {movie.tagline || 'No tagline available'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trailer Section */}
              <div className="bg-gradient-to-r from-gray-900 to-black rounded-2xl p-6 lg:p-8 border border-gray-800">
                <TrailerSection movieId={id} />
              </div>

              {/* Cast & Crew (Placeholder for future enhancement) */}
              <div className="bg-gradient-to-r from-gray-900 to-black rounded-2xl p-6 lg:p-8 border border-gray-800">
                <h2 className="text-2xl lg:text-3xl font-black text-white mb-6">Cast & Crew</h2>
                <p className="text-gray-400 text-center py-8">
                  Cast information coming soon...
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="fixed bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
    </main>
  );
}