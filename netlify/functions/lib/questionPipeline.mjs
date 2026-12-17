import { createHash, randomUUID } from 'node:crypto';
import { z } from 'zod';

export const educationLevelSchema = z.enum(['SD', 'SMP', 'SMA', 'SMK', 'Madrasah']);
export const difficultySchema = z.enum(['easy', 'medium', 'hard']);

export const requestSchema = z.object({
  subjectId: z.string().min(1).max(120),
  subjectName: z.string().min(1).max(200),
  level: educationLevelSchema,
  grade: z.string().min(1).max(60),
  topic: z.string().min(1).max(200),
  subtopic: z.string().max(200).optional(),
  difficulty: difficultySchema,
  gameType: z.string().min(1).max(80),
  count: z.number().int().min(1).max(20).default(5),
  regionalLanguage: z.string().max(100).optional(),
  excludeFingerprints: z.array(z.string().min(1).max(128)).max(100).optional(),
});

export const rawGeminiQuestionSchema = z.object({
  question: z.string().min(5),
  options: z.array(z.string().min(1)).min(2).max(6),
  correct_answer: z.number().int().min(0),
  explanation: z.string().min(1),
});

export const DIFFICULTY_LABEL_ID = {
  easy: 'Mudah (konsep dasar dan pengenalan)',
  medium: 'Sedang (pemahaman dan penerapan)',
  hard: 'Sulit (analisis dan studi kasus)',
};

export function normalizeText(value) {
  return String(value ?? '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[^\p{L}\p{N}\s]/gu, '')
    .trim();
}

export function createContentFingerprint(subjectId, questionText) {
  const payload = `${normalizeText(subjectId)}::${normalizeText(questionText)}`;
  return createHash('sha256').update(payload).digest('hex').slice(0, 24);
}

export function isTrueFalseGame(gameType) {
  return String(gameType || '').toLowerCase().includes('true_false');
}

export function buildGeminiPrompt(input) {
  const isTF = isTrueFalseGame(input.gameType);
  const optionCount = isTF ? 2 : 4;
  const subjectLabel = input.regionalLanguage
    ? `${input.subjectName} (${input.regionalLanguage})`
    : input.subjectName;

  const optionRule = isTF
    ? 'Setiap soal adalah pernyataan Benar/Salah dengan tepat 2 opsi: ["Benar", "Salah"].'
    : `Setiap soal memiliki tepat ${optionCount} opsi jawaban berbeda dan masuk akal.`;

  const subtopicLine = input.subtopic ? `- Subtopik: ${input.subtopic}\n` : '';
  const regionalLine = input.regionalLanguage
    ? `- Konteks Bahasa Daerah: gunakan materi, kosakata, atau budaya ${input.regionalLanguage} yang akurat.\n`
    : '';

  return [
    'Anda adalah pembuat soal pendidikan Indonesia yang akurat dan sesuai kurikulum.',
    `Buatkan tepat ${input.count} soal kuis berkualitas tinggi dalam bahasa Indonesia (kecuali soal bahasa asing/daerah yang memang harus memakai bahasa tersebut) berdasarkan parameter berikut:`,
    `- Mata Pelajaran: ${subjectLabel}`,
    `- Jenjang: ${input.level}`,
    `- Kelas/Tingkat: ${input.grade}`,
    `- Topik: ${input.topic}`,
    subtopicLine.trimEnd(),
    regionalLine.trimEnd(),
    `- Tingkat Kesulitan: ${DIFFICULTY_LABEL_ID[input.difficulty] ?? input.difficulty}`,
    `- Mode Permainan: ${input.gameType}`,
    '',
    'Aturan wajib:',
    `1. ${optionRule}`,
    '2. Hanya satu jawaban yang benar. Pastikan correct_answer adalah index berbasis 0 dari opsi yang benar.',
    '3. Berikan explanation singkat (1-3 kalimat) yang jelas dan mendidik.',
    '4. Semua soal harus unik, tidak berulang, faktual, dan tidak mengandung konten berbahaya.',
    '5. Kembalikan HANYA JSON murni berupa objek dengan properti "questions" (array). Tanpa teks pembuka, tanpa markdown fence.',
    '',
    'Format JSON:',
    '{"questions":[{"question":"...","options":["..."],"correct_answer":0,"explanation":"..."}]}',
  ]
    .filter((line) => line !== undefined)
    .join('\n');
}

export function extractJsonFromText(rawText) {
  const cleaned = String(rawText ?? '')
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  return JSON.parse(cleaned);
}

export function shuffleQuestionOptions(options, correctIndex, rng = Math.random) {
  const indexed = options.map((text, idx) => ({
    text,
    isCorrect: idx === correctIndex,
  }));

  for (let i = indexed.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = indexed[i];
    indexed[i] = indexed[j];
    indexed[j] = tmp;
  }

  return {
    options: indexed.map((item) => item.text),
    correct_answer: indexed.findIndex((item) => item.isCorrect),
  };
}

export function sanitizeAndDedupeQuestions(parsedPayload, input, options = {}) {
  const rng = options.rng ?? Math.random;
  const now = options.now ?? new Date().toISOString();
  const idFactory = options.idFactory ?? (() => randomUUID());
  const seen = new Set(input.excludeFingerprints ?? []);
  const isTF = isTrueFalseGame(input.gameType);

  const list = Array.isArray(parsedPayload)
    ? parsedPayload
    : Array.isArray(parsedPayload?.questions)
      ? parsedPayload.questions
      : [];

  const validQuestions = [];
  let droppedDuplicates = 0;
  let droppedInvalid = 0;

  for (const item of list) {
    const parsed = rawGeminiQuestionSchema.safeParse(item);
    if (!parsed.success) {
      droppedInvalid += 1;
      continue;
    }

    const q = parsed.data;
    if (q.correct_answer >= q.options.length) {
      droppedInvalid += 1;
      continue;
    }
    if (isTF && q.options.length !== 2) {
      droppedInvalid += 1;
      continue;
    }

    const fingerprint = createContentFingerprint(input.subjectId, q.question);
    if (seen.has(fingerprint)) {
      droppedDuplicates += 1;
      continue;
    }
    seen.add(fingerprint);

    const ordered = isTF
      ? { options: q.options, correct_answer: q.correct_answer }
      : shuffleQuestionOptions(q.options, q.correct_answer, rng);

    validQuestions.push({
      question_id: `q_${idFactory()}`,
      subject_id: input.subjectId,
      topic_id: normalizeText(input.topic).replace(/\s+/g, '-') || 'umum',
      grade_level: `${input.level} - ${input.grade}`,
      difficulty: input.difficulty,
      question: q.question.trim(),
      options: ordered.options.map((opt) => opt.trim()),
      correct_answer: ordered.correct_answer,
      explanation: q.explanation.trim(),
      created_at: now,
      content_fingerprint: fingerprint,
    });

    if (validQuestions.length >= input.count) {
      break;
    }
  }

  return {
    questions: validQuestions,
    droppedDuplicates,
    droppedInvalid,
  };
}
