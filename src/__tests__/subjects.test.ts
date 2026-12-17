import { describe, expect, it } from 'vitest';
import {
  REGIONAL_LANGUAGES,
  SUBJECT_CATALOG,
  SUBJECT_CATEGORIES,
  filterSubjects,
  getSubjectById,
} from '../config/subjects';

describe('Subject catalog (Stage 4)', () => {
  it('contains all 20 numbered categories in order', () => {
    expect(SUBJECT_CATEGORIES).toHaveLength(20);
    const orders = SUBJECT_CATEGORIES.map((c) => c.order);
    expect(orders).toEqual(Array.from({ length: 20 }, (_, i) => i + 1));
  });

  it('has unique subject IDs and valid category references', () => {
    const ids = new Set<string>();
    const categoryIds = new Set(SUBJECT_CATEGORIES.map((c) => c.id));
    for (const subject of SUBJECT_CATALOG) {
      expect(ids.has(subject.id)).toBe(false);
      ids.add(subject.id);
      expect(categoryIds.has(subject.categoryId)).toBe(true);
      expect(subject.iconName.length).toBeGreaterThan(0);
      expect(subject.color).toMatch(/^#[0-9A-Fa-f]{6}$/);
    }
  });

  it('includes all 9 regional languages for Bahasa Daerah dropdown', () => {
    const regional = getSubjectById('bahasa-daerah');
    expect(regional?.hasRegionalDropdown).toBe(true);
    expect(REGIONAL_LANGUAGES).toHaveLength(9);
    const names = REGIONAL_LANGUAGES.map((r) => r.name);
    expect(names).toContain('Bahasa Jawa');
    expect(names).toContain('Bahasa Sunda');
    expect(names).toContain('Bahasa Bali');
    expect(names).toContain('Bahasa Madura');
    expect(names).toContain('Bahasa Bugis');
    expect(names).toContain('Bahasa Makassar');
    expect(names).toContain('Bahasa Batak');
    expect(names).toContain('Bahasa Minangkabau');
    expect(names).toContain('Muatan lokal daerah lainnya');
  });

  it('filters by query keyword including regional languages and level', () => {
    const jawa = filterSubjects({ query: 'jawa' });
    expect(jawa.some((s) => s.id === 'bahasa-daerah')).toBe(true);

    const smkOnly = filterSubjects({ level: 'SMK', categoryId: 'smk-ti' });
    expect(smkOnly.length).toBeGreaterThanOrEqual(6);
    expect(smkOnly.every((s) => s.levels.includes('SMK'))).toBe(true);

    const favs = filterSubjects({
      onlyFavorites: true,
      favoriteIds: ['matematika-umum', 'fisika'],
    });
    expect(favs.map((s) => s.id).sort()).toEqual(['fisika', 'matematika-umum']);
  });
});
