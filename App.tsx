
import React, { useState, useCallback } from 'react';
import MoodInput from './components/MoodInput';
import GenerationOutput from './components/GenerationOutput';
import StreakTracker from './components/StreakTracker';
import { generateContentForMood } from './services/geminiService';
import { useStreak } from './hooks/useStreak';
import type { GenerationResult } from './types';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [streak, updateStreak] = useStreak();

  const handleGenerate = useCallback(async (mood: string) => {
    setIsLoading(true);
    setError(null);
    setResult(null); 
    try {
      const generatedResult = await generateContentForMood(mood);
      setResult(generatedResult);
      updateStreak();
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [updateStreak]);

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans">
      <div 
        className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-purple-900/50 to-slate-900 p-4 sm:p-8 flex flex-col items-center"
        style={{
          animation: 'gradient-bg 15s ease infinite',
          backgroundSize: '400% 400%'
        }}
      >
        <style>
        {`
          @keyframes gradient-bg {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
        </style>
        <header className="w-full flex justify-between items-center max-w-6xl mx-auto mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
            AI Mood Melody
          </h1>
          <StreakTracker streak={streak} />
        </header>

        <main className="flex flex-col items-center justify-center w-full flex-grow space-y-12">
          <MoodInput onSubmit={handleGenerate} isLoading={isLoading} />
          <div className="w-full flex-grow flex items-center justify-center p-4">
            <GenerationOutput isLoading={isLoading} error={error} result={result} />
          </div>
        </main>
        
        <footer className="text-center text-gray-500 text-sm mt-8">
          <p>Powered by Gemini AI. Create your own vibe, one mood at a time.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
