
import React, { useState, useCallback, useRef } from 'react';
import { ClipboardIcon } from './icons/ClipboardIcon';
import { CheckIcon } from './icons/CheckIcon';

interface HtmlPreviewProps {
  htmlContent: string;
}

export const HtmlPreview: React.FC<HtmlPreviewProps> = ({ htmlContent }) => {
  const [isCopied, setIsCopied] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(htmlContent).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    });
  }, [htmlContent]);

  return (
    <section className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl shadow-2xl overflow-hidden animate-fade-in">
      <div className="p-4 bg-gray-900/50 flex justify-between items-center border-b border-gray-700">
        <h2 className="text-lg font-semibold text-gray-200">תצוגה מקדימה</h2>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-lg transition-all duration-200 disabled:opacity-50"
          disabled={isCopied}
        >
          {isCopied ? (
            <>
              <CheckIcon className="w-5 h-5 text-green-400" />
              <span>הועתק!</span>
            </>
          ) : (
            <>
              <ClipboardIcon className="w-5 h-5" />
              <span>העתק קוד</span>
            </>
          )}
        </button>
      </div>
      <div className="w-full h-[70vh] bg-white">
        <iframe
          ref={iframeRef}
          srcDoc={htmlContent}
          title="Generated HTML Preview"
          className="w-full h-full border-0"
          sandbox="allow-scripts allow-same-origin"
        />
      </div>
    </section>
  );
};
