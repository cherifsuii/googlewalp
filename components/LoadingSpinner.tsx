import React from 'react';

const messages = [
    "Contacting the creative AI...",
    "Painting digital masterpieces...",
    "Weaving pixels into art...",
    "Generating club legends...",
    "This can take a moment, great art needs time!",
    "Finalizing the details..."
];

export const LoadingSpinner: React.FC = () => {
    const [message, setMessage] = React.useState(messages[0]);

    React.useEffect(() => {
        const intervalId = setInterval(() => {
            setMessage(prevMessage => {
                const currentIndex = messages.indexOf(prevMessage);
                const nextIndex = (currentIndex + 1) % messages.length;
                return messages[nextIndex];
            });
        }, 3000);

        return () => clearInterval(intervalId);
    }, []);

    return (
        <div className="h-full flex flex-col items-center justify-center space-y-4">
            <div className="w-16 h-16 border-4 border-t-4 border-gray-600 border-t-purple-500 rounded-full animate-spin"></div>
            <p className="text-lg text-gray-300 animate-pulse text-center px-4">{message}</p>
        </div>
    );
};