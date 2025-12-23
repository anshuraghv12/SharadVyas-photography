import React from 'react';

interface LoadingScreenProps {
  isLoading: boolean;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ isLoading }) => {
  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
      <div className="text-center">
        {/* Logo/Brand */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-6xl font-light text-white tracking-widest">
            <span className="font-bold text-blue-400">SHARAD</span>
            <span className="ml-2">VYAS</span>
          </h1>
          <p className="text-gray-400 text-lg mt-2 tracking-widest uppercase">
            Photography
          </p>
        </div>

        {/* Loading Animation */}
        <div className="flex justify-center space-x-2 mb-8">
          <div className="w-3 h-3 bg-blue-400 rounded-full animate-bounce"
               style={{ animationDelay: '0ms' }}></div>
          <div className="w-3 h-3 bg-blue-400 rounded-full animate-bounce"
               style={{ animationDelay: '150ms' }}></div>
          <div className="w-3 h-3 bg-blue-400 rounded-full animate-bounce"
               style={{ animationDelay: '300ms' }}></div>
        </div>

        {/* Loading Text */}
        <p className="text-gray-500 text-sm tracking-widest uppercase">
          Loading Experience
        </p>
      </div>
    </div>
  );
};