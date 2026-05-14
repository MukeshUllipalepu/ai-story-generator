import { Clock, ChevronRight, Trash2 } from 'lucide-react';

const StoryHistory = ({ history, onLoadStory, onClearHistory }) => {
  if (!history || history.length === 0) return null;

  return (
    <div className="card mt-8 p-6">
      <div className="flex justify-between items-center mb-4 border-b border-slate-200 dark:border-dark-border pb-4">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <Clock size={20} className="text-primary-500" />
          Recent Stories
        </h3>
        <button
          onClick={onClearHistory}
          className="text-sm text-red-500 hover:text-red-600 flex items-center gap-1 transition-colors"
          title="Clear History"
        >
          <Trash2 size={16} />
          <span className="hidden sm:inline">Clear All</span>
        </button>
      </div>
      
      <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
        {history.map((item, index) => (
          <button
            key={index}
            onClick={() => onLoadStory(item.story)}
            className="w-full text-left p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-primary-200 dark:hover:border-primary-800 hover:bg-primary-50 dark:hover:bg-slate-800 transition-all group flex justify-between items-center"
          >
            <div className="truncate pr-4">
              <p className="font-medium text-slate-800 dark:text-slate-200 truncate">
                {item.topic}
              </p>
              <div className="flex gap-2 mt-1 text-xs text-slate-500 dark:text-slate-400">
                <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">{item.genre}</span>
                <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">{item.mood}</span>
              </div>
            </div>
            <ChevronRight size={18} className="text-slate-300 group-hover:text-primary-500 transition-colors flex-shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default StoryHistory;
