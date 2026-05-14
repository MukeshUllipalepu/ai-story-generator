import { useState, useEffect } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { Moon, Sun, BookOpenText } from 'lucide-react';
import { motion } from 'framer-motion';

import StoryForm from './components/StoryForm';
import StoryDisplay from './components/StoryDisplay';
import StoryHistory from './components/StoryHistory';
import { generateStory } from './services/api';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentStory, setCurrentStory] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState([]);

  // Initialize dark mode & history from local storage
  useEffect(() => {
    // Check system preference or local storage for dark mode
    const storedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (storedTheme === 'dark' || (!storedTheme && prefersDark)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }

    // Load history
    const storedHistory = localStorage.getItem('storyHistory');
    if (storedHistory) {
      try {
        setHistory(JSON.parse(storedHistory));
      } catch (e) {
        console.error('Failed to parse history:', e);
      }
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleGenerateStory = async (formData) => {
    setIsLoading(true);
    setCurrentStory('');
    
    try {
      const result = await generateStory(formData);
      setCurrentStory(result.story);
      toast.success('Story generated successfully!');
      
      // Save to history
      const newHistoryItem = { ...formData, story: result.story, date: new Date().toISOString() };
      const updatedHistory = [newHistoryItem, ...history].slice(0, 10); // Keep last 10
      setHistory(updatedHistory);
      localStorage.setItem('storyHistory', JSON.stringify(updatedHistory));
      
    } catch (error) {
      toast.error(error.message || 'Something went wrong.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearStory = () => {
    setCurrentStory('');
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem('storyHistory');
    toast.success('History cleared!');
  };

  return (
    <div className="min-h-screen">
      <Toaster position="top-center" />
      
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/80 dark:bg-dark-bg/80 backdrop-blur-md border-b border-slate-200 dark:border-dark-border transition-colors">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-primary-600 dark:text-primary-500">
            <BookOpenText size={28} />
            <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100 hidden sm:block">
              AI Story Generator
            </h1>
          </div>
          
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
            title="Toggle Dark Mode"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-8 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">
            Bring your imagination to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-teal-400">life</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Create unique, magical stories in seconds. Just provide a topic, pick your style, and let AI do the rest.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <StoryForm onSubmit={handleGenerateStory} isLoading={isLoading} />
            <StoryDisplay story={currentStory} onClear={handleClearStory} />
          </div>
          
          <div className="lg:col-span-4">
            <StoryHistory 
              history={history} 
              onLoadStory={setCurrentStory} 
              onClearHistory={handleClearHistory} 
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
