import React from 'react';

type Step = 'club' | 'style' | 'generate';

interface BottomNavProps {
  currentStep: Step;
  setCurrentStep: (step: Step) => void;
  clubSelected: boolean;
  styleSelected: boolean;
}

const NavButton: React.FC<{
  icon: React.ReactElement;
  label: string;
  isActive: boolean;
  isDisabled: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, isDisabled, onClick }) => {
  return (
    <button
      onClick={onClick}
      disabled={isDisabled}
      className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200 ${
        isActive ? 'text-purple-400' : 'text-gray-500'
      } ${!isDisabled ? 'hover:text-purple-300' : 'cursor-not-allowed'}`}
    >
      {icon}
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
};

export const BottomNav: React.FC<BottomNavProps> = ({ currentStep, setCurrentStep, clubSelected, styleSelected }) => {
  const navItems = [
    {
      step: 'club',
      label: 'Club',
      icon: <BallIcon />,
      isDisabled: false,
    },
    {
      step: 'style',
      label: 'Style',
      icon: <BrushIcon />,
      isDisabled: !clubSelected,
    },
    {
      step: 'generate',
      label: 'Generate',
      icon: <SparklesIcon />,
      isDisabled: !clubSelected || !styleSelected,
    },
  ];

  return (
    <nav className="flex justify-around items-center bg-gray-900 border-t border-gray-800">
      {navItems.map((item) => (
        <NavButton
          key={item.step}
          label={item.label}
          icon={item.icon}
          isActive={currentStep === item.step}
          isDisabled={item.isDisabled}
          onClick={() => setCurrentStep(item.step as Step)}
        />
      ))}
    </nav>
  );
};

const BallIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-2-11h4v2h-4v-2zm-2 4h8v2H8v-2z" />
  </svg>
);
const BrushIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" />
  </svg>
);
const SparklesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6.343 6.343l2.829 2.829m11.314-2.829l-2.829 2.829M12 2v4m0 16v4m-3.657-3.657l-2.829-2.829m14.142 0l-2.829-2.829M12 8a4 4 0 100 8 4 4 0 000-8z" />
  </svg>
);