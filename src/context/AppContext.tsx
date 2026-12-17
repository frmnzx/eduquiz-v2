import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { User } from 'firebase/auth';
import { subscribeAuth } from '../services/firebase/auth';
import { isFirebaseConfigured } from '../services/firebase/config';
import type { UserSettings } from '../types';
import { userSettingsSchema } from '../schemas';

const SETTINGS_KEY = 'eduquiz_ui_settings_v2';

const DEFAULT_SETTINGS: UserSettings = {
  theme: 'system',
  animationMode: 'opt',
  fontScale: 'md',
  soundEnabled: true,
  vibrationEnabled: true,
  preferredLevel: 'SMA',
};

function loadInitialSettings(): UserSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = userSettingsSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

interface AppContextValue {
  user: User | null;
  authReady: boolean;
  firebaseReady: boolean;
  settings: UserSettings;
  updateSettings: (patch: Partial<UserSettings>) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [settings, setSettings] = useState<UserSettings>(loadInitialSettings);

  useEffect(() => {
    const unsubscribe = subscribeAuth((u) => {
      setUser(u);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const resolvedTheme =
      settings.theme === 'system'
        ? window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light'
        : settings.theme;
    root.setAttribute('data-theme', resolvedTheme);
    root.setAttribute('data-font', settings.fontScale);
    root.setAttribute('data-anim', settings.animationMode);
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // Abaikan jika penyimpanan browser dibatasi
    }
  }, [settings]);

  const updateSettings = (patch: Partial<UserSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const value = useMemo(
    () => ({
      user,
      authReady,
      firebaseReady: isFirebaseConfigured,
      settings,
      updateSettings,
    }),
    [user, authReady, settings]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp harus digunakan di dalam AppProvider.');
  return ctx;
}
