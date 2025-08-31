import React from 'react';
import type { WallpaperStyle } from '../types';

interface StyleSelectorProps {
  styles: WallpaperStyle[];
  selectedStyle: WallpaperStyle | null;
  onSelectStyle: (style: WallpaperStyle) => void;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({ styles, selectedStyle, onSelectStyle }) => {
  return (
    <div className="p-4 h-full flex flex-col">
       <h2 className="text-lg font-bold mb-4 text-center text-gray-300">Choose a Visual Style</h2>
      <div className="grid grid-cols-2 gap-3 flex-grow overflow-y-auto pr-2">
        {styles.map((style) => (
          <button
            key={style.name}
            onClick={() => onSelectStyle(style)}
            className={`relative p-3 rounded-xl border-2 text-left transition-all duration-300 ease-in-out overflow-hidden transform hover:scale-105 group ${
              selectedStyle?.name === style.name
                ? 'border-pink-500 bg-pink-900/50 ring-2 ring-pink-500'
                : 'border-gray-700 bg-gray-800/60 hover:border-pink-400'
            }`}
          >
            <img src={style.thumbnail} alt={style.name} className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:opacity-20 transition-opacity duration-300"/>
            <div className="relative z-10 h-full flex flex-col justify-between min-h-[80px]">
              <h3 className="font-bold text-sm text-gray-100">{style.name}</h3>
              <p className="text-xs text-gray-400 mt-1">{style.description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};