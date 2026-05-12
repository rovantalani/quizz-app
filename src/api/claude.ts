import type { Question } from '../types';

export async function generateQuiz(topic: string): Promise<Question[]> {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY as string | undefined;

  if (!apiKey) {
    throw new Error(
      'VITE_ANTHROPIC_API_KEY is not set. Create a .env file with your Anthropic API key.'
    );
  }

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      system: `You are a fun and educational quiz generator. Generate exactly 10 multiple-choice questions about the given topic.

Return ONLY a valid JSON array with exactly 10 question objects. No markdown, no explanation, no code fences — just the raw JSON array.

Each object must have:
- "question": string — clear, engaging question text
- "options": array of exactly 4 strings — the answer choices (varied in plausibility)
- "correct": number — 0-indexed position of the correct answer in the options array
- "explanation": string — a brief, interesting, educational explanation (1-2 sentences)

Make questions varied in difficulty (some easy, some medium, some challenging). Mix question formats (definitions, applications, examples, comparisons). Keep it fun and educational.`,
      messages: [
        {
          role: 'user',
          content: `Generate a 10-question multiple-choice quiz about: "${topic}"`,
        },
      ],
    }),
  });

  if (!response.ok) {
    let message = `API error: ${response.status}`;
    try {
      const err = await response.json();
      message = err?.error?.message ?? message;
    } catch { /* keep default message */ }
    throw new Error(message);
  }

  const data = await response.json();
  const rawText: string = data?.content?.[0]?.text ?? '';

  if (!rawText) {
    throw new Error('Claude returned an empty response. Please try again.');
  }

  // Extract the JSON array, handling potential markdown code fences
  const jsonMatch = rawText.match(/\[[\s\S]*\]/);
  if (!jsonMatch) {
    throw new Error('Could not parse quiz questions from response. Please try again.');
  }

  let questions: Question[];
  try {
    questions = JSON.parse(jsonMatch[0]) as Question[];
  } catch {
    throw new Error('Invalid JSON in response. Please try again.');
  }

  if (!Array.isArray(questions) || questions.length === 0) {
    throw new Error('No questions received. Please try a different topic.');
  }

  // Validate and sanitize each question
  return questions.slice(0, 10).map((q, i) => ({
    question: String(q.question ?? `Question ${i + 1}`),
    options: Array.isArray(q.options) ? q.options.slice(0, 4).map(String) : ['A', 'B', 'C', 'D'],
    correct: typeof q.correct === 'number' ? Math.max(0, Math.min(3, q.correct)) : 0,
    explanation: String(q.explanation ?? 'No explanation provided.'),
  }));
}
