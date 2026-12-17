import {
  buildGeminiPrompt,
  extractJsonFromText,
  requestSchema,
  sanitizeAndDedupeQuestions,
} from './lib/questionPipeline.mjs';

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function respond(statusCode, body) {
  return {
    statusCode,
    headers: JSON_HEADERS,
    body: JSON.stringify(body),
  };
}

export async function handler(event) {
  if (event.httpMethod === 'OPTIONS') {
    return respond(204, {});
  }

  if (event.httpMethod !== 'POST') {
    return respond(405, {
      error: 'Metode HTTP tidak diizinkan. Gunakan POST.',
      code: 'METHOD_NOT_ALLOWED',
    });
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return respond(503, {
      error:
        'Generator soal AI belum aktif karena GEMINI_API_KEY belum dikonfigurasi pada environment server/Netlify.',
      code: 'GEMINI_KEY_MISSING',
    });
  }

  let rawBody;
  try {
    rawBody = event.body ? JSON.parse(event.body) : {};
  } catch {
    return respond(400, {
      error: 'Format JSON permintaan tidak valid.',
      code: 'INVALID_JSON',
    });
  }

  const parsedInput = requestSchema.safeParse(rawBody);
  if (!parsedInput.success) {
    return respond(400, {
      error: 'Parameter permintaan soal tidak valid.',
      code: 'INVALID_REQUEST',
      issues: parsedInput.error.issues.map((issue) => ({
        path: issue.path.join('.'),
        message: issue.message,
      })),
    });
  }

  const input = parsedInput.data;
  const model = process.env.GEMINI_MODEL?.trim() || 'gemini-2.5-flash';
  const prompt = buildGeminiPrompt(input);
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);

  try {
    const geminiRes = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.7,
          responseMimeType: 'application/json',
        },
      }),
    });

    if (!geminiRes.ok) {
      if (geminiRes.status === 429) {
        return respond(429, {
          error: 'Batas kuota Gemini API sementara tercapai. Coba lagi sebentar.',
          code: 'RATE_LIMITED',
          retryable: true,
        });
      }
      if (geminiRes.status === 401 || geminiRes.status === 403) {
        return respond(502, {
          error: 'Kunci GEMINI_API_KEY ditolak oleh layanan Gemini. Periksa konfigurasi environment.',
          code: 'GEMINI_AUTH_ERROR',
          retryable: false,
        });
      }
      return respond(502, {
        error: `Layanan Gemini mengembalikan status ${geminiRes.status}.`,
        code: 'GEMINI_UPSTREAM_ERROR',
        retryable: geminiRes.status >= 500,
      });
    }

    const data = await geminiRes.json();
    const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!candidateText) {
      return respond(502, {
        error: 'Gemini tidak mengembalikan teks soal. Coba ulangi permintaan.',
        code: 'EMPTY_RESPONSE',
        retryable: true,
      });
    }

    let parsedPayload;
    try {
      parsedPayload = extractJsonFromText(candidateText);
    } catch {
      return respond(502, {
        error: 'Format JSON dari Gemini tidak dapat dibaca. Coba ulangi permintaan.',
        code: 'MALFORMED_AI_JSON',
        retryable: true,
      });
    }

    const result = sanitizeAndDedupeQuestions(parsedPayload, input);
    if (result.questions.length === 0) {
      return respond(502, {
        error: 'Belum ada soal valid yang lolos validasi. Coba ubah topik atau ulangi.',
        code: 'NO_VALID_QUESTIONS',
        retryable: true,
      });
    }

    return respond(200, {
      questions: result.questions,
      meta: {
        model,
        requested: input.count,
        returned: result.questions.length,
        droppedDuplicates: result.droppedDuplicates,
        droppedInvalid: result.droppedInvalid,
      },
    });
  } catch (err) {
    if (err?.name === 'AbortError') {
      return respond(504, {
        error: 'Waktu tunggu ke layanan Gemini habis. Coba lagi.',
        code: 'TIMEOUT',
        retryable: true,
      });
    }
    return respond(500, {
      error: 'Terjadi gangguan internal saat membuat soal.',
      code: 'INTERNAL_ERROR',
      retryable: true,
    });
  } finally {
    clearTimeout(timeout);
  }
}
