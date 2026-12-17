import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Cloud,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import { calculateAccuracyPercent } from '../games/engines/scoring';
import { getCompletedSession } from '../games/engines/sessionStore';
import { useApp } from '../context/AppContext';
import { syncSessionToCloud } from '../services/firebase/progressSync';

export function ResultPage() {
  const { sessionId = '' } = useParams();
  const { user, firebaseReady } = useApp();
  const record = getCompletedSession(sessionId);
  const [showReview, setShowReview] = useState(true);
  const [syncState, setSyncState] = useState<'idle' | 'syncing' | 'synced' | 'error'>('idle');
  const didSyncRef = useRef<string | null>(null);

  useEffect(() => {
    if (!record || !firebaseReady || !user) return;
    if (didSyncRef.current === record.result.sessionId) return;
    didSyncRef.current = record.result.sessionId;
    setSyncState('syncing');
    syncSessionToCloud(user, record.result)
      .then((ok) => setSyncState(ok ? 'synced' : 'idle'))
      .catch(() => setSyncState('error'));
  }, [record, firebaseReady, user]);

  if (!record) {
    return (
      <div className="page-stack">
        <div className="card empty-state">
          <h1 className="page-title">Hasil sesi tidak ditemukan</h1>
          <p className="muted-sm">
            Data hasil permainan ini sudah dibersihkan dari sesi browser.
          </p>
          <Link to="/game" className="btn-primary">
            Ke Game Center
          </Link>
        </div>
      </div>
    );
  }

  const { result, reviews, gameName } = record;
  const accuracy = calculateAccuracyPercent(result.correct, result.total);

  return (
    <div className="page-stack">
      <section className="card result-hero">
        <Trophy size={32} style={{ color: 'var(--accent)' }} aria-hidden="true" />
        <h1 className="page-title">{gameName} Selesai!</h1>
        <p className="page-subtitle">
          {result.subjectName} · Jenjang {result.level}
        </p>

        <div className="result-kpi-grid">
          <div className="kpi-box">
            <strong>{result.score}</strong>
            <span>Skor</span>
          </div>
          <div className="kpi-box">
            <strong>{accuracy}%</strong>
            <span>Akurasi</span>
          </div>
          <div className="kpi-box">
            <strong>+{result.xpEarned}</strong>
            <span>XP</span>
          </div>
          <div className="kpi-box">
            <strong>
              {result.correct}/{result.total}
            </strong>
            <span>Benar</span>
          </div>
        </div>

        <p className="muted-sm sync-status">
          Durasi: {result.durationSec} detik ·{' '}
          {syncState === 'syncing' && 'Menyimpan ke Cloud Firestore...'}
          {syncState === 'synced' && (
            <>
              <Cloud size={14} style={{ verticalAlign: 'middle', color: 'var(--success)' }} />{' '}
              Tersimpan ke Cloud Firestore
            </>
          )}
          {syncState === 'error' && 'Gagal sinkronisasi ke cloud (periksa koneksi / aturan Firestore)'}
          {syncState === 'idle' &&
            (!firebaseReady
              ? 'Konfigurasi Firebase belum aktif'
              : 'Masuk di Profil untuk menyimpan progres ke cloud')}
        </p>

        <div className="game-card-actions" style={{ width: '100%' }}>
          <Link
            to={`/game/${result.gameId}?subject=${encodeURIComponent(
              result.subjectId
            )}&level=${encodeURIComponent(result.level)}`}
            className="btn-primary game-btn"
          >
            <RotateCcw size={15} aria-hidden="true" />
            <span>Main Lagi</span>
          </Link>
          <Link to="/game" className="btn-secondary game-btn">
            Ganti Mode
          </Link>
        </div>
      </section>

      {reviews.length > 0 && (
        <section className="card category-card">
          <button
            type="button"
            className="category-header-btn"
            onClick={() => setShowReview((v) => !v)}
            aria-expanded={showReview}
          >
            <div className="category-header-text">
              <h2 className="category-title">Pembahasan Jawaban ({reviews.length})</h2>
              <span className="category-meta">Evaluasi setiap soal dan penjelasan konsep</span>
            </div>
            {showReview ? (
              <ChevronDown size={18} className="category-chevron" />
            ) : (
              <ChevronRight size={18} className="category-chevron" />
            )}
          </button>

          {showReview && (
            <ul className="review-list">
              {reviews.map((item, idx) => (
                <li key={`${item.question.question_id}_${idx}`} className="review-item">
                  <div className="review-head">
                    {item.isCorrect ? (
                      <CheckCircle2 size={17} style={{ color: 'var(--success)' }} />
                    ) : (
                      <XCircle size={17} style={{ color: 'var(--danger)' }} />
                    )}
                    <strong>
                      Soal {idx + 1}: {item.question.question}
                    </strong>
                  </div>
                  <p className="review-meta">
                    Jawaban benar:{' '}
                    <strong>{item.question.options[item.question.correct_answer]}</strong>
                    {item.timedOut
                      ? ' (Waktu habis)'
                      : !item.isCorrect && item.selectedIndex !== null
                        ? ` · Pilihanmu: ${item.question.options[item.selectedIndex]}`
                        : ''}
                  </p>
                  <p className="review-exp">{item.question.explanation}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
