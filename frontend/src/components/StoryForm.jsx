import { useState } from 'react';
import { Sparkles } from 'lucide-react';

const genres = ['Fantasy', 'Sci-Fi', 'Mystery', 'Romance', 'Horror', 'Adventure', 'Comedy', 'Drama'];
const moods = ['Happy', 'Sad', 'Suspenseful', 'Inspirational', 'Spooky', 'Romantic', 'Humorous', 'Dark'];
const lengths = ['Short', 'Medium', 'Long'];

const StoryForm = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    topic: '',
    genre: 'Fantasy',
    mood: 'Happy',
    length: 'Short'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.topic.trim()) return;
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-dark-surface p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-dark-border">
      <div className="space-y-5">
        <div>
          <label htmlFor="topic" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            What should the story be about?
          </label>
          <input
            type="text"
            id="topic"
            name="topic"
            required
            value={formData.topic}
            onChange={handleChange}
            placeholder="e.g., A robot learning to paint..."
            className="input-field"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="genre" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Genre
            </label>
            <select
              id="genre"
              name="genre"
              value={formData.genre}
              onChange={handleChange}
              className="input-field"
            >
              {genres.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="mood" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Mood
            </label>
            <select
              id="mood"
              name="mood"
              value={formData.mood}
              onChange={handleChange}
              className="input-field"
            >
              {moods.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="length" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Length
            </label>
            <select
              id="length"
              name="length"
              value={formData.length}
              onChange={handleChange}
              className="input-field"
            >
              {lengths.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading || !formData.topic.trim()}
          className="w-full btn-primary py-3 mt-4 text-lg"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating Magic...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Sparkles size={20} />
              Generate Story
            </span>
          )}
        </button>
      </div>
    </form>
  );
};

export default StoryForm;
