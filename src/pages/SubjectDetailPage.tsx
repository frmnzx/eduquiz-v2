import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Gamepad2, Info, Sparkles, Star } from 'lucide-react';
import {
  REGIONAL_LANGUAGES,
  getCategoryById,
  getSubjectById,
} from '../config/subjects';
import { SubjectIcon } from '../icons/SubjectIcon';
import { useApp } from '../context/AppContext';
import type { Difficulty, EducationLevel } from '../types';
import {
  getFavoriteSubjectIds,
  getSelectedRegionalLanguage,
  pushRecentSubjectId,
  setSelectedRegionalLanguage,
  toggleFavoriteSubjectId,
} from '../utils/subjectPrefs';

const DIFFICULTIES: Array<{ value: Difficulty; label: string; desc: string }> = [
  { value: 'easy', label: 'Mudah', desc: 'Konsep dasar & pengenalan' },
  { value: 'medium', label: 'Sedang', desc: 'Pemahaman & penerapan' },
  { value: 'hard', label: 'Sulit', desc: 'Analisis & studi kasus' },
];

export function SubjectDetailPage() {
  const { subjectId = '' } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { settings } = useApp();

  const subject = getSubjectById(subjectId);
  const category = subject ? getCategoryById(subject.categoryId) : undefined;

  const [isFav, setIsFav] = useState<boolean>(() =>
    getFavoriteSubjectIds().includes(subjectId)
  );
  const [selectedLevel, setSelectedLevel] = useState<EducationLevel>(() => {
    if (subject && subject.levels.includes(settings.preferredLevel)) {
      return settings.preferredLevel;
    }
    return subject?.levels[0] ?? 'SMA';
  });
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [regionalLang, setRegionalLang] = useState<string>(
    () => searchParams.get('lang') || getSelectedRegionalLanguage()
  );

  useEffect(() => {
    if (subject) {
      pushRecentSubjectId(subject.id);
      setIsFav(getFavoriteSubjectIds().includes(subject.id));
      if (subject.levels.includes(settings.preferredLevel)) {
        setSelectedLevel(settings.preferredLevel);
      } else {
        setSelectedLevel(subject.levels[0]);
      }
    }
  }, [subject, settings.preferredLevel]);

  if (!subject) {
    return (
      <div className="page-stack">
        <div className="card empty-state">
          <h1 className="page-title">Mata pelajaran tidak ditemukan</h1>
          <p className="muted-sm">Kode mata pelajaran &ldquo;{subjectId}&rdquo; tidak tersedia.</p>
          <Link to="/mapel" className="btn-primary">
            Kembali ke daftar mapel
          </Link>
        </div>
      </div>
    );
  }

  const regionalOption = subject.hasRegionalDropdown
    ? REGIONAL_LANGUAGES.find((r) => r.id === regionalLang) ?? REGIONAL_LANGUAGES[0]
    : null;

  const displayName = regionalOption
    ? `${subject.name} — ${regionalOption.name}`
    : subject.name;

  const handleToggleFav = () => {
    const next = toggleFavoriteSubjectId(subject.id);
    setIsFav(next.includes(subject.id));
  };

  const handleRegionalChange = (langId: string) => {
    setRegionalLang(langId);
    setSelectedRegionalLanguage(langId);
    setSearchParams({ lang: langId }, { replace: true });
  };

  return (
    <div className="page-stack">
      <div>
        <Link to="/mapel" className="back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Semua Mata Pelajaran</span>
        </Link>
      </div>

      <section className="card detail-hero">
        <div className="detail-hero-top">
          <SubjectIcon name={subject.iconName} color={subject.color} size={26} className="lg" />
          <div className="detail-hero-text">
            {category && (
              <span className="detail-category-badge" style={{ color: category.color }}>
                {category.order}. {category.name}
              </span>
            )}
            <h1 className="page-title">{displayName}</h1>
          </div>
          <button
            type="button"
            className={`fav-icon-btn ${isFav ? 'active' : ''}`}
            onClick={handleToggleFav}
            aria-label={isFav ? 'Hapus dari favorit' : 'Tambah ke favorit'}
          >
            <Star size={20} fill={isFav ? 'currentColor' : 'none'} />
          </button>
        </div>

        {subject.contextNote && (
          <div className="context-banner">
            <Info size={16} aria-hidden="true" />
            <span>{subject.contextNote}</span>
          </div>
        )}

        {subject.hasRegionalDropdown && (
          <div className="detail-field">
            <label htmlFor="detail-regional-select" className="field-label">
              Bahasa Daerah
            </label>
            <select
              id="detail-regional-select"
              className="filter-select"
              value={regionalLang}
              onChange={(e) => handleRegionalChange(e.target.value)}
            >
              {REGIONAL_LANGUAGES.map((lang) => (
                <option key={lang.id} value={lang.id}>
                  {lang.name} — {lang.regionHint}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="detail-field">
          <span className="field-label">Pilih Jenjang</span>
          <div className="pill-row">
            {subject.levels.map((lv) => (
              <button
                key={lv}
                type="button"
                className={`pill-btn ${selectedLevel === lv ? 'active' : ''}`}
                onClick={() => setSelectedLevel(lv)}
              >
                {lv}
              </button>
            ))}
          </div>
        </div>

        <div className="detail-field">
          <span className="field-label">Tingkat Kesulitan</span>
          <div className="difficulty-grid">
            {DIFFICULTIES.map((d) => (
              <button
                key={d.value}
                type="button"
                className={`difficulty-card ${difficulty === d.value ? 'active' : ''}`}
                onClick={() => setDifficulty(d.value)}
              >
                <strong>{d.label}</strong>
                <span>{d.desc}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="detail-actions">
          <Link
            to={`/game?subject=${encodeURIComponent(subject.id)}&level=${encodeURIComponent(
              selectedLevel
            )}&difficulty=${encodeURIComponent(difficulty)}${
              regionalOption ? `&lang=${encodeURIComponent(regionalOption.id)}` : ''
            }`}
            className="btn-primary action-btn"
          >
            <Gamepad2 size={18} aria-hidden="true" />
            <span>Pilih Mode Permainan</span>
          </Link>
        </div>

        <p className="ai-note">
          <Sparkles size={14} aria-hidden="true" />
          <span>
            Soal dinamis untuk <strong>{displayName}</strong> akan dibuat lewat generator AI
            Gemini (Tahap 5).
          </span>
        </p>
      </section>
    </div>
  );
}
