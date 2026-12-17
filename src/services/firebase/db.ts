import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  setDoc,
  type DocumentData,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './config';
import type { GameSessionResult, UserProfile } from '../../types';

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  if (!isFirebaseConfigured || !db) return null;
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? (snap.data() as UserProfile) : null;
}

export async function upsertUserProfile(profile: UserProfile): Promise<void> {
  if (!isFirebaseConfigured || !db) return;
  await setDoc(doc(db, 'users', profile.uid), profile, { merge: true });
}

export async function saveGameSession(uid: string, result: GameSessionResult): Promise<void> {
  if (!isFirebaseConfigured || !db) return;
  await setDoc(doc(db, 'users', uid, 'history', result.sessionId), result);
}

export async function getRecentHistory(uid: string, maxItems = 20): Promise<GameSessionResult[]> {
  if (!isFirebaseConfigured || !db) return [];
  const q = query(
    collection(db, 'users', uid, 'history'),
    orderBy('playedAt', 'desc'),
    limit(maxItems)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data() as GameSessionResult);
}

export async function getTopLeaderboard(maxItems = 25): Promise<DocumentData[]> {
  if (!isFirebaseConfigured || !db) return [];
  const q = query(
    collection(db, 'leaderboard'),
    orderBy('score', 'desc'),
    limit(maxItems)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}
