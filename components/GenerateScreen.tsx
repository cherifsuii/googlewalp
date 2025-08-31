import React from 'react';
import { DeviceSelector } from './DeviceSelector';
import type { DeviceType } from '../types';

interface GenerateScreenProps {
  selectedDevice: DeviceType;
  onSelectDevice: (device: DeviceType) => void;
  resolution: { width: number; height: number };
  onGenerate: () => void;
  isLoading: boolean;
}

export const GenerateScreen: React.FC<GenerateScreenProps> = ({
  selectedDevice,
  onSelectDevice,
  resolution,
  onGenerate,
  isLoading,
}) => {
  return (
    <div className="p-4 h-full flex flex-col justify-between">
      <div className="space-y-6">
        <h2 className="text-lg font-bold text-center text-gray-300">Final Step: Choose Device</h2>
        <DeviceSelector
          selectedDevice={selectedDevice}
          onSelectDevice={onSelectDevice}
          resolution={resolution}
        />
      </div>
      <div className="text-center mt-6">
        <button
          onClick={onGenerate}
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-4 px-10 rounded-full text-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-500/50"
        >
          {isLoading ? 'Generating...' : '✨ Generate Wallpaper'}
        </button>
      </div>
    </div>
  );
};