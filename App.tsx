
import React, { useState, useCallback } from 'react';
import { PromptForm } from './components/PromptForm';
import { HtmlPreview } from './components/HtmlPreview';
import { LoadingIndicator } from './components/LoadingIndicator';
import { generateHtmlPage } from './services/geminiService';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [generatedHtml, setGeneratedHtml] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim()) {
      setError('הפרומפט לא יכול להיות ריק.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedHtml('');

    try {
      const html = await generateHtmlPage(prompt);
      setGeneratedHtml(html);
    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : 'אירעה שגיאה לא צפויה.';
      setError(`שגיאה ביצירת הדף: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [prompt]);

  return (
    <div className="bg-gray-900 min-h-screen text-white font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8" dir="rtl">
      <div className="w-full max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
              מחולל דפי HTML בעזרת AI
            </span>
          </h1>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            הכניסו תיאור לדף החלומות שלכם, והבינה המלאכותית תבנה עבורכם דף HTML מרהיב, רספונסיבי ואנימטיבי עם תמונות מתאימות.
          </p>
        </header>

        <main className="flex flex-col gap-8">
          <PromptForm
            prompt={prompt}
            setPrompt={setPrompt}
            onSubmit={handleGenerate}
            isLoading={isLoading}
          />

          {error && (
            <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center" role="alert">
              <strong className="font-bold">שגיאה!</strong>
              <span className="block sm:inline ml-2">{error}</span>
            </div>
          )}

          {isLoading && <LoadingIndicator />}

          {generatedHtml && !isLoading && <HtmlPreview htmlContent={generatedHtml} />}
        </main>
        
        <footer className="text-center mt-12 text-gray-500 text-sm">
            <p>נוצר בעזרת Gemini API ו-React</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
