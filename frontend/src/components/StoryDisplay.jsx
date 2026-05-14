import { useState, useEffect } from 'react';
import { Copy, Download, Trash2, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const StoryDisplay = ({ story, onClear }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copied, setCopied] = useState(false);

  // Typing effect
  useEffect(() => {
    if (!story) {
      setDisplayedText('');
      return;
    }

    setDisplayedText('');
    setIsTyping(true);
    let i = 0;
    
    const typingInterval = setInterval(() => {
      if (i < story.length) {
        setDisplayedText((prev) => prev + story.charAt(i));
        i++;
      } else {
        clearInterval(typingInterval);
        setIsTyping(false);
      }
    }, 20); // Speed of typing

    return () => clearInterval(typingInterval);
  }, [story]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(story);
      setCopied(true);
      toast.success('Story copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error('Failed to copy story.');
    }
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([story], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = "ai_story.txt";
    document.body.appendChild(element); // Required for this to work in FireFox
    element.click();
    document.body.removeChild(element);
    toast.success('Story downloaded!');
  };

  if (!story && !isTyping) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-8 card p-6"
    >
      <div className="flex justify-between items-center mb-4 pb-4 border-b border-slate-200 dark:border-dark-border">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          Your Generated Story
        </h2>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="p-2 text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg transition-colors"
            title="Copy to clipboard"
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
          </button>
          <button
            onClick={handleDownload}
            className="p-2 text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg transition-colors"
            title="Download as TXT"
          >
            <Download size={18} />
          </button>
          <button
            onClick={onClear}
            className="p-2 text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg transition-colors"
            title="Clear Story"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
      
      <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
        {displayedText}
        {isTyping && <span className="inline-block w-2 h-4 ml-1 bg-primary-500 animate-pulse"></span>}
      </div>
    </motion.div>
  );
};

export default StoryDisplay;
