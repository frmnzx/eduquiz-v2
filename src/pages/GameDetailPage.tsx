import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Play } from 'lucide-react';
import { getGameById } from '../games/registry/gameRegistry';
import { GameIcon } from '../games/registry/GameIcon';
import {
  REGIONAL_LANGUAGES,
  SUBJECT_CATALOG,
  getSubjectById,
} from '../config/subjects';
import { useApp } from '../context/AppContext';
import type { Difficulty, EducationLevel } from '../types';

const LEVELS: EducationLevel[] = ['SD', 'SMP', 'SMA', 'SMK', 'Madrasah'];
const GRADE_OPTIONS: Record<EducationLevel, string[]> = {
  SD: ['1', '2', '3', '4', '5', '6'],
  SMP: ['7', '8', '9'],
  SMA: ['10', '11', '12'],
  SMK: ['10', '11', '12'],
  Madrasah: ['MI 1-6', 'MTs 7-9', 'MA 10-12'],
};

export function GameDetailPage() {
  const { gameId = '' } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { settings } = useApp();

  const game = getGameById(gameId);

  const [level, setLevel] = useState<EducationLevel>(() => {
    const param = searchParams.get('level') as EducationLevel;
    return LEVELS.includes(param) ? param : settings.preferredLevel;
  });
  const [grade, setGrade] = useState<string>(() => GRADE_OPTIONS[level][0]);
  const [subjectId, setSubjectId] = useState<string>(
    () => searchParams.get('subject') || 'matematika-umum'
  );
  const [difficulty, setDifficulty] = useState<Difficulty>(() => {
    const param = searchParams.get('difficulty') as Difficulty;
    return ['easy', 'medium', 'hard'].includes(param) ? param : 'medium';
  });
  const [topic, setTopic] = useState<string>(() => searchParams.get('topic') || 'Konsep Dasar');
  const [regionalLang, setRegionalLang] = useState<string>(() => searchParams.get('lang') || 'jawa');
  const [count, setCount] = useState<number>(() => game?.defaultQuestionCount ?? 10);

  const levelSubjects = useMemo(
    () => SUBJECT_CATALOG.filter((s) => s.levels.includes(level)),
    [level]
  );

  const selectedSubject = getSubjectById(subjectId) ?? levelSubjects[0] ?? SUBJECT_CATALOG[0];

  if (!game) {
    return (
      <div className="page-stack">
        <div className="card empty-state">
          <h1 className="page-title">Mode permainan tidak ditemukan</h1>
          <Link to="/game" className="btn-primary">
            Kembali ke Game Center
          </Link>
        </div>
      </div>
    );
  }

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set('level', level);
    params.set('grade', grade);
    params.set('difficulty', difficulty);
    params.set('topic', topic.trim() || 'Konsep Dasar');
    params.set('count', String(count));
    if (game.supportsMixedSubjects) {
      params.set('subject', 'campuran');
    } else {
      params.set('subject', selectedSubject.id);
      if (selectedSubject.hasRegionalDropdown) {
        params.set('lang', regionalLang);
      }
    }
    navigate(`/play/${game.game_id}?${params.toString()}`);
  };

  return (
    <div className="page-stack">
      <div>
        <Link to="/game" className="back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Kembali ke Game Center</span>
        </Link>
      </div>

      <section className="card detail-hero">
        <div className="detail-hero-top">
          <GameIcon name={game.iconName} color={game.accentColor} size={26} />
          <div className="detail-hero-text">
            <span className="detail-category-badge" style={{ color: game.accentColor }}>
              ID Engine: {game.game_id}
            </span>
            <h1 className="page-title">{game.name}</h1>
          </div>
        </div>

        <p className="page-subtitle">{game.shortDesc}</p>

        <ul className="rules-list">
          {game.rules.map((rule) => (
            <li key={rule}>
              <CheckCircle2 size={15} style={{ color: game.accentColor }} aria-hidden="true" />
              <span>{rule}</span>
            </li>
          ))}
        </ul>

        <form onSubmit={handleStart} className="detail-form">
          <div className="filter-controls-row">
            <label className="detail-field flex-1">
              <span className="field-label">Jenjang</span>
              <select
                className="filter-select"
                value={level}
                onChange={(e) => {
                  const nextLv = e.target.value as EducationLevel;
                  setLevel(nextLv);
                  setGrade(GRADE_OPTIONS[nextLv][0]);
                }}
              >
                {LEVELS.map((lv) => (
                  <option key={lv} value={lv}>
                    {lv}
                  </option>
                ))}
              </select>
            </label>

            <label className="detail-field flex-1">
              <span className="field-label">Kelas / Tingkat</span>
              <select
                className="filter-select"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
              >
                {GRADE_OPTIONS[level].map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {!game.supportsMixedSubjects && (
            <label className="detail-field">
              <span className="field-label">Mata Pelajaran</span>
              <select
                className="filter-select"
                value={selectedSubject.id}
                onChange={(e) => setSubjectId(e.target.value)}
              >
                {levelSubjects.map((sub) => (
                  <option key={sub.id} value={sub.id}>
                    {sub.name}
                  </option>
                ))}
              </select>
            </label>
          )}

          {!game.supportsMixedSubjects && selectedSubject.hasRegionalDropdown && (
            <label className="detail-field">
              <span className="field-label">Bahasa Daerah</span>
              <select
                className="filter-select"
                value={regionalLang}
                onChange={(e) => setRegionalLang(e.target.value)}
              >
                {REGIONAL_LANGUAGES.map((lang) => (
                  <option key={lang.id} value={lang.id}>
                    {lang.name} ({lang.regionHint})
                  </option>
                ))}
              </select>
            </label>
          )}

          <label className="detail-field">
            <span className="field-label">Topik Materi</span>
            <input
              type="text"
              className="text-input"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Contoh: Persamaan Linear, Fotosintesis, Jaringan LAN..."
            />
          </label>

          <div className="filter-controls-row">
            <label className="detail-field flex-1">
              <span className="field-label">Kesulitan</span>
              <select
                className="filter-select"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as Difficulty)}
              >
                <option value="easy">Mudah</option>
                <option value="medium">Sedang</option>
                <option value="hard">Sulit</option>
              </select>
            </label>

            {game.game_id !== 'time_attack_endless' && (
              <label className="detail-field flex-1">
                <span className="field-label">Jumlah Soal</span>
                <select
                  className="filter-select"
                  value={count}
                  onChange={(e) => setCount(Number(e.target.value))}
                >
                  <option value={5}>5 soal</option>
                  <option value={8}>8 soal</option>
                  <option value={10}>10 soal</option>
                  <option value={15}>15 soal</option>
                  <option value={20}>20 soal</option>
                </select>
              </label>
            )}
          </div>

          <button type="submit" className="btn-primary action-btn">
            <Play size={18} aria-hidden="true" />
            <span>Mulai {game.name}</span>
          </button>
        </form>
      </section>
    </div>
  );
}
