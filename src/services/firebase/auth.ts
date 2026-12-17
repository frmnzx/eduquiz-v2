import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from './config';

function requireAuth() {
  if (!isFirebaseConfigured || !auth) {
    throw new Error('Firebase belum dikonfigurasi. Isi variabel VITE_FIREBASE_* di file .env Anda.');
  }
  return auth;
}

export function subscribeAuth(callback: (user: User | null) => void): () => void {
  if (!isFirebaseConfigured || !auth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
}

export async function loginWithGoogle() {
  const instance = requireAuth();
  const provider = new GoogleAuthProvider();
  return signInWithPopup(instance, provider);
}

export async function loginWithEmail(email: string, password: string) {
  const instance = requireAuth();
  return signInWithEmailAndPassword(instance, email, password);
}

export async function registerWithEmail(name: string, email: string, password: string) {
  const instance = requireAuth();
  const cred = await createUserWithEmailAndPassword(instance, email, password);
  if (name.trim()) {
    await updateProfile(cred.user, { displayName: name.trim() });
  }
  return cred;
}

export async function logoutUser() {
  if (!isFirebaseConfigured || !auth) return;
  await signOut(auth);
}
