
import React from 'react';
import { MagicWandIcon } from './icons/MagicWandIcon';

interface PromptFormProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export const PromptForm: React.FC<PromptFormProps> = ({ prompt, setPrompt, onSubmit, isLoading }) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onSubmit();
    }
  };
    
  return (
    <section className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl shadow-2xl p-6 sm:p-8">
      <div className="flex flex-col gap-4">
        <label htmlFor="prompt-input" className="text-lg font-medium text-gray-300">
          מה תרצו לבנות היום?
        </label>
        <textarea
          id="prompt-input"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="לדוגמה: 'דף נחיתה מודרני לאפליקציית מדיטציה', 'פורטפוליו צילום מינימליסטי'..."
          className="w-full h-32 p-4 bg-gray-900/70 border border-gray-600 rounded-lg resize-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 placeholder-gray-500"
          disabled={isLoading}
        />
        <button
          onClick={onSubmit}
          disabled={isLoading}
          className="group relative inline-flex items-center justify-center px-8 py-3 h-14 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg shadow-lg overflow-hidden transition-all duration-300 ease-in-out hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
        >
          <span className="absolute inset-0 bg-black opacity-20 group-hover:opacity-0 transition-opacity duration-300"></span>
          <MagicWandIcon className="w-6 h-6 mr-3 transition-transform duration-300 group-hover:rotate-12" />
          {isLoading ? 'יוצר קסם...' : 'צור את הדף'}
        </button>
        <p className="text-xs text-center text-gray-500">טיפ: אפשר להשתמש ב-Ctrl/Cmd + Enter כדי לשלוח.</p>
      </div>
    </section>
  );
};
