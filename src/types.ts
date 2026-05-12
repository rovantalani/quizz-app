export interface Question {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export type GameState = 'home' | 'loading' | 'quiz' | 'results';

export interface AnswerRecord {
  questionIndex: number;
  selectedAnswer: number | null; // null = timed out
  correct: boolean;
}
