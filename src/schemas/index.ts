import { z } from 'zod';

export const educationLevelSchema = z.enum(['SD', 'SMP', 'SMA', 'SMK', 'Madrasah']);
export const difficultySchema = z.enum(['easy', 'medium', 'hard']);

export const questionSchema = z.object({
  question_id: z.string().min(1),
  subject_id: z.string().min(1),
  topic_id: z.string().min(1),
  grade_level: z.string().min(1),
  difficulty: difficultySchema,
  question: z.string().min(5),
  options: z.array(z.string().min(1)).min(2).max(6),
  correct_answer: z.number().int().min(0),
  explanation: z.string().min(1),
  created_at: z.string().min(1),
  content_fingerprint: z.string().min(8),
}).refine((q) => q.correct_answer < q.options.length, {
  message: 'Index jawaban benar harus berada di dalam daftar opsi.',
  path: ['correct_answer'],
});

export const generateQuestionsRequestSchema = z.object({
  subjectId: z.string().min(1),
  subjectName: z.string().min(1),
  level: educationLevelSchema,
  grade: z.string().min(1),
  topic: z.string().min(1),
  subtopic: z.string().optional(),
  difficulty: difficultySchema,
  gameType: z.string().min(1),
  count: z.number().int().min(1).max(20).default(5),
  regionalLanguage: z.string().optional(),
  excludeFingerprints: z.array(z.string()).max(100).optional(),
});

export const userSettingsSchema = z.object({
  theme: z.enum(['light', 'dark', 'system']),
  animationMode: z.enum(['full', 'min', 'opt']),
  fontScale: z.enum(['sm', 'md', 'lg']),
  soundEnabled: z.boolean(),
  vibrationEnabled: z.boolean(),
  preferredLevel: educationLevelSchema,
});

export const gameSessionResultSchema = z.object({
  sessionId: z.string().min(1),
  gameId: z.string().min(1),
  subjectId: z.string().min(1),
  subjectName: z.string().min(1),
  level: educationLevelSchema,
  score: z.number().int().min(0),
  correct: z.number().int().min(0),
  total: z.number().int().min(1),
  durationSec: z.number().min(0),
  xpEarned: z.number().int().min(0),
  playedAt: z.string().min(1),
});
