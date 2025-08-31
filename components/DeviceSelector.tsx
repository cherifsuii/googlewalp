import React from 'react';
import type { DeviceType } from '../types';

interface DeviceSelectorProps {
  selectedDevice: DeviceType;
  onSelectDevice: (device: DeviceType) => void;
  resolution: { width: number; height: number };
}

export const DeviceSelector: React.FC<DeviceSelectorProps> = ({ selectedDevice, onSelectDevice, resolution }) => {
  const devices: { id: DeviceType; name: string; icon: React.ReactElement, resolutionText: string }[] = [
    { id: 'desktop', name: 'Desktop', icon: <DesktopIcon />, resolutionText: `${resolution.width}x${resolution.height}` },
    { id: 'phone', name: 'Phone', icon: <PhoneIcon />, resolutionText: '1080x1920' },
  ];

  return (
    <div>
      <div className="grid grid-cols-2 gap-4">
        {devices.map((device) => (
          <button
            key={device.id}
            onClick={() => onSelectDevice(device.id)}
            className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-200 ease-in-out ${
              selectedDevice === device.id
                ? 'border-purple-500 bg-purple-900/50 ring-2 ring-purple-500'
                : 'border-gray-700 bg-gray-800/60 hover:border-purple-400'
            }`}
          >
            {device.icon}
            <span className="font-semibold text-base mt-2">{device.name}</span>
            <p className="text-xs text-gray-400">({device.resolutionText})</p>
          </button>
        ))}
      </div>
    </div>
  );
};

const DesktopIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const PhoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
);