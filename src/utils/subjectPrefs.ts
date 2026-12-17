const FAVORITES_KEY = 'eduquiz_ui_favorites_v2';
const RECENT_KEY = 'eduquiz_ui_recent_subjects_v2';
const REGIONAL_KEY = 'eduquiz_ui_regional_lang_v2';
const MAX_RECENT = 6;

function readStringArray(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Abaikan jika penyimpanan browser dibatasi
  }
}

export function getFavoriteSubjectIds(): string[] {
  return readStringArray(FAVORITES_KEY);
}

export function toggleFavoriteSubjectId(id: string): string[] {
  const current = getFavoriteSubjectIds();
  const next = current.includes(id) ? current.filter((x) => x !== id) : [id, ...current];
  writeJson(FAVORITES_KEY, next);
  return next;
}

export function getRecentSubjectIds(): string[] {
  return readStringArray(RECENT_KEY);
}

export function pushRecentSubjectId(id: string): string[] {
  const current = getRecentSubjectIds().filter((x) => x !== id);
  const next = [id, ...current].slice(0, MAX_RECENT);
  writeJson(RECENT_KEY, next);
  return next;
}

export function getSelectedRegionalLanguage(): string {
  try {
    return localStorage.getItem(REGIONAL_KEY) || 'jawa';
  } catch {
    return 'jawa';
  }
}

export function setSelectedRegionalLanguage(langId: string): void {
  try {
    localStorage.setItem(REGIONAL_KEY, langId);
  } catch {
    // Abaikan jika penyimpanan browser dibatasi
  }
}
