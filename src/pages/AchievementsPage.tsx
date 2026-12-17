import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, Lock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ACHIEVEMENT_CATALOG } from '../features/achievements/achievements';
import { getUnlockedAchievementIds } from '../services/firebase/progressSync';

export function AchievementsPage() {
  const { user, firebaseReady } = useApp();
  const [unlockedIds, setUnlockedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!firebaseReady || !user) return;
    let active = true;
    setLoading(true);
    getUnlockedAchievementIds(user.uid)
      .then((ids) => {
        if (active) setUnlockedIds(ids);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [firebaseReady, user]);

  const unlockedSet = new Set(unlockedIds);

  return (
    <div className="page-stack">
      <header className="page-header">
        <div>
          <h1 className="page-title">Pencapaian</h1>
          <p className="page-subtitle">
            {unlockedIds.length} dari {ACHIEVEMENT_CATALOG.length} lencana terbuka.
          </p>
        </div>
      </header>

      {(!firebaseReady || !user) && (
        <div className="context-banner">
          <Award size={16} aria-hidden="true" />
          <span>
            {!firebaseReady
              ? 'Hubungkan Firebase untuk melacak dan menyimpan lencana pencapaianmu.'
              : 'Masuk di halaman Profil agar lencana terbuka otomatis saat bermain.'}
          </span>
        </div>
      )}

      {loading ? (
        <div className="card empty-state">Memuat pencapaian...</div>
      ) : (
        <section className="game-grid">
          {ACHIEVEMENT_CATALOG.map((ach) => {
            const unlocked = unlockedSet.has(ach.id);
            return (
              <article
                key={ach.id}
                className={`card achievement-card ${unlocked ? 'unlocked' : 'locked'}`}
              >
                <div className="achievement-icon">
                  {unlocked ? (
                    <CheckCircle2 size={22} style={{ color: 'var(--success)' }} />
                  ) : (
                    <Lock size={20} style={{ color: 'var(--text-muted)' }} />
                  )}
                </div>
                <div>
                  <h2 className="game-card-title">{ach.title}</h2>
                  <p className="muted-sm">{ach.description}</p>
                </div>
              </article>
            );
          })}
        </section>
      )}

      <div>
        <Link to="/game" className="btn-secondary action-btn">
          Main Sekarang untuk Membuka Lencana
        </Link>
      </div>
    </div>
  );
}
