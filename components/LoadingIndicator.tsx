
import React, { useState, useEffect } from 'react';

const loadingMessages = [
  'מצית את הדמיון...',
  'רוקם פיקסלים לעיצוב...',
  'בונה את יסודות ה-HTML...',
  'מוסיף צבעים עם Tailwind...',
  'שותל תמונות קסומות...',
  'מלטש אנימציות אחרונות...',
  'כמעט מוכן!'
];

export const LoadingIndicator: React.FC = () => {
    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setMessageIndex(prevIndex => (prevIndex + 1) % loadingMessages.length);
        }, 2500);

        return () => clearInterval(interval);
    }, []);

  return (
    <div className="flex flex-col items-center justify-center gap-6 p-8 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl shadow-2xl">
      <div className="relative w-24 h-24">
        <div className="absolute inset-0 border-4 border-purple-500 rounded-full animate-spin border-t-transparent"></div>
        <div className="absolute inset-2 border-4 border-pink-500 rounded-full animate-spin-reverse border-t-transparent"></div>
      </div>
      <div className="text-center">
        <p className="text-xl font-semibold text-gray-200">הבינה המלאכותית עובדת במרץ...</p>
        <p className="text-gray-400 mt-2 transition-opacity duration-500">{loadingMessages[messageIndex]}</p>
      </div>
       <style>{`
        @keyframes spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .animate-spin-reverse {
          animation: spin-reverse 2s linear infinite;
        }
        .animate-fade-in {
            animation: fadeIn 0.5s ease-in-out;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};
