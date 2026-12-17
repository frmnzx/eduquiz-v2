import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  ChevronRight,
  Clock,
  Flame,
  Search,
  Star,
  X,
} from 'lucide-react';
import {
  REGIONAL_LANGUAGES,
  SUBJECT_CATEGORIES,
  filterSubjects,
  getCategoriesForLevel,
  getPopularSubjects,
  getSubjectById,
} from '../config/subjects';
import { SubjectIcon } from '../icons/SubjectIcon';
import { useApp } from '../context/AppContext';
import type { EducationLevel, SubjectItem } from '../types';
import {
  getFavoriteSubjectIds,
  getRecentSubjectIds,
  getSelectedRegionalLanguage,
  pushRecentSubjectId,
  setSelectedRegionalLanguage,
  toggleFavoriteSubjectId,
} from '../utils/subjectPrefs';

const LEVEL_OPTIONS: Array<{ value: EducationLevel | 'ALL'; label: string }> = [
  { value: 'ALL', label: 'Semua' },
  { value: 'SD', label: 'SD' },
  { value: 'SMP', label: 'SMP' },
  { value: 'SMA', label: 'SMA' },
  { value: 'SMK', label: 'SMK' },
  { value: 'Madrasah', label: 'Madrasah' },
];

export function SubjectsPage() {
  const { settings } = useApp();
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState<EducationLevel | 'ALL'>(settings.preferredLevel || 'ALL');
  const [categoryId, setCategoryId] = useState<string | 'ALL'>('ALL');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => getFavoriteSubjectIds());
  const [recentIds, setRecentIds] = useState<string[]>(() => getRecentSubjectIds());
  const [regionalLang, setRegionalLang] = useState<string>(() => getSelectedRegionalLanguage());
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({
    agama: true,
    kewarganegaraan: true,
    bahasa: true,
    matematika: true,
    ipa: true,
  });

  const isFiltering = query.trim().length > 0 || categoryId !== 'ALL' || onlyFavorites;

  const filtered = useMemo(
    () =>
      filterSubjects({
        query,
        level,
        categoryId,
        onlyFavorites,
        favoriteIds,
      }),
    [query, level, categoryId, onlyFavorites, favoriteIds]
  );

  const grouped = useMemo(() => {
    const map = new Map<string, SubjectItem[]>();
    for (const item of filtered) {
      const list = map.get(item.categoryId);
      if (list) list.push(item);
      else map.set(item.categoryId, [item]);
    }
    return SUBJECT_CATEGORIES.filter((cat) => map.has(cat.id)).map((cat) => ({
      category: cat,
      items: map.get(cat.id) ?? [],
    }));
  }, [filtered]);

  const availableCategories = useMemo(() => getCategoriesForLevel(level), [level]);

  const popularSubjects = useMemo(
    () => getPopularSubjects(8).filter((s) => level === 'ALL' || s.levels.includes(level)),
    [level]
  );

  const recentSubjects = useMemo(
    () =>
      recentIds
        .map((id) => getSubjectById(id))
        .filter((s): s is SubjectItem => Boolean(s)),
    [recentIds]
  );

  const handleToggleFavorite = (id: string) => {
    setFavoriteIds(toggleFavoriteSubjectId(id));
  };

  const handleOpenSubject = (id: string) => {
    setRecentIds(pushRecentSubjectId(id));
  };

  const handleRegionalChange = (langId: string) => {
    setRegionalLang(langId);
    setSelectedRegionalLanguage(langId);
  };

  const toggleCategory = (id: string) => {
    setOpenCategories((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAllVisible = () => {
    const next: Record<string, boolean> = {};
    for (const g of grouped) next[g.category.id] = true;
    setOpenCategories(next);
  };

  const collapseAllVisible = () => {
    setOpenCategories({});
  };

  const selectedRegionalName =
    REGIONAL_LANGUAGES.find((r) => r.id === regionalLang)?.name ?? 'Bahasa Jawa';

  return (
    <div className="page-stack">
      <header className="page-header">
        <div>
          <h1 className="page-title">Mata Pelajaran</h1>
          <p className="page-subtitle">
            {filtered.length} mata pelajaran dari {grouped.length} kelompok
            {level !== 'ALL' ? ` untuk jenjang ${level}` : ''}.
          </p>
        </div>
      </header>

      <section className="card filter-panel" aria-label="Pencarian dan filter mata pelajaran">
        <div className="search-input-wrap">
          <Search size={18} className="search-input-icon" aria-hidden="true" />
          <input
            type="search"
            className="search-input"
            placeholder="Cari mapel atau kata kunci (mis. fisika, rpl, jawa, akuntansi)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Cari mata pelajaran"
          />
          {query && (
            <button
              type="button"
              className="icon-clear-btn"
              onClick={() => setQuery('')}
              aria-label="Hapus pencarian"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="pill-row" role="tablist" aria-label="Filter jenjang">
          {LEVEL_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              role="tab"
              aria-selected={level === opt.value}
              className={`pill-btn ${level === opt.value ? 'active' : ''}`}
              onClick={() => {
                setLevel(opt.value);
                if (
                  categoryId !== 'ALL' &&
                  !getCategoriesForLevel(opt.value).some((c) => c.id === categoryId)
                ) {
                  setCategoryId('ALL');
                }
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="filter-controls-row">
          <select
            className="filter-select"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            aria-label="Filter kelompok mata pelajaran"
          >
            <option value="ALL">Semua Kelompok ({availableCategories.length})</option>
            {availableCategories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.order}. {cat.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            className={`fav-filter-btn ${onlyFavorites ? 'active' : ''}`}
            onClick={() => setOnlyFavorites((v) => !v)}
            aria-pressed={onlyFavorites}
          >
            <Star size={15} fill={onlyFavorites ? 'currentColor' : 'none'} />
            <span>Favorit ({favoriteIds.length})</span>
          </button>
        </div>
      </section>

      {!isFiltering && recentSubjects.length > 0 && (
        <section className="compact-section" aria-label="Terakhir dibuka">
          <div className="section-label-row">
            <span className="section-label">
              <Clock size={14} aria-hidden="true" /> Terakhir Dibuka
            </span>
          </div>
          <div className="chip-scroll">
            {recentSubjects.map((sub) => (
              <Link
                key={sub.id}
                to={
                  sub.hasRegionalDropdown
                    ? `/mapel/${sub.id}?lang=${encodeURIComponent(regionalLang)}`
                    : `/mapel/${sub.id}`
                }
                className="subject-chip"
                onClick={() => handleOpenSubject(sub.id)}
              >
                <SubjectIcon name={sub.iconName} color={sub.color} size={15} className="sm" />
                <span>{sub.name}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {!isFiltering && popularSubjects.length > 0 && (
        <section className="compact-section" aria-label="Mata pelajaran populer">
          <div className="section-label-row">
            <span className="section-label">
              <Flame size={14} aria-hidden="true" /> Mapel Populer
            </span>
          </div>
          <div className="popular-grid">
            {popularSubjects.map((sub) => (
              <Link
                key={sub.id}
                to={`/mapel/${sub.id}`}
                className="popular-card"
                onClick={() => handleOpenSubject(sub.id)}
              >
                <SubjectIcon name={sub.iconName} color={sub.color} size={18} />
                <span className="popular-card-name">{sub.name}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {grouped.length > 1 && !isFiltering && (
        <div className="accordion-toolbar">
          <span className="muted-sm">Ketuk kelompok untuk membuka/menutup daftar mapel</span>
          <div className="toolbar-actions">
            <button type="button" className="text-btn" onClick={expandAllVisible}>
              Buka semua
            </button>
            <button type="button" className="text-btn" onClick={collapseAllVisible}>
              Tutup semua
            </button>
          </div>
        </div>
      )}

      {grouped.length === 0 ? (
        <div className="card empty-state">
          <p>
            {onlyFavorites
              ? 'Belum ada mata pelajaran favorit yang cocok dengan filter ini.'
              : 'Tidak ada mata pelajaran yang cocok dengan pencarianmu.'}
          </p>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setQuery('');
              setCategoryId('ALL');
              setLevel('ALL');
              setOnlyFavorites(false);
            }}
          >
            Reset filter
          </button>
        </div>
      ) : (
        <div className="category-list">
          {grouped.map(({ category, items }) => {
            const isOpen = isFiltering || Boolean(openCategories[category.id]);
            return (
              <section key={category.id} className="card category-card">
                <button
                  type="button"
                  className="category-header-btn"
                  onClick={() => toggleCategory(category.id)}
                  aria-expanded={isOpen}
                >
                  <span
                    className="category-accent-dot"
                    style={{ backgroundColor: category.color }}
                    aria-hidden="true"
                  />
                  <div className="category-header-text">
                    <h2 className="category-title">
                      {category.order}. {category.name}
                    </h2>
                    <span className="category-meta">
                      {items.length} mapel · {category.levels.join(', ')}
                    </span>
                  </div>
                  {isOpen ? (
                    <ChevronDown size={18} className="category-chevron" aria-hidden="true" />
                  ) : (
                    <ChevronRight size={18} className="category-chevron" aria-hidden="true" />
                  )}
                </button>

                {isOpen && (
                  <ul className="subject-list">
                    {items.map((sub) => {
                      const isFav = favoriteIds.includes(sub.id);
                      const detailPath = sub.hasRegionalDropdown
                        ? `/mapel/${sub.id}?lang=${encodeURIComponent(regionalLang)}`
                        : `/mapel/${sub.id}`;

                      return (
                        <li key={sub.id} className="subject-row-wrap">
                          <div className="subject-row">
                            <Link
                              to={detailPath}
                              className="subject-row-link"
                              onClick={() => handleOpenSubject(sub.id)}
                            >
                              <SubjectIcon name={sub.iconName} color={sub.color} size={18} />
                              <div className="subject-row-body">
                                <span className="subject-row-name">{sub.name}</span>
                                <span className="subject-row-meta">
                                  {sub.levels.join(' · ')}
                                  {sub.contextNote ? ` — ${sub.contextNote}` : ''}
                                </span>
                              </div>
                            </Link>
                            <button
                              type="button"
                              className={`fav-icon-btn ${isFav ? 'active' : ''}`}
                              onClick={() => handleToggleFavorite(sub.id)}
                              aria-label={
                                isFav
                                  ? `Hapus ${sub.name} dari favorit`
                                  : `Tambahkan ${sub.name} ke favorit`
                              }
                            >
                              <Star size={17} fill={isFav ? 'currentColor' : 'none'} />
                            </button>
                          </div>

                          {sub.hasRegionalDropdown && (
                            <div className="regional-dropdown-box">
                              <label htmlFor="regional-lang-select" className="regional-label">
                                Pilih bahasa daerah:
                              </label>
                              <select
                                id="regional-lang-select"
                                className="filter-select"
                                value={regionalLang}
                                onChange={(e) => handleRegionalChange(e.target.value)}
                              >
                                {REGIONAL_LANGUAGES.map((lang) => (
                                  <option key={lang.id} value={lang.id}>
                                    {lang.name} ({lang.regionHint})
                                  </option>
                                ))}
                              </select>
                              <Link
                                to={`/mapel/${sub.id}?lang=${encodeURIComponent(regionalLang)}`}
                                className="regional-go-link"
                                onClick={() => handleOpenSubject(sub.id)}
                              >
                                Buka {selectedRegionalName} →
                              </Link>
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
