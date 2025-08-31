import React from 'react';
import type { FootballClub } from '../types';

interface ClubSelectorProps {
  clubs: FootballClub[];
  selectedClub: FootballClub | null;
  onSelectClub: (club: FootballClub) => void;
  searchTerm: string;
  onSearchTermChange: (term: string) => void;
}

export const ClubSelector: React.FC<ClubSelectorProps> = ({ clubs, selectedClub, onSelectClub, searchTerm, onSearchTermChange }) => {
  return (
    <div className="p-4 h-full flex flex-col">
      <div className="relative mb-4">
        <input
          type="text"
          placeholder="Search for a club..."
          value={searchTerm}
          onChange={(e) => onSearchTermChange(e.target.value)}
          className="w-full bg-gray-800 border border-gray-600 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
        />
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 flex-grow overflow-y-auto pr-2">
        {clubs.map((club) => (
          <button
            key={club.name}
            onClick={() => onSelectClub(club)}
            className={`flex flex-col items-center justify-center p-2 rounded-xl border-2 transition-all duration-200 ease-in-out transform hover:-translate-y-1 group ${
              selectedClub?.name === club.name
                ? 'border-purple-500 bg-purple-900/50 ring-2 ring-purple-500'
                : 'border-gray-700 bg-gray-800/60 hover:border-purple-400'
            }`}
          >
            <img 
              src={club.logo} 
              alt={`${club.name} logo`} 
              className="w-12 h-12 object-contain mb-2 transition-transform duration-300 group-hover:scale-110" 
              loading="lazy"
            />
            <span className="text-xs font-semibold text-center text-gray-200">{club.name}</span>
          </button>
        ))}
         {clubs.length === 0 && (
            <div className="col-span-full text-center py-10 text-gray-400">
                <p>No clubs found matching "{searchTerm}".</p>
            </div>
        )}
      </div>
    </div>
  );
};