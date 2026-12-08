import assert from 'node:assert/strict';
import test from 'node:test';
import { QUIZ_QUESTION_BANK } from '../data/quizQuestions';
import {
  createQuizSessionId,
  DEFAULT_QUIZ_LENGTH,
  generateRandomizedQuiz,
  gradeQuiz,
} from './quizUtils';

test('QUIZ_QUESTION_BANK memiliki minimal 20 soal dan setiap soal memiliki 4 opsi dengan kunci yang valid', () => {
  assert.ok(QUIZ_QUESTION_BANK.length >= 20);
  for (const q of QUIZ_QUESTION_BANK) {
    assert.equal(q.options.length, 4);
    assert.ok(
      q.options.includes(q.correctAnswer),
      `Kunci jawaban pada ${q.id} harus ada di dalam daftar opsi`
    );
  }
});

test('generateRandomizedQuiz memilih tepat 10 soal unik dan mencakup semua peralatan', () => {
  const quiz = generateRandomizedQuiz(QUIZ_QUESTION_BANK, DEFAULT_QUIZ_LENGTH);
  assert.equal(quiz.length, 10);

  const uniqueIds = new Set(quiz.map((q) => q.id));
  assert.equal(uniqueIds.size, 10);

  const coveredEquipments = new Set(quiz.map((q) => q.equipmentId));
  assert.equal(coveredEquipments.size, 6);
});

test('generateRandomizedQuiz menghasilkan paket berbeda antar pemanggilan acak', () => {
  const first = generateRandomizedQuiz(QUIZ_QUESTION_BANK, 10);
  const second = generateRandomizedQuiz(QUIZ_QUESTION_BANK, 10);

  const sig1 = first.map((q) => `${q.id}:${q.options.join('|')}`).join(',');
  const sig2 = second.map((q) => `${q.id}:${q.options.join('|')}`).join(',');
  assert.notEqual(sig1, sig2);
});

test('gradeQuiz menghitung jumlah benar dan skor 0-100 dengan tepat', () => {
  const quiz = generateRandomizedQuiz(QUIZ_QUESTION_BANK, 10);
  const answers: Record<string, string> = {};

  quiz.forEach((q, idx) => {
    if (idx < 7) {
      answers[q.id] = q.correctAnswer;
    } else {
      const wrong = q.options.find((opt) => opt !== q.correctAnswer) ?? '';
      answers[q.id] = wrong;
    }
  });

  const result = gradeQuiz(quiz, answers);
  assert.equal(result.correctCount, 7);
  assert.equal(result.totalQuestions, 10);
  assert.equal(result.score, 70);
});

test('createQuizSessionId menghasilkan kode sesi format QZ-XXXXXX', () => {
  const id = createQuizSessionId();
  assert.match(id, /^QZ-[A-Z0-9]{6}$/);
});
