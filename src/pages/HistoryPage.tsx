import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { History } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getRecentHistory } from '../services/firebase/db';
import { getGameById } from '../games/registry/gameRegistry';
import type { GameSessionResult } from '../types';

export function HistoryPage() {
  const { user, firebaseReady } = useApp();
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<GameSessionResult[]>([]);

  useEffect(() => {
    if (!firebaseReady || !user) return;
    let active = true;
    setLoading(true);
    getRecentHistory(user.uid, 25)
      .then((rows) => {
        if (active) setItems(rows);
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
          <History size={28} style={{ color: 'var(--accent)' }} />
          <h1 className="page-title">Riwayat Permainan</h1>
          <p className="muted-sm">
            {!firebaseReady
              ? 'Konfigurasi Firebase diperlukan untuk memuat riwayat sesi cloud.'
              : 'Masuk terlebih dahulu untuk melihat riwayat permainanmu.'}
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
          <h1 className="page-title">Riwayat Permainan</h1>
          <p className="page-subtitle">25 sesi terakhir dari Cloud Firestore.</p>
        </div>
      </header>

      {loading ? (
        <div className="card empty-state">Memuat riwayat...</div>
      ) : items.length === 0 ? (
        <div className="card empty-state">
          <p className="muted-sm">Belum ada riwayat permainan tercatat.</p>
          <Link to="/game" className="btn-primary">
            Mulai Bermain
          </Link>
        </div>
      ) : (
        <section className="card">
          <ul className="stat-list">
            {items.map((row) => {
              const acc = row.total > 0 ? Math.round((row.correct / row.total) * 100) : 0;
              const gameName = getGameById(row.gameId)?.name ?? row.gameId;
              const dateLabel = new Date(row.playedAt).toLocaleString('id-ID', {
                day: '2-digit',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit',
              });
              return (
                <li key={row.sessionId} className="stat-row">
                  <div>
                    <strong>{row.subjectName}</strong>
                    <span className="muted-sm">
                      {gameName} · {row.level} · {dateLabel}
                    </span>
                  </div>
                  <div className="stat-row-right">
                    <strong>{row.score}</strong>
                    <span className="muted-sm">
                      {acc}% · +{row.xpEarned} XP
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
