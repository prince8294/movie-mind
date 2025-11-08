'use client';

export default function LoadingSpinner() {
  return (
<div className="min-h-[calc(100vh-50px)] bg-black flex items-center justify-center">
      <div className="text-center">
        <div className="relative">
          {/* Main spinner */}
          <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          
          {/* Outer glow */}
          <div className="absolute inset-0 w-16 h-16 border-4 border-red-200 border-t-transparent rounded-full animate-spin mx-auto mb-4 opacity-20"></div>
        </div>
        
        <p className="text-white text-lg font-semibold">Loading Movie Details...</p>
        <p className="text-gray-400 text-sm mt-2">Please wait while we fetch the information </p>
      </div>
    </div>
  );
}