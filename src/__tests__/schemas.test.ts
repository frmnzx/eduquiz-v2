import { describe, expect, it } from 'vitest';
import {
  generateQuestionsRequestSchema,
  questionSchema,
  userSettingsSchema,
} from '../schemas';

describe('EduQuiz Zod Schemas', () => {
  it('menerima soal valid dengan index jawaban di dalam opsi', () => {
    const result = questionSchema.safeParse({
      question_id: 'q-001',
      subject_id: 'matematika-umum',
      topic_id: 'aljabar',
      grade_level: 'SMA-10',
      difficulty: 'medium',
      question: 'Berapakah nilai x jika 2x + 4 = 10?',
      options: ['3', '4', '5', '6'],
      correct_answer: 0,
      explanation: '2x = 6 sehingga x = 3.',
      created_at: '2026-12-17T02:30:00Z',
      content_fingerprint: 'abc12345def67890',
    });
    expect(result.success).toBe(true);
  });

  it('menolak soal jika correct_answer di luar batas options', () => {
    const result = questionSchema.safeParse({
      question_id: 'q-002',
      subject_id: 'ipa-terpadu',
      topic_id: 'energi',
      grade_level: 'SMP-7',
      difficulty: 'easy',
      question: 'Satuan energi dalam SI adalah?',
      options: ['Joule', 'Newton'],
      correct_answer: 3,
      explanation: 'Satuan energi SI adalah Joule.',
      created_at: '2026-12-17T02:30:00Z',
      content_fingerprint: 'xyz98765abc12345',
    });
    expect(result.success).toBe(false);
  });

  it('membatasi batch generate soal maksimal 20', () => {
    const ok = generateQuestionsRequestSchema.safeParse({
      subjectId: 'fisika',
      subjectName: 'Fisika',
      level: 'SMA',
      grade: '11',
      topic: 'Hukum Newton',
      difficulty: 'medium',
      gameType: 'quiz_classic',
      count: 10,
    });
    expect(ok.success).toBe(true);

    const tooMany = generateQuestionsRequestSchema.safeParse({
      subjectId: 'fisika',
      subjectName: 'Fisika',
      level: 'SMA',
      grade: '11',
      topic: 'Hukum Newton',
      difficulty: 'medium',
      gameType: 'quiz_classic',
      count: 50,
    });
    expect(tooMany.success).toBe(false);
  });

  it('memvalidasi preferensi pengguna default', () => {
    const result = userSettingsSchema.safeParse({
      theme: 'dark',
      animationMode: 'opt',
      fontScale: 'md',
      soundEnabled: true,
      vibrationEnabled: true,
      preferredLevel: 'SMK',
    });
    expect(result.success).toBe(true);
  });
});
