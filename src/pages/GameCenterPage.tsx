import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Clock, Heart, Play, ShieldAlert } from 'lucide-react';
import { GAME_REGISTRY } from '../games/registry/gameRegistry';
import { GameIcon } from '../games/registry/GameIcon';
import {
  REGIONAL_LANGUAGES,
  SUBJECT_CATALOG,
  getSubjectById,
} from '../config/subjects';
import { useApp } from '../context/AppContext';
import type { Difficulty, EducationLevel } from '../types';

const LEVELS: EducationLevel[] = ['SD', 'SMP', 'SMA', 'SMK', 'Madrasah'];
const DIFFICULTIES: Array<{ value: Difficulty; label: string }> = [
  { value: 'easy', label: 'Mudah' },
  { value: 'medium', label: 'Sedang' },
  { value: 'hard', label: 'Sulit' },
];

export function GameCenterPage() {
  const { settings } = useApp();
  const [searchParams] = useSearchParams();

  const initialSubjectId = searchParams.get('subject') || 'matematika-umum';
  const initialLevel = (searchParams.get('level') as EducationLevel) || settings.preferredLevel;
  const initialDifficulty = (searchParams.get('difficulty') as Difficulty) || 'medium';
  const initialLang = searchParams.get('lang') || 'jawa';

  const [subjectId, setSubjectId] = useState<string>(initialSubjectId);
  const [level, setLevel] = useState<EducationLevel>(
    LEVELS.includes(initialLevel) ? initialLevel : 'SMA'
  );
  const [difficulty, setDifficulty] = useState<Difficulty>(
    ['easy', 'medium', 'hard'].includes(initialDifficulty) ? initialDifficulty : 'medium'
  );
  const [topic, setTopic] = useState<string>('Konsep Dasar');
  const [regionalLang, setRegionalLang] = useState<string>(initialLang);

  const levelSubjects = useMemo(
    () => SUBJECT_CATALOG.filter((s) => s.levels.includes(level)),
    [level]
  );

  const selectedSubject = getSubjectById(subjectId) ?? levelSubjects[0] ?? SUBJECT_CATALOG[0];

  const buildQuery = (supportsMixed: boolean) => {
    const params = new URLSearchParams();
    params.set('level', level);
    params.set('difficulty', difficulty);
    params.set('topic', topic.trim() || 'Konsep Dasar');
    if (supportsMixed) {
      params.set('subject', 'campuran');
    } else {
      params.set('subject', selectedSubject.id);
      if (selectedSubject.hasRegionalDropdown) {
        params.set('lang', regionalLang);
      }
    }
    return params.toString();
  };

  return (
    <div className="page-stack">
      <header className="page-header">
        <div>
          <h1 className="page-title">Game Center</h1>
          <p className="page-subtitle">
            6 mesin permainan terpisah dengan aturan, timer, dan sistem skor berbeda.
          </p>
        </div>
      </header>

      <section className="card filter-panel" aria-label="Pengaturan cepat sesi">
        <div className="filter-controls-row">
          <select
            className="filter-select"
            value={level}
            onChange={(e) => setLevel(e.target.value as EducationLevel)}
            aria-label="Pilih jenjang"
          >
            {LEVELS.map((lv) => (
              <option key={lv} value={lv}>
                Jenjang {lv}
              </option>
            ))}
          </select>

          <select
            className="filter-select"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as Difficulty)}
            aria-label="Pilih tingkat kesulitan"
          >
            {DIFFICULTIES.map((d) => (
              <option key={d.value} value={d.value}>
                Kesulitan: {d.label}
              </option>
            ))}
          </select>
        </div>

        <select
          className="filter-select"
          value={selectedSubject.id}
          onChange={(e) => setSubjectId(e.target.value)}
          aria-label="Pilih mata pelajaran"
        >
          {levelSubjects.map((sub) => (
            <option key={sub.id} value={sub.id}>
              {sub.name}
            </option>
          ))}
        </select>

        {selectedSubject.hasRegionalDropdown && (
          <select
            className="filter-select"
            value={regionalLang}
            onChange={(e) => setRegionalLang(e.target.value)}
            aria-label="Pilih bahasa daerah"
          >
            {REGIONAL_LANGUAGES.map((lang) => (
              <option key={lang.id} value={lang.id}>
                {lang.name} ({lang.regionHint})
              </option>
            ))}
          </select>
        )}

        <input
          type="text"
          className="text-input"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Topik khusus (mis. Aljabar, Hukum Newton, Teks Eksposisi)..."
          aria-label="Topik materi"
        />
      </section>

      <section className="game-grid" aria-label="Daftar mode permainan">
        {GAME_REGISTRY.map((game) => {
          const qs = buildQuery(game.supportsMixedSubjects);
          return (
            <article key={game.game_id} className="card game-card">
              <div className="game-card-top">
                <GameIcon name={game.iconName} color={game.accentColor} />
                <div className="game-card-title-wrap">
                  <h2 className="game-card-title">{game.name}</h2>
                  <span className="game-mechanics-tag" style={{ color: game.accentColor }}>
                    {game.mechanics}
                  </span>
                </div>
              </div>

              <p className="game-card-desc">{game.shortDesc}</p>

              <div className="game-meta-row">
                <span className="meta-pill">
                  <ShieldAlert size={13} aria-hidden="true" />
                  {game.game_id === 'time_attack_endless'
                    ? 'Batch 5 soal+'
                    : `${game.defaultQuestionCount} soal`}
                </span>
                <span className="meta-pill">
                  <Clock size={13} aria-hidden="true" />
                  {game.timePerQuestionSec ? `${game.timePerQuestionSec} dtk/soal` : 'Bebas waktu'}
                </span>
                {game.lives !== null && (
                  <span className="meta-pill">
                    <Heart size={13} aria-hidden="true" />
                    {game.lives} nyawa
                  </span>
                )}
              </div>

              <div className="game-card-actions">
                <Link to={`/game/${game.game_id}?${qs}`} className="btn-secondary game-btn">
                  Detail
                </Link>
                <Link to={`/play/${game.game_id}?${qs}`} className="btn-primary game-btn">
                  <Play size={15} aria-hidden="true" />
                  <span>Main</span>
                </Link>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
