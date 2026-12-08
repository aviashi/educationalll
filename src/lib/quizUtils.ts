import type { QuizQuestion, RandomizedQuizQuestion } from '@/src/types/quiz';

export const DEFAULT_QUIZ_LENGTH = 10;

export function shuffleArray<T>(items: readonly T[], randomFn: () => number = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(randomFn() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Menghasilkan paket soal acak per sesi pengguna:
 * memilih soal secara merata dari seluruh kelompok peralatan yang tersedia
 * lalu mengacak urutan soal sekaligus urutan opsi jawabannya.
 */
export function generateRandomizedQuiz(
  bank: readonly QuizQuestion[],
  count: number = DEFAULT_QUIZ_LENGTH,
  randomFn: () => number = Math.random
): RandomizedQuizQuestion[] {
  if (bank.length === 0 || count <= 0) {
    return [];
  }

  const targetCount = Math.min(count, bank.length);

  // Kelompokkan berdasarkan peralatan agar tiap siswa tetap mendapat cakupan materi yang merata,
  // namun dengan butir soal yang dipilih acak dari masing-masing kelompok.
  const groups = new Map<string, QuizQuestion[]>();
  for (const question of bank) {
    const list = groups.get(question.equipmentId) ?? [];
    list.push(question);
    groups.set(question.equipmentId, list);
  }

  const picked: QuizQuestion[] = [];
  const remainingPool: QuizQuestion[] = [];

  const shuffledGroupKeys = shuffleArray([...groups.keys()], randomFn);
  for (const key of shuffledGroupKeys) {
    const groupItems = shuffleArray(groups.get(key) ?? [], randomFn);
    if (picked.length < targetCount && groupItems.length > 0) {
      picked.push(groupItems[0]);
      remainingPool.push(...groupItems.slice(1));
    } else {
      remainingPool.push(...groupItems);
    }
  }

  const extraNeeded = targetCount - picked.length;
  if (extraNeeded > 0) {
    const shuffledRemaining = shuffleArray(remainingPool, randomFn);
    picked.push(...shuffledRemaining.slice(0, extraNeeded));
  }

  const finalOrder = shuffleArray(picked, randomFn);

  return finalOrder.map((item) => ({
    id: item.id,
    equipmentId: item.equipmentId,
    equipmentName: item.equipmentName,
    question: item.question,
    options: shuffleArray(item.options, randomFn),
    correctAnswer: item.correctAnswer,
    explanation: item.explanation,
  }));
}

export function gradeQuiz(
  questions: readonly RandomizedQuizQuestion[],
  answers: Record<string, string>
): { score: number; correctCount: number; totalQuestions: number } {
  const totalQuestions = questions.length;
  if (totalQuestions === 0) {
    return { score: 0, correctCount: 0, totalQuestions: 0 };
  }

  let correctCount = 0;
  for (const question of questions) {
    if (answers[question.id] === question.correctAnswer) {
      correctCount += 1;
    }
  }

  const score = Math.round((correctCount / totalQuestions) * 100);
  return { score, correctCount, totalQuestions };
}

export function createQuizSessionId(randomFn: () => number = Math.random): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += chars[Math.floor(randomFn() * chars.length)];
  }
  return `QZ-${suffix}`;
}
