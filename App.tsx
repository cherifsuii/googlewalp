import React, { useState, useEffect, useCallback } from 'react';
import { FootballClub, WallpaperStyle, DeviceType } from './types';
import { footballClubs, wallpaperStyles } from './constants';
import { generateWallpaperPrompt, generateImage } from './services/geminiService';
import { ClubSelector } from './components/ClubSelector';
import { StyleSelector } from './components/StyleSelector';
import { WallpaperDisplay } from './components/WallpaperDisplay';
import { LoadingSpinner } from './components/LoadingSpinner';
import { BottomNav } from './components/BottomNav';
import { GenerateScreen } from './components/GenerateScreen';

type Step = 'club' | 'style' | 'generate';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<Step>('club');
  const [selectedClub, setSelectedClub] = useState<FootballClub | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<WallpaperStyle | null>(null);
  const [selectedDevice, setSelectedDevice] = useState<DeviceType>('desktop');
  const [imageUrl, setImageUrl] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [screenResolution, setScreenResolution] = useState<{ width: number; height: number }>({ width: 0, height: 0 });
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setScreenResolution({
      width: window.screen.width,
      height: window.screen.height
    });
  }, []);
  
  const handleReset = () => {
    setCurrentStep('club');
    setSelectedClub(null);
    setSelectedStyle(null);
    setSelectedDevice('desktop');
    setImageUrl('');
    setIsLoading(false);
    setError(null);
    setSearchTerm('');
  };

  const handleGenerateWallpaper = useCallback(async () => {
    if (!selectedClub || !selectedStyle) {
      setError('Please select a football club and a style.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setImageUrl('');

    try {
      const resolution = selectedDevice === 'phone' 
        ? { width: 1080, height: 1920 } 
        : { width: screenResolution.width, height: screenResolution.height };

      const aspectRatio = selectedDevice === 'phone' ? '9:16' : '16:9';

      const prompt = await generateWallpaperPrompt(selectedClub, selectedStyle, resolution);
      const generatedImageUrl = await generateImage(prompt, aspectRatio);
      setImageUrl(generatedImageUrl);

    } catch (err) {
      console.error(err);
      setError('Failed to generate wallpaper. Please check the API key and try again.');
    } finally {
      setIsLoading(false);
    }
  }, [selectedClub, selectedStyle, selectedDevice, screenResolution]);
  
  const filteredClubs = footballClubs.filter(club =>
    club.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderContent = () => {
    if (isLoading) return <LoadingSpinner />;
    if (error) return (
      <div className="flex flex-col items-center justify-center h-full text-center p-4">
        <p className="text-red-400 bg-red-900/50 p-4 rounded-lg">{error}</p>
        <button onClick={handleReset} className="mt-4 bg-purple-600 px-4 py-2 rounded-lg">Try Again</button>
      </div>
    );
    if (imageUrl) return <WallpaperDisplay imageUrl={imageUrl} clubName={selectedClub?.name || 'Wallpaper'} onReset={handleReset} />;
    
    switch(currentStep) {
      case 'club':
        return <ClubSelector
          clubs={filteredClubs}
          selectedClub={selectedClub}
          onSelectClub={(club) => {
            setSelectedClub(club);
            setCurrentStep('style');
          }}
          searchTerm={searchTerm}
          onSearchTermChange={setSearchTerm}
        />;
      case 'style':
        return <StyleSelector
          styles={wallpaperStyles}
          selectedStyle={selectedStyle}
          onSelectStyle={(style) => {
            setSelectedStyle(style);
            setCurrentStep('generate');
          }}
        />;
      case 'generate':
        return <GenerateScreen
          selectedDevice={selectedDevice}
          onSelectDevice={setSelectedDevice}
          resolution={screenResolution}
          onGenerate={handleGenerateWallpaper}
          isLoading={isLoading}
        />;
      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-md h-[90vh] max-h-[800px] bg-black border-4 border-gray-700 rounded-3xl shadow-2xl overflow-hidden flex flex-col font-sans">
      <header className="text-center py-4 border-b border-gray-800">
        <h1 className="text-xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
          AI Wallpaper Generator
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          Created by cherif tas. For custom apps, contact on Telegram:{' '}
          <a href="https://t.me/Tascherif" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:underline">
            @Tascherif
          </a>
        </p>
      </header>

      <main className="flex-grow overflow-y-auto p-1 bg-gray-900/30">
        {renderContent()}
      </main>
      
      {!isLoading && !imageUrl && !error && (
        <BottomNav 
          currentStep={currentStep}
          setCurrentStep={setCurrentStep}
          clubSelected={!!selectedClub}
          styleSelected={!!selectedStyle}
        />
      )}
    </div>
  );
};

export default App;