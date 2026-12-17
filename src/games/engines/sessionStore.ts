import type { GameSessionResult, Question } from '../../types';

export interface AnswerReviewItem {
  question: Question;
  selectedIndex: number | null;
  isCorrect: boolean;
  timedOut: boolean;
  pointsEarned: number;
}

export interface CompletedSessionRecord {
  result: GameSessionResult;
  reviews: AnswerReviewItem[];
  gameName: string;
}

const SESSION_CACHE_KEY = 'eduquiz_last_session_v2';
const memorySessions = new Map<string, CompletedSessionRecord>();

export function saveCompletedSession(record: CompletedSessionRecord): void {
  memorySessions.set(record.result.sessionId, record);
  try {
    sessionStorage.setItem(SESSION_CACHE_KEY, JSON.stringify(record));
  } catch {
    // Abaikan jika sessionStorage tidak tersedia
  }
}

export function getCompletedSession(sessionId: string): CompletedSessionRecord | null {
  const inMemory = memorySessions.get(sessionId);
  if (inMemory) return inMemory;

  try {
    const raw = sessionStorage.getItem(SESSION_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CompletedSessionRecord;
    return parsed?.result?.sessionId === sessionId ? parsed : null;
  } catch {
    return null;
  }
}

export function createSessionId(gameId: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `ses_${gameId}_${Date.now()}_${rand}`;
}
