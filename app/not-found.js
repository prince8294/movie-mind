import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="text-center text-white">
        <h1 className="text-6xl font-bold text-red-500 mb-4">404</h1>
        <h2 className="text-3xl font-bold mb-4">Movie Not Found</h2>
        <p className="text-gray-400 mb-8 text-lg">
          Sorry, we couldn't find the movie you're looking for.
        </p>
        <Link 
          href="/"
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition duration-200 inline-flex items-center space-x-2"
        >
          <span>Back to Home</span>
        </Link>
      </div>
    </main>
  );
}