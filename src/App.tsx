import { useState, useCallback } from 'react';
import type { GameState, Question, AnswerRecord } from './types';
import { generateQuiz } from './api/claude';
import HomeScreen from './components/HomeScreen';
import LoadingScreen from './components/LoadingScreen';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('home');
  const [topic, setTopic] = useState('');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (selectedTopic: string) => {
    setTopic(selectedTopic);
    setError(null);
    setGameState('loading');

    try {
      const quiz = await generateQuiz(selectedTopic);
      setQuestions(quiz);
      setCurrentIndex(0);
      setAnswers([]);
      setGameState('quiz');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate quiz. Please try again.');
      setGameState('home');
    }
  };

  const handleAnswer = useCallback((record: AnswerRecord) => {
    setAnswers(prev => [...prev, record]);
  }, []);

  const handleNext = useCallback((totalQuestions: number, idx: number) => {
    if (idx + 1 >= totalQuestions) {
      setGameState('results');
    } else {
      setCurrentIndex(idx + 1);
    }
  }, []);

  const handleRestart = () => {
    setGameState('home');
    setTopic('');
    setQuestions([]);
    setCurrentIndex(0);
    setAnswers([]);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100">
      {gameState === 'home' && (
        <HomeScreen onGenerate={handleGenerate} error={error} />
      )}
      {gameState === 'loading' && (
        <LoadingScreen topic={topic} />
      )}
      {gameState === 'quiz' && questions.length > 0 && (
        <QuizScreen
          key={currentIndex}
          question={questions[currentIndex]}
          questionNumber={currentIndex + 1}
          totalQuestions={questions.length}
          onAnswer={handleAnswer}
          onNext={() => handleNext(questions.length, currentIndex)}
        />
      )}
      {gameState === 'results' && (
        <ResultsScreen
          questions={questions}
          answers={answers}
          topic={topic}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
