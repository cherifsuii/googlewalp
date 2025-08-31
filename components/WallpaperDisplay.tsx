import React from 'react';

interface WallpaperDisplayProps {
  imageUrl: string;
  clubName: string;
  onReset: () => void;
}

export const WallpaperDisplay: React.FC<WallpaperDisplayProps> = ({ imageUrl, clubName, onReset }) => {
  return (
    <div className="p-4 h-full flex flex-col justify-between">
      <div>
        <h2 className="text-xl font-bold text-center mb-4">Your Wallpaper is Ready!</h2>
        <div className="bg-gray-800 p-2 rounded-xl shadow-lg">
          <img src={imageUrl} alt={`AI generated wallpaper for ${clubName}`} className="rounded-lg w-full h-auto object-contain" />
        </div>
      </div>
      <div className="text-center mt-4 space-y-3">
        <a
          href={imageUrl}
          download={`${clubName.replace(/\s+/g, '_')}_wallpaper.jpg`}
          className="w-full inline-flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full text-base transition-colors duration-300 transform hover:scale-105"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Download
        </a>
         <button
          onClick={onReset}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-full text-base transition-colors duration-300"
        >
          Create Another
        </button>
      </div>
    </div>
  );
};