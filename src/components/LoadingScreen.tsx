interface LoadingScreenProps {
  topic: string;
}

const MESSAGES = [
  'Consulting the knowledge gods...',
  'Brewing up brain teasers...',
  'Crafting fiendishly clever questions...',
  'Searching the depths of wisdom...',
  'Assembling your quiz adventure...',
  'Waking the quiz oracle...',
];

// Stable random message per render
const message = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];

export default function LoadingScreen({ topic }: LoadingScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        {/* Pulsing brain */}
        <div className="relative inline-block mb-8">
          <div className="absolute inset-0 rounded-full bg-indigo-200 animate-pulse-ring" />
          <div className="text-8xl animate-spin-slow relative select-none">🧠</div>
        </div>

        <h2 className="text-3xl font-black text-gray-800 mb-3">{message}</h2>

        <p className="text-lg font-bold text-gray-500 mb-8">
          Building a quiz about{' '}
          <span className="text-indigo-600">"{topic}"</span>
        </p>

        {/* Bouncing dots */}
        <div className="flex justify-center gap-3">
          {[0, 1, 2, 3].map(i => (
            <div
              key={i}
              className="w-3 h-3 rounded-full bg-indigo-400 animate-bounce"
              style={{ animationDelay: `${i * 0.12}s` }}
            />
          ))}
        </div>

        <p className="text-sm font-bold text-gray-300 mt-8">
          This usually takes 5–10 seconds
        </p>
      </div>
    </div>
  );
}
