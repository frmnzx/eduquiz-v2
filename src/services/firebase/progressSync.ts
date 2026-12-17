import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  setDoc,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { db, isFirebaseConfigured } from './config';
import { getUserProfile, saveGameSession, upsertUserProfile } from './db';
import {
  createEmptyStreak,
  getLocalDateKey,
  updateStreakOnActivity,
} from '../../features/streak/streakEngine';
import { evaluateUnlockedAchievements } from '../../features/achievements/achievements';
import type { GameSessionResult, UserProfile } from '../../types';

export interface SubjectStatDoc {
  subjectId: string;
  subjectName: string;
  sessions: number;
  correct: number;
  total: number;
  bestScore: number;
  totalScore: number;
  lastPlayedAt: string;
}

export interface GameStatDoc {
  gameId: string;
  sessions: number;
  correct: number;
  total: number;
  bestScore: number;
  totalScore: number;
  lastPlayedAt: string;
}

export interface LeaderboardEntry {
  uid: string;
  displayName: string;
  score: number;
  totalXp: number;
  streakDays: number;
  periodKey: string;
  updatedAt: string;
}

function getCurrentPeriodKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export async function syncSessionToCloud(
  user: User | null,
  result: GameSessionResult
): Promise<boolean> {
  if (!isFirebaseConfigured || !db || !user) return false;
  const firestore = db;

  const uid = user.uid;
  const nowIso = result.playedAt || new Date().toISOString();

  await saveGameSession(uid, result);

  const existingProfile = await getUserProfile(uid);
  const nextStreak = updateStreakOnActivity(
    existingProfile?.streak ?? createEmptyStreak(),
    getLocalDateKey()
  );
  const nextXp = (existingProfile?.totalXp ?? 0) + result.xpEarned;

  const profilePatch: UserProfile = {
    uid,
    displayName: user.displayName || existingProfile?.displayName || 'Pelajar EduQuiz',
    email: user.email ?? existingProfile?.email ?? null,
    photoURL: user.photoURL ?? existingProfile?.photoURL ?? null,
    preferredLevel: existingProfile?.preferredLevel ?? result.level,
    totalXp: nextXp,
    streak: nextStreak,
  };
  await upsertUserProfile(profilePatch);

  // Per-subject stats
  const subjectRef = doc(db, 'users', uid, 'stats_subjects', result.subjectId);
  const subjectSnap = await getDoc(subjectRef);
  const prevSub = subjectSnap.exists() ? (subjectSnap.data() as SubjectStatDoc) : null;
  await setDoc(subjectRef, {
    subjectId: result.subjectId,
    subjectName: result.subjectName,
    sessions: (prevSub?.sessions ?? 0) + 1,
    correct: (prevSub?.correct ?? 0) + result.correct,
    total: (prevSub?.total ?? 0) + result.total,
    bestScore: Math.max(prevSub?.bestScore ?? 0, result.score),
    totalScore: (prevSub?.totalScore ?? 0) + result.score,
    lastPlayedAt: nowIso,
  } satisfies SubjectStatDoc);

  // Per-game stats
  const gameRef = doc(db, 'users', uid, 'stats_games', result.gameId);
  const gameSnap = await getDoc(gameRef);
  const prevGame = gameSnap.exists() ? (gameSnap.data() as GameStatDoc) : null;
  await setDoc(gameRef, {
    gameId: result.gameId,
    sessions: (prevGame?.sessions ?? 0) + 1,
    correct: (prevGame?.correct ?? 0) + result.correct,
    total: (prevGame?.total ?? 0) + result.total,
    bestScore: Math.max(prevGame?.bestScore ?? 0, result.score),
    totalScore: (prevGame?.totalScore ?? 0) + result.score,
    lastPlayedAt: nowIso,
  } satisfies GameStatDoc);

  // Leaderboard entry (highest cumulative XP/score for current month)
  const lbRef = doc(db, 'leaderboard', uid);
  const lbSnap = await getDoc(lbRef);
  const prevLb = lbSnap.exists() ? (lbSnap.data() as LeaderboardEntry) : null;
  await setDoc(lbRef, {
    uid,
    displayName: profilePatch.displayName,
    score: Math.max(prevLb?.score ?? 0, result.score),
    totalXp: nextXp,
    streakDays: nextStreak.currentConsecutiveDays,
    periodKey: getCurrentPeriodKey(),
    updatedAt: nowIso,
  } satisfies LeaderboardEntry);

  // Achievements evaluation
  const gameStatsSnap = await getDocs(collection(db, 'users', uid, 'stats_games'));
  let totalSessions = 0;
  let bestScore = result.score;
  gameStatsSnap.forEach((d) => {
    const data = d.data() as GameStatDoc;
    totalSessions += data.sessions ?? 0;
    bestScore = Math.max(bestScore, data.bestScore ?? 0);
  });

  const unlocked = evaluateUnlockedAchievements({
    totalSessions,
    totalXp: nextXp,
    consecutiveDays: nextStreak.currentConsecutiveDays,
    perfectSessions: result.total > 0 && result.correct === result.total ? 1 : 0,
    bestScore,
  });

  await Promise.all(
    unlocked.map(async (achId) => {
      const achRef = doc(firestore, 'users', uid, 'achievements', achId);
      const achSnap = await getDoc(achRef);
      if (!achSnap.exists()) {
        await setDoc(achRef, {
          id: achId,
          unlockedAt: nowIso,
        });
      }
    })
  );

  return true;
}

export async function getSubjectStats(uid: string): Promise<SubjectStatDoc[]> {
  if (!isFirebaseConfigured || !db) return [];
  const q = query(
    collection(db, 'users', uid, 'stats_subjects'),
    orderBy('sessions', 'desc'),
    limit(50)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data() as SubjectStatDoc);
}

export async function getGameStats(uid: string): Promise<GameStatDoc[]> {
  if (!isFirebaseConfigured || !db) return [];
  const q = query(
    collection(db, 'users', uid, 'stats_games'),
    orderBy('sessions', 'desc'),
    limit(20)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data() as GameStatDoc);
}

export async function getUnlockedAchievementIds(uid: string): Promise<string[]> {
  if (!isFirebaseConfigured || !db) return [];
  const snap = await getDocs(collection(db, 'users', uid, 'achievements'));
  return snap.docs.map((d) => d.id);
}
