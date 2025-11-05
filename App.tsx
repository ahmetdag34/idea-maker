
import React, { useState, useCallback } from 'react';
import { generateIdeas } from './services/geminiService';
import { SideHustleIdea } from './types';
import IdeaCard from './components/IdeaCard';
import Spinner from './components/Spinner';

const App: React.FC = () => {
  const [userInput, setUserInput] = useState<string>('');
  const [ideas, setIdeas] = useState<SideHustleIdea[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async () => {
    if (!userInput.trim()) {
      setError('Lütfen başlamak için bir şeyler yazın.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setIdeas([]);

    try {
      const result = await generateIdeas(userInput);
      setIdeas(result);
    } catch (err: any) {
      setError(err.message || 'Bir şeyler ters gitti.');
    } finally {
      setIsLoading(false);
    }
  }, [userInput]);
  
  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSubmit();
    }
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-slate-800 text-white font-sans p-4 sm:p-6 lg:p-8">
      <main className="max-w-4xl mx-auto">
        <header className="text-center my-8 md:my-12">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-200 to-slate-400 mb-4">
                Yan Gelir Fikir Üretici
            </h1>
            <span className="bg-cyan-500/10 text-cyan-400 text-xs font-medium px-2.5 py-1 rounded-full border border-cyan-400/20">
                Gemini AI Destekli
            </span>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-400">
                Yeteneklerinizi, ilgi alanlarınızı veya sahip olduğunuz araçları yazın, sizin için para kazanma fikirleri üretelim.
            </p>
        </header>

        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 shadow-2xl sticky top-4 z-10">
          <div className="flex flex-col md:flex-row gap-4">
            <textarea
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Örn: 'İyi derecede İngilizce biliyorum, arabam var ve evcil hayvanları seviyorum...'"
              className="w-full h-24 md:h-auto bg-slate-900 border border-slate-600 rounded-lg p-4 text-slate-200 placeholder-slate-500 focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-300 resize-none"
              disabled={isLoading}
            />
            <button
              onClick={handleSubmit}
              disabled={isLoading || !userInput}
              className="w-full md:w-auto flex-shrink-0 bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-600 disabled:cursor-not-allowed text-slate-900 font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:scale-100 flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Üretiliyor...
                </>
              ) : 'Fikir Üret'}
            </button>
          </div>
        </div>

        <div className="mt-10">
          {error && (
            <div className="bg-red-500/20 border border-red-500/50 text-red-300 p-4 rounded-lg text-center">
              {error}
            </div>
          )}
          {isLoading && <Spinner />}
          {!isLoading && ideas.length === 0 && !error && (
             <div className="text-center py-16 px-6 bg-slate-800/20 border border-dashed border-slate-700 rounded-2xl">
                <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                <h3 className="mt-2 text-xl font-semibold text-slate-300">Harika fikirler sizi bekliyor</h3>
                <p className="mt-1 text-sm text-slate-500">Yukarıdaki alana bir şeyler yazıp "Fikir Üret" butonuna tıklayın.</p>
             </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ideas.map((idea, index) => (
              <IdeaCard key={index} idea={idea} />
            ))}
          </div>
        </div>
        
        <footer className="text-center mt-12 mb-6">
            <p className="text-sm text-slate-500">
                Made with ❤️ by  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="font-medium text-slate-400 hover:text-cyan-400 transition-colors">DAFY</a>
            </p>
        </footer>
      </main>
    </div>
  );
};

export default App;
