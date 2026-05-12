import { useState, useEffect, useRef } from 'react';
import type { Question, AnswerRecord } from '../types';

interface QuizScreenProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (record: AnswerRecord) => void;
  onNext: () => void;
}

const LABELS = ['A', 'B', 'C', 'D'];
const TIMER_SECONDS = 20;

const OPTION_BASE_COLORS = [
  { bg: '#EEF2FF', border: '#C7D2FE', hover: '#E0E7FF', label: '#818CF8' },
  { bg: '#FDF4FF', border: '#E9D5FF', hover: '#F3E8FF', label: '#C084FC' },
  { bg: '#FFF7ED', border: '#FED7AA', hover: '#FFEDD5', label: '#FB923C' },
  { bg: '#F0FFFE', border: '#99F6E4', hover: '#CCFBF1', label: '#2DD4BF' },
];

export default function QuizScreen({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
  onNext,
}: QuizScreenProps) {
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const [answered, setAnswered] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [animatingOption, setAnimatingOption] = useState<number | null>(null);

  // Keep latest callback in a ref to avoid stale closure in timer
  const onAnswerRef = useRef(onAnswer);
  const questionIndexRef = useRef(questionNumber - 1);
  useEffect(() => {
    onAnswerRef.current = onAnswer;
    questionIndexRef.current = questionNumber - 1;
  });

  // Countdown timer
  useEffect(() => {
    if (answered) return;
    if (timeLeft === 0) {
      setAnswered(true);
      onAnswerRef.current({
        questionIndex: questionIndexRef.current,
        selectedAnswer: null,
        correct: false,
      });
      return;
    }
    const id = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    return () => clearTimeout(id);
  }, [timeLeft, answered]);

  const handleSelect = (index: number) => {
    if (answered) return;
    setSelected(index);
    setAnswered(true);
    setAnimatingOption(index);
    onAnswerRef.current({
      questionIndex: questionIndexRef.current,
      selectedAnswer: index,
      correct: index === question.correct,
    });
  };

  const isCorrect = selected === question.correct;
  const timedOut = answered && selected === null;
  const timerPercent = (timeLeft / TIMER_SECONDS) * 100;
  const progressPercent = (questionNumber / totalQuestions) * 100;

  const timerColor =
    timeLeft <= 5 ? '#EF4444' : timeLeft <= 10 ? '#F97316' : '#58CC02';

  const getOptionStyle = (index: number) => {
    if (!answered) {
      return {
        backgroundColor: OPTION_BASE_COLORS[index].bg,
        borderColor: OPTION_BASE_COLORS[index].border,
        color: '#1f2937',
      };
    }
    if (index === question.correct) {
      return { backgroundColor: '#DCFCE7', borderColor: '#22C55E', color: '#15803D' };
    }
    if (index === selected && index !== question.correct) {
      return { backgroundColor: '#FEE2E2', borderColor: '#EF4444', color: '#B91C1C' };
    }
    return { backgroundColor: '#F9FAFB', borderColor: '#E5E7EB', color: '#9CA3AF' };
  };

  const getLabelStyle = (index: number) => {
    if (!answered) {
      return { backgroundColor: OPTION_BASE_COLORS[index].label + '25', color: OPTION_BASE_COLORS[index].label };
    }
    if (index === question.correct) return { backgroundColor: '#22C55E', color: 'white' };
    if (index === selected && index !== question.correct) return { backgroundColor: '#EF4444', color: 'white' };
    return { backgroundColor: '#E5E7EB', color: '#9CA3AF' };
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">

        {/* Top bar: progress + timer */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-sm font-black text-gray-500">
                Question <span className="text-indigo-600">{questionNumber}</span> / {totalQuestions}
              </span>
              <span className="text-sm font-black text-gray-400">
                {Math.round(progressPercent)}% done
              </span>
            </div>
            <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700 ease-out"
                style={{
                  width: `${progressPercent}%`,
                  background: 'linear-gradient(90deg, #818CF8, #A78BFA)',
                }}
              />
            </div>
          </div>

          {/* Circular countdown timer */}
          <div className="relative w-16 h-16 flex-shrink-0">
            <svg className="w-16 h-16 -rotate-90" viewBox="0 0 56 56">
              <circle cx="28" cy="28" r="23" fill="none" stroke="#E5E7EB" strokeWidth="5" />
              <circle
                cx="28" cy="28" r="23"
                fill="none"
                stroke={timerColor}
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 23}`}
                strokeDashoffset={`${2 * Math.PI * 23 * (1 - timerPercent / 100)}`}
                style={{ transition: 'stroke-dashoffset 1s linear, stroke 0.5s ease' }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span
                className="text-base font-black transition-colors duration-500"
                style={{ color: timerColor }}
              >
                {timeLeft}
              </span>
            </div>
          </div>
        </div>

        {/* Question card */}
        <div className="bg-white rounded-3xl shadow-xl shadow-indigo-100 p-8 mb-4 animate-bounce-in">
          <p className="text-xs font-black text-indigo-400 uppercase tracking-widest mb-3">
            Question {questionNumber}
          </p>
          <h2 className="text-2xl font-black text-gray-800 leading-snug mb-8">
            {question.question}
          </h2>

          <div className="grid gap-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleSelect(index)}
                disabled={answered}
                className="w-full p-4 rounded-2xl border-2 text-left flex items-center gap-4
                           transition-all duration-200 font-bold text-base
                           disabled:cursor-default"
                style={{
                  ...getOptionStyle(index),
                  transform:
                    !answered
                      ? undefined
                      : index === question.correct
                      ? 'scale(1.01)'
                      : index === selected && !isCorrect && animatingOption === index
                      ? undefined
                      : undefined,
                  animation:
                    answered && index === selected && !isCorrect
                      ? 'shake 0.45s cubic-bezier(0.36, 0.07, 0.19, 0.97)'
                      : answered && index === question.correct
                      ? 'bounceIn 0.4s cubic-bezier(0.36, 0.07, 0.19, 0.97)'
                      : undefined,
                }}
              >
                {/* Letter label */}
                <span
                  className="w-10 h-10 rounded-xl flex items-center justify-center
                             text-base font-black flex-shrink-0 transition-all duration-200"
                  style={getLabelStyle(index)}
                >
                  {answered && index === question.correct
                    ? '✓'
                    : answered && index === selected && !isCorrect
                    ? '✗'
                    : LABELS[index]}
                </span>
                <span className="flex-1">{option}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Feedback panel */}
        {answered && (
          <div
            className="rounded-3xl p-5 mb-4 animate-fade-up"
            style={{
              backgroundColor: timedOut ? '#FFF7ED' : isCorrect ? '#F0FDF4' : '#FEF2F2',
              borderWidth: 2,
              borderStyle: 'solid',
              borderColor: timedOut ? '#FED7AA' : isCorrect ? '#BBF7D0' : '#FECACA',
            }}
          >
            <div className="flex items-start gap-4">
              <span className="text-3xl select-none flex-shrink-0 mt-0.5">
                {timedOut ? '⏰' : isCorrect ? '🎉' : '😅'}
              </span>
              <div>
                <p
                  className="text-lg font-black mb-1"
                  style={{ color: timedOut ? '#EA580C' : isCorrect ? '#16A34A' : '#DC2626' }}
                >
                  {timedOut
                    ? "Time's up!"
                    : isCorrect
                    ? 'Correct! Well done!'
                    : `Not quite — the answer was "${question.options[question.correct]}"`}
                </p>
                <p className="text-gray-600 font-bold text-sm leading-relaxed">
                  💡 {question.explanation}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Next button */}
        {answered && (
          <button
            onClick={onNext}
            className="w-full py-5 rounded-2xl text-xl font-black text-white
                       hover:scale-[1.02] active:scale-[0.97] transition-all duration-200
                       animate-fade-up"
            style={{
              background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
              boxShadow: '0 8px 24px rgba(99,102,241,0.35)',
            }}
          >
            {questionNumber === totalQuestions ? '🏆 See My Results' : 'Next Question →'}
          </button>
        )}
      </div>
    </div>
  );
}
