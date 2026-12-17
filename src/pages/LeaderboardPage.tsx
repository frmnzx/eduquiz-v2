import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Medal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getTopLeaderboard } from '../services/firebase/db';

interface LeaderboardRow {
  id: string;
  uid?: string;
  displayName?: string;
  score?: number;
  totalXp?: number;
  streakDays?: number;
}

export function LeaderboardPage() {
  const { user, firebaseReady } = useApp();
  const [loading, setLoading] = useState(false);
  const [rows, setRows] = useState<LeaderboardRow[]>([]);

  useEffect(() => {
    if (!firebaseReady || !user) return;
    let active = true;
    setLoading(true);
    getTopLeaderboard(25)
      .then((data) => {
        if (active) setRows(data as LeaderboardRow[]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [firebaseReady, user]);

  if (!firebaseReady || !user) {
    return (
      <div className="page-stack">
        <div className="card empty-state">
          <Medal size={28} style={{ color: 'var(--accent)' }} />
          <h1 className="page-title">Leaderboard</h1>
          <p className="muted-sm">
            {!firebaseReady
              ? 'Konfigurasi Firebase diperlukan untuk memuat papan peringkat cloud.'
              : 'Masuk terlebih dahulu untuk melihat peringkat pelajar EduQuiz.'}
          </p>
          <Link to={!firebaseReady ? '/pengaturan' : '/profil'} className="btn-primary">
            {!firebaseReady ? 'Buka Pengaturan' : 'Masuk di Profil'}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-stack">
      <header className="page-header">
        <div>
          <h1 className="page-title">Leaderboard</h1>
          <p className="page-subtitle">Skor tertinggi berdasarkan data Cloud Firestore.</p>
        </div>
      </header>

      {loading ? (
        <div className="card empty-state">Memuat peringkat...</div>
      ) : rows.length === 0 ? (
        <div className="card empty-state">
          <p className="muted-sm">Belum ada skor masuk di leaderboard.</p>
          <Link to="/game" className="btn-primary">
            Jadi yang Pertama
          </Link>
        </div>
      ) : (
        <section className="card">
          <ul className="stat-list">
            {rows.map((row, idx) => {
              const isMe = row.uid === user.uid || row.id === user.uid;
              return (
                <li
                  key={row.id}
                  className={`stat-row ${isMe ? 'highlight-row' : ''}`}
                >
                  <div className="lb-left">
                    <span className="rank-badge">#{idx + 1}</span>
                    <div>
                      <strong>
                        {row.displayName || 'Pelajar EduQuiz'} {isMe ? '(Kamu)' : ''}
                      </strong>
                      <span className="muted-sm">
                        {row.totalXp ?? 0} XP · Streak {row.streakDays ?? 0} hari
                      </span>
                    </div>
                  </div>
                  <strong className="lb-score">{row.score ?? 0}</strong>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
