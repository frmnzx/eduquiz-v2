import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, Flame, Trophy } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getUserProfile } from '../services/firebase/db';
import {
  getGameStats,
  getSubjectStats,
  type GameStatDoc,
  type SubjectStatDoc,
} from '../services/firebase/progressSync';
import { getGameById } from '../games/registry/gameRegistry';
import type { UserProfile } from '../types';

export function StatsPage() {
  const { user, firebaseReady } = useApp();
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [subjectStats, setSubjectStats] = useState<SubjectStatDoc[]>([]);
  const [gameStats, setGameStats] = useState<GameStatDoc[]>([]);

  useEffect(() => {
    if (!firebaseReady || !user) return;
    let active = true;
    setLoading(true);
    Promise.all([
      getUserProfile(user.uid),
      getSubjectStats(user.uid),
      getGameStats(user.uid),
    ])
      .then(([p, subs, games]) => {
        if (!active) return;
        setProfile(p);
        setSubjectStats(subs);
        setGameStats(games);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [firebaseReady, user]);

  if (!firebaseReady) {
    return (
      <div className="page-stack">
        <div className="card empty-state">
          <BarChart3 size={28} style={{ color: 'var(--accent)' }} />
          <h1 className="page-title">Statistik Belajar</h1>
          <p className="muted-sm">
            Hubungkan proyek Firebase baru di environment variable untuk menyimpan dan membaca
            statistik belajar secara cloud.
          </p>
          <Link to="/pengaturan" className="btn-secondary">
            Buka Pengaturan
          </Link>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="page-stack">
        <div className="card empty-state">
          <BarChart3 size={28} style={{ color: 'var(--accent)' }} />
          <h1 className="page-title">Statistik Belajar</h1>
          <p className="muted-sm">Masuk terlebih dahulu untuk melihat progres belajarmu.</p>
          <Link to="/profil" className="btn-primary">
            Masuk di Profil
          </Link>
        </div>
      </div>
    );
  }

  const totalSessions = gameStats.reduce((sum, g) => sum + g.sessions, 0);
  const totalCorrect = gameStats.reduce((sum, g) => sum + g.correct, 0);
  const totalQuestions = gameStats.reduce((sum, g) => sum + g.total, 0);
  const overallAccuracy =
    totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  return (
    <div className="page-stack">
      <header className="page-header">
        <div>
          <h1 className="page-title">Statistik Belajar</h1>
          <p className="page-subtitle">Ringkasan nyata dari aktivitas belajarmu di Cloud Firestore.</p>
        </div>
      </header>

      {loading ? (
        <div className="card empty-state">Memuat statistik...</div>
      ) : (
        <>
          <section className="result-kpi-grid">
            <div className="card kpi-box">
              <strong>{profile?.totalXp ?? 0}</strong>
              <span>Total XP</span>
            </div>
            <div className="card kpi-box">
              <strong>{totalSessions}</strong>
              <span>Total Sesi</span>
            </div>
            <div className="card kpi-box">
              <strong>{overallAccuracy}%</strong>
              <span>Akurasi</span>
            </div>
            <div className="card kpi-box">
              <strong>{profile?.streak?.currentConsecutiveDays ?? 0} hr</strong>
              <span>Streak (×{profile?.streak?.multiplier ?? 1})</span>
            </div>
          </section>

          {totalSessions === 0 ? (
            <div className="card empty-state">
              <p className="muted-sm">
                Belum ada sesi tercatat. Mulai main untuk mengisi statistikmu.
              </p>
              <Link to="/game" className="btn-primary">
                Ke Game Center
              </Link>
            </div>
          ) : (
            <>
              <section className="card">
                <h2 className="category-title" style={{ marginBottom: 10 }}>
                  <Flame size={16} style={{ verticalAlign: 'middle' }} /> Per Mata Pelajaran
                </h2>
                <ul className="stat-list">
                  {subjectStats.map((s) => {
                    const acc = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
                    return (
                      <li key={s.subjectId} className="stat-row">
                        <div>
                          <strong>{s.subjectName}</strong>
                          <span className="muted-sm">
                            {s.sessions} sesi · Skor terbaik {s.bestScore}
                          </span>
                        </div>
                        <span className="meta-pill">{acc}%</span>
                      </li>
                    );
                  })}
                </ul>
              </section>

              <section className="card">
                <h2 className="category-title" style={{ marginBottom: 10 }}>
                  <Trophy size={16} style={{ verticalAlign: 'middle' }} /> Per Mode Permainan
                </h2>
                <ul className="stat-list">
                  {gameStats.map((g) => {
                    const def = getGameById(g.gameId);
                    const acc = g.total > 0 ? Math.round((g.correct / g.total) * 100) : 0;
                    return (
                      <li key={g.gameId} className="stat-row">
                        <div>
                          <strong>{def?.name ?? g.gameId}</strong>
                          <span className="muted-sm">
                            {g.sessions} sesi · Skor terbaik {g.bestScore}
                          </span>
                        </div>
                        <span className="meta-pill">{acc}%</span>
                      </li>
                    );
                  })}
                </ul>
              </section>
            </>
          )}
        </>
      )}
    </div>
  );
}
