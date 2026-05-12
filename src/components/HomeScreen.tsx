import { useState, type FormEvent } from 'react';

interface HomeScreenProps {
  onGenerate: (topic: string) => void;
  error: string | null;
}

const SUGGESTED_TOPICS = [
  { emoji: '🌍', label: 'World Geography' },
  { emoji: '🔬', label: 'Science Facts' },
  { emoji: '🎬', label: 'Movie Trivia' },
  { emoji: '🏆', label: 'Sports History' },
  { emoji: '🎵', label: 'Music Knowledge' },
  { emoji: '🍕', label: 'Food & Cuisine' },
  { emoji: '📚', label: 'Literature' },
  { emoji: '💻', label: 'Technology' },
  { emoji: '🦁', label: 'Animals' },
  { emoji: '🚀', label: 'Space Exploration' },
];

export default function HomeScreen({ onGenerate, error }: HomeScreenProps) {
  const [topic, setTopic] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = topic.trim();
    if (trimmed) onGenerate(trimmed);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-lg w-full">
        {/* Hero */}
        <div className="text-center mb-8 animate-fade-up">
          <div className="text-8xl mb-4 select-none">🧠</div>
          <h1 className="text-6xl font-black text-gray-800 mb-2 tracking-tight">QuizAI</h1>
          <p className="text-xl text-gray-500 font-bold">Learn anything. Test everything.</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl shadow-indigo-100 p-8 mb-6 animate-fade-up">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-black text-gray-500 uppercase tracking-widest mb-2">
                Pick your topic
              </label>
              <input
                type="text"
                value={topic}
                onChange={e => setTopic(e.target.value)}
                placeholder="e.g. Ancient Rome, Black Holes, Jazz..."
                maxLength={120}
                className="w-full px-5 py-4 text-lg rounded-2xl border-2 border-gray-200
                           focus:border-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-100
                           transition-all font-bold text-gray-800 bg-gray-50 placeholder:text-gray-300"
                autoFocus
              />
            </div>

            {error && (
              <div className="p-4 bg-red-50 border-2 border-red-200 rounded-2xl text-red-600 font-bold text-sm animate-bounce-in">
                ⚠️ {error}
              </div>
            )}

            <button
              type="submit"
              disabled={!topic.trim()}
              className="w-full py-5 rounded-2xl text-xl font-black text-white transition-all duration-200
                         disabled:opacity-40 disabled:cursor-not-allowed disabled:scale-100
                         hover:scale-[1.02] hover:shadow-lg active:scale-[0.97]"
              style={{
                background: topic.trim()
                  ? 'linear-gradient(135deg, #58CC02, #3a9e00)'
                  : '#d1d5db',
                boxShadow: topic.trim() ? '0 8px 24px rgba(88,204,2,0.35)' : 'none',
              }}
            >
              ✨ Generate My Quiz
            </button>
          </form>
        </div>

        {/* Suggested topics */}
        <div className="animate-fade-up">
          <p className="text-center text-sm font-black text-gray-400 uppercase tracking-widest mb-3">
            Or pick one
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {SUGGESTED_TOPICS.map(({ emoji, label }) => (
              <button
                key={label}
                onClick={() => setTopic(label)}
                className="px-4 py-2 bg-white rounded-full text-sm font-bold text-gray-600
                           hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200
                           transition-all shadow-sm hover:shadow border border-gray-100 hover:scale-105 active:scale-95"
              >
                {emoji} {label}
              </button>
            ))}
          </div>
        </div>

        {/* Footer note */}
        <p className="text-center text-xs text-gray-300 font-bold mt-8">
          Powered by Claude AI · 10 questions · 20 seconds each
        </p>
      </div>
    </div>
  );
}
