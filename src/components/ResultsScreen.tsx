import type { Question, AnswerRecord } from '../types';
import Confetti from './Confetti';

interface ResultsScreenProps {
  questions: Question[];
  answers: AnswerRecord[];
  topic: string;
  onRestart: () => void;
}

interface GradeInfo {
  grade: string;
  label: string;
  emoji: string;
  color: string;
  bg: string;
}

function getGrade(score: number): GradeInfo {
  if (score === 10) return { grade: 'S', label: 'PERFECT!', emoji: '👑', color: '#D97706', bg: '#FFFBEB' };
  if (score >= 9)  return { grade: 'A+', label: 'Outstanding!', emoji: '🌟', color: '#16A34A', bg: '#F0FDF4' };
  if (score >= 8)  return { grade: 'A',  label: 'Excellent!', emoji: '🎉', color: '#16A34A', bg: '#F0FDF4' };
  if (score >= 7)  return { grade: 'B+', label: 'Great job!', emoji: '😊', color: '#2563EB', bg: '#EFF6FF' };
  if (score >= 6)  return { grade: 'B',  label: 'Good work!', emoji: '👍', color: '#2563EB', bg: '#EFF6FF' };
  if (score >= 5)  return { grade: 'C+', label: 'Not bad!', emoji: '🤔', color: '#D97706', bg: '#FFFBEB' };
  if (score >= 4)  return { grade: 'C',  label: 'Keep at it!', emoji: '📚', color: '#D97706', bg: '#FFFBEB' };
  if (score >= 3)  return { grade: 'D',  label: 'Keep studying!', emoji: '💪', color: '#EA580C', bg: '#FFF7ED' };
  return { grade: 'F', label: 'Practice makes perfect!', emoji: '🔥', color: '#DC2626', bg: '#FEF2F2' };
}

export default function ResultsScreen({ questions, answers, topic, onRestart }: ResultsScreenProps) {
  const score = answers.filter(a => a.correct).length;
  const { grade, label, emoji, color, bg } = getGrade(score);
  const pct = Math.round((score / questions.length) * 100);
  const showConfetti = score >= 7;

  const barColor =
    score >= 7 ? '#58CC02' : score >= 5 ? '#F97316' : '#EF4444';

  return (
    <div className="min-h-screen py-8 px-4">
      {showConfetti && <Confetti />}

      <div className="max-w-2xl mx-auto space-y-6">

        {/* Score hero card */}
        <div
          className="bg-white rounded-3xl shadow-xl shadow-indigo-100 p-8 text-center animate-bounce-in"
        >
          <div className="text-6xl mb-3 select-none">{emoji}</div>
          <h2 className="text-4xl font-black text-gray-800 mb-1">{label}</h2>
          <p className="text-gray-400 font-bold mb-6">Quiz on <span className="text-indigo-500">"{topic}"</span></p>

          <div className="flex items-center justify-center gap-8 mb-6">
            <div>
              <div className="text-6xl font-black text-gray-800 leading-none">
                {score}
                <span className="text-3xl text-gray-300">/{questions.length}</span>
              </div>
              <div className="text-xs font-black text-gray-400 uppercase tracking-widest mt-1">Score</div>
            </div>

            <div className="w-px h-16 bg-gray-100" />

            <div>
              <div className="text-6xl font-black leading-none" style={{ color }}>{grade}</div>
              <div className="text-xs font-black text-gray-400 uppercase tracking-widest mt-1">Grade</div>
            </div>

            <div className="w-px h-16 bg-gray-100" />

            <div>
              <div className="text-6xl font-black text-gray-800 leading-none">{pct}%</div>
              <div className="text-xs font-black text-gray-400 uppercase tracking-widest mt-1">Correct</div>
            </div>
          </div>

          {/* Score bar */}
          <div className="h-4 bg-gray-100 rounded-full overflow-hidden mb-2">
            <div
              className="h-full rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${pct}%`, backgroundColor: barColor }}
            />
          </div>

          <button
            onClick={onRestart}
            className="mt-6 w-full py-5 rounded-2xl text-xl font-black text-white
                       hover:scale-[1.02] active:scale-[0.97] transition-all duration-200"
            style={{
              background: 'linear-gradient(135deg, #58CC02, #3a9e00)',
              boxShadow: '0 8px 24px rgba(88,204,2,0.3)',
            }}
          >
            🔄 Try Another Topic
          </button>
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Correct', value: score, color: '#22C55E', bg: '#F0FDF4' },
            { label: 'Wrong', value: answers.filter(a => !a.correct && a.selectedAnswer !== null).length, color: '#EF4444', bg: '#FEF2F2' },
            { label: 'Timed out', value: answers.filter(a => a.selectedAnswer === null).length, color: '#F97316', bg: '#FFF7ED' },
          ].map(({ label, value, color: c, bg: b }) => (
            <div key={label} className="rounded-2xl p-4 text-center" style={{ backgroundColor: b }}>
              <div className="text-3xl font-black" style={{ color: c }}>{value}</div>
              <div className="text-xs font-black uppercase tracking-wider text-gray-400 mt-1">{label}</div>
            </div>
          ))}
        </div>

        {/* Question breakdown */}
        <div>
          <h3 className="text-xl font-black text-gray-700 mb-3 px-1">Question Breakdown</h3>
          <div className="space-y-3">
            {questions.map((q, idx) => {
              const ans = answers[idx];
              const correct = ans?.correct ?? false;
              const timedOut = ans?.selectedAnswer === null;

              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-5 shadow-sm animate-fade-up"
                  style={{
                    borderLeft: `4px solid ${correct ? '#22C55E' : timedOut ? '#F97316' : '#EF4444'}`,
                    animationDelay: `${idx * 0.04}s`,
                  }}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-xl flex-shrink-0 mt-0.5 select-none">
                      {correct ? '✅' : timedOut ? '⏰' : '❌'}
                    </span>

                    <div className="flex-1 min-w-0">
                      <p className="font-black text-gray-800 text-sm mb-2 leading-snug">{q.question}</p>

                      <div className="flex flex-wrap gap-2 mb-2">
                        <span className="text-xs font-black px-2 py-0.5 rounded-full"
                              style={{ backgroundColor: '#DCFCE7', color: '#16A34A' }}>
                          ✓ {q.options[q.correct]}
                        </span>

                        {!correct && !timedOut && ans?.selectedAnswer != null && (
                          <span className="text-xs font-black px-2 py-0.5 rounded-full"
                                style={{ backgroundColor: '#FEE2E2', color: '#DC2626' }}>
                            ✗ {q.options[ans.selectedAnswer]}
                          </span>
                        )}

                        {timedOut && (
                          <span className="text-xs font-black px-2 py-0.5 rounded-full"
                                style={{ backgroundColor: '#FFF7ED', color: '#EA580C' }}>
                            ⏰ Timed out
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-gray-400 font-bold italic leading-relaxed">
                        💡 {q.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <button
          onClick={onRestart}
          className="w-full py-5 rounded-2xl text-xl font-black text-white
                     hover:scale-[1.02] active:scale-[0.97] transition-all duration-200 mb-4"
          style={{
            background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
            boxShadow: '0 8px 24px rgba(99,102,241,0.3)',
          }}
        >
          🎯 Start a New Quiz
        </button>
      </div>
    </div>
  );
}
