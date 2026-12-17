import { z } from 'zod';
import { generateQuestionsRequestSchema, questionSchema } from '../../schemas';
import type { Difficulty, EducationLevel, Question } from '../../types';

export interface GenerateQuestionsInput {
  subjectId: string;
  subjectName: string;
  level: EducationLevel;
  grade: string;
  topic: string;
  subtopic?: string;
  difficulty: Difficulty;
  gameType: string;
  count?: number;
  regionalLanguage?: string;
  excludeFingerprints?: string[];
}

export interface GenerateQuestionsMeta {
  model: string;
  requested: number;
  returned: number;
  droppedDuplicates: number;
  droppedInvalid: number;
}

export type GenerateQuestionsResult =
  | { ok: true; questions: Question[]; meta: GenerateQuestionsMeta }
  | { ok: false; error: string; code: string; retryable: boolean };

const successResponseSchema = z.object({
  questions: z.array(questionSchema).min(1),
  meta: z.object({
    model: z.string(),
    requested: z.number(),
    returned: z.number(),
    droppedDuplicates: z.number(),
    droppedInvalid: z.number(),
  }),
});

const API_ENDPOINT = '/api/generate-questions';

export async function generateQuestions(
  rawInput: GenerateQuestionsInput,
  signal?: AbortSignal
): Promise<GenerateQuestionsResult> {
  const validated = generateQuestionsRequestSchema.safeParse({
    ...rawInput,
    count: rawInput.count ?? 5,
  });

  if (!validated.success) {
    return {
      ok: false,
      error: validated.error.issues[0]?.message ?? 'Parameter soal tidak valid.',
      code: 'CLIENT_VALIDATION_ERROR',
      retryable: false,
    };
  }

  try {
    const res = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validated.data),
      signal,
    });

    let payload: unknown = null;
    try {
      payload = await res.json();
    } catch {
      payload = null;
    }

    if (!res.ok) {
      const errObj = (payload ?? {}) as Record<string, unknown>;
      return {
        ok: false,
        error:
          typeof errObj.error === 'string'
            ? errObj.error
            : `Gagal memuat soal dari server (HTTP ${res.status}).`,
        code: typeof errObj.code === 'string' ? errObj.code : `HTTP_${res.status}`,
        retryable: Boolean(errObj.retryable ?? res.status >= 500),
      };
    }

    const parsed = successResponseSchema.safeParse(payload);
    if (!parsed.success) {
      return {
        ok: false,
        error: 'Respons soal dari server tidak sesuai format.',
        code: 'INVALID_SERVER_PAYLOAD',
        retryable: true,
      };
    }

    return {
      ok: true,
      questions: parsed.data.questions,
      meta: parsed.data.meta,
    };
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return {
        ok: false,
        error: 'Permintaan soal dibatalkan.',
        code: 'ABORTED',
        retryable: false,
      };
    }
    return {
      ok: false,
      error:
        'Tidak dapat terhubung ke endpoint generator soal. Pastikan aplikasi berjalan melalui Netlify Dev atau sudah ter-deploy di Netlify.',
      code: 'NETWORK_ERROR',
      retryable: true,
    };
  }
}
