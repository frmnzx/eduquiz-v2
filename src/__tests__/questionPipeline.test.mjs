import { describe, expect, it } from 'vitest';
import {
  buildGeminiPrompt,
  createContentFingerprint,
  extractJsonFromText,
  requestSchema,
  sanitizeAndDedupeQuestions,
  shuffleQuestionOptions,
} from '../../netlify/functions/lib/questionPipeline.mjs';
import { handler } from '../../netlify/functions/generate-questions.mjs';

const BASE_INPUT = {
  subjectId: 'fisika',
  subjectName: 'Fisika',
  level: 'SMA',
  grade: '10',
  topic: 'Hukum Newton',
  difficulty: 'medium',
  gameType: 'quiz_classic',
  count: 2,
};

describe('AI question pipeline (Stage 5)', () => {
  it('validates request schema and builds tailored prompts', () => {
    expect(requestSchema.safeParse(BASE_INPUT).success).toBe(true);
    expect(requestSchema.safeParse({ ...BASE_INPUT, count: 25 }).success).toBe(false);

    const standardPrompt = buildGeminiPrompt(BASE_INPUT);
    expect(standardPrompt).toContain('tepat 4 opsi jawaban');
    expect(standardPrompt).toContain('Hukum Newton');

    const tfPrompt = buildGeminiPrompt({ ...BASE_INPUT, gameType: 'true_false_blitz' });
    expect(tfPrompt).toContain('["Benar", "Salah"]');

    const regionalPrompt = buildGeminiPrompt({
      ...BASE_INPUT,
      subjectId: 'bahasa-daerah',
      subjectName: 'Bahasa Daerah',
      regionalLanguage: 'Bahasa Jawa',
    });
    expect(regionalPrompt).toContain('Bahasa Jawa');
  });

  it('extracts JSON even when wrapped in markdown fences', () => {
    const raw = '```json\n{"questions":[{"question":"Apa?"}]}\n```';
    const parsed = extractJsonFromText(raw);
    expect(parsed.questions).toHaveLength(1);
  });

  it('shuffles options while keeping correct_answer accurate', () => {
    const options = ['Benar', 'Salah A', 'Salah B', 'Salah C'];
    const result = shuffleQuestionOptions(options, 0, () => 0.5);
    expect(result.options[result.correct_answer]).toBe('Benar');
    expect(result.options).toHaveLength(4);
  });

  it('deduplicates against excludeFingerprints and within batch', () => {
    const existingQ = 'Apa bunyi hukum I Newton?';
    const existingFp = createContentFingerprint('fisika', existingQ);

    const payload = {
      questions: [
        {
          question: existingQ,
          options: ['A', 'B', 'C', 'D'],
          correct_answer: 0,
          explanation: 'Sudah ada.',
        },
        {
          question: 'Berapa nilai percepatan gravitasi bumi standar?',
          options: ['9,8 m/s²', '5 m/s²', '2 m/s²', '15 m/s²'],
          correct_answer: 0,
          explanation: 'Sekitar 9,8 m/s² di permukaan laut.',
        },
        {
          question: 'Berapa nilai percepatan gravitasi bumi standar?',
          options: ['9,8 m/s²', '4 m/s²', '1 m/s²', '20 m/s²'],
          correct_answer: 0,
          explanation: 'Duplikat dalam batch.',
        },
        {
          question: 'Soal rusak dengan index di luar opsi',
          options: ['Ya', 'Tidak'],
          correct_answer: 5,
          explanation: 'Harus dibuang.',
        },
      ],
    };

    const result = sanitizeAndDedupeQuestions(
      payload,
      { ...BASE_INPUT, excludeFingerprints: [existingFp] },
      { rng: () => 0.3, now: '2026-12-17T00:00:00.000Z', idFactory: () => 'test1' }
    );

    expect(result.questions).toHaveLength(1);
    expect(result.droppedDuplicates).toBe(2);
    expect(result.droppedInvalid).toBe(1);
    expect(result.questions[0].options[result.questions[0].correct_answer]).toBe('9,8 m/s²');
  });

  it('returns 405 for GET and 503 when GEMINI_API_KEY is missing (no fake data)', async () => {
    const prevKey = process.env.GEMINI_API_KEY;
    delete process.env.GEMINI_API_KEY;

    try {
      const getRes = await handler({ httpMethod: 'GET' });
      expect(getRes.statusCode).toBe(405);

      const postRes = await handler({
        httpMethod: 'POST',
        body: JSON.stringify(BASE_INPUT),
      });
      expect(postRes.statusCode).toBe(503);
      const body = JSON.parse(postRes.body);
      expect(body.code).toBe('GEMINI_KEY_MISSING');
    } finally {
      if (prevKey !== undefined) process.env.GEMINI_API_KEY = prevKey;
    }
  });
});
