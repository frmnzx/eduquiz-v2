import type { EducationLevel, SubjectCategory, SubjectItem } from '../../types';
import { SUBJECT_CATEGORIES } from './categories';
import { SUBJECT_CATALOG } from './catalog';
import { REGIONAL_LANGUAGES, type RegionalLanguageOption } from './regional';

export { SUBJECT_CATEGORIES, SUBJECT_CATALOG, REGIONAL_LANGUAGES };
export type { RegionalLanguageOption };

const CATEGORY_MAP = new Map<string, SubjectCategory>(
  SUBJECT_CATEGORIES.map((c) => [c.id, c])
);

const SUBJECT_MAP = new Map<string, SubjectItem>(
  SUBJECT_CATALOG.map((s) => [s.id, s])
);

export function getCategoryById(id: string): SubjectCategory | undefined {
  return CATEGORY_MAP.get(id);
}

export function getSubjectById(id: string): SubjectItem | undefined {
  return SUBJECT_MAP.get(id);
}

export function getSubjectsByCategory(categoryId: string): SubjectItem[] {
  return SUBJECT_CATALOG.filter((s) => s.categoryId === categoryId);
}

export function getPopularSubjects(limit = 8): SubjectItem[] {
  return SUBJECT_CATALOG.filter((s) => s.isPopular).slice(0, limit);
}

export interface SubjectFilterOptions {
  query?: string;
  level?: EducationLevel | 'ALL';
  categoryId?: string | 'ALL';
  onlyFavorites?: boolean;
  favoriteIds?: string[];
}

export function filterSubjects(options: SubjectFilterOptions = {}): SubjectItem[] {
  const {
    query = '',
    level = 'ALL',
    categoryId = 'ALL',
    onlyFavorites = false,
    favoriteIds = [],
  } = options;

  const q = query.trim().toLowerCase();
  const favSet = onlyFavorites ? new Set(favoriteIds) : null;

  return SUBJECT_CATALOG.filter((subject) => {
    if (level !== 'ALL' && !subject.levels.includes(level)) {
      return false;
    }
    if (categoryId !== 'ALL' && subject.categoryId !== categoryId) {
      return false;
    }
    if (favSet && !favSet.has(subject.id)) {
      return false;
    }
    if (!q) return true;

    const categoryName = CATEGORY_MAP.get(subject.categoryId)?.name.toLowerCase() ?? '';
    if (subject.name.toLowerCase().includes(q)) return true;
    if (categoryName.includes(q)) return true;
    if (subject.keywords.some((kw) => kw.toLowerCase().includes(q))) return true;
    if (subject.hasRegionalDropdown) {
      if (REGIONAL_LANGUAGES.some((r) => r.name.toLowerCase().includes(q) || r.regionHint.toLowerCase().includes(q))) {
        return true;
      }
    }
    return false;
  });
}

export function getCategoriesForLevel(level: EducationLevel | 'ALL'): SubjectCategory[] {
  if (level === 'ALL') return SUBJECT_CATEGORIES;
  return SUBJECT_CATEGORIES.filter((c) => c.levels.includes(level));
}
