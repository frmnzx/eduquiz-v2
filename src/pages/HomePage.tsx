import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Award,
  BarChart3,
  BookOpen,
  Gamepad2,
  History,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export function HomePage() {
  const { user, firebaseReady, settings } = useApp();

  return (
    <div className="stack-md">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            {user?.displayName ? `Halo, ${user.displayName}` : 'Selamat datang di EduQuiz'}
          </h1>
          <p className="page-subtitle">
            Platform belajar dan permainan edukasi untuk SD, SMP, SMA, SMK, dan Madrasah.
          </p>
        </div>
        <span className="badge badge-accent">Jenjang: {settings.preferredLevel}</span>
      </div>

      {!firebaseReady && (
        <div className="banner-warning" role="status">
          <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <strong>Firebase baru belum terhubung.</strong> Isi variabel{' '}
            <code>VITE_FIREBASE_*</code> di file <code>.env</code> untuk mengaktifkan login,
            riwayat cloud, statistik, dan leaderboard.
          </div>
        </div>
      )}

      <section className="panel stack-sm">
        <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Mulai Sesi Belajar</h2>
            <p className="page-subtitle">
              Pilih mata pelajaran atau langsung masuk ke Game Center dengan generator soal AI
              Gemini.
            </p>
          </div>
          <span className="badge badge-info">
            <Sparkles size={13} /> Gemini API Ready
          </span>
        </div>
        <div className="row-wrap" style={{ marginTop: 6 }}>
          <Link to="/mapel" className="btn btn-primary">
            <BookOpen size={17} /> Jelajahi Mata Pelajaran
          </Link>
          <Link to="/game" className="btn">
            <Gamepad2 size={17} /> Buka Game Center
          </Link>
        </div>
      </section>

      <section className="grid-2">
        <Link to="/statistik" className="panel stack-sm">
          <div className="row-wrap">
            <BarChart3 size={18} color="var(--accent)" />
            <strong>Statistik & Progres</strong>
          </div>
          <span className="page-subtitle">
            Pantau akurasi, skor, dan progres nyata per mata pelajaran setelah akun terhubung.
          </span>
        </Link>

        <Link to="/riwayat" className="panel stack-sm">
          <div className="row-wrap">
            <History size={18} color="var(--info)" />
            <strong>Riwayat Permainan</strong>
          </div>
          <span className="page-subtitle">
            Lihat catatan sesi kuis dan skor yang tersimpan di Cloud Firestore.
          </span>
        </Link>

        <Link to="/pencapaian" className="panel stack-sm">
          <div className="row-wrap">
            <Award size={18} color="var(--success)" />
            <strong>Pencapaian</strong>
          </div>
          <span className="page-subtitle">
            Buka lencana belajar dari konsistensi streak dan variasi permainan.
          </span>
        </Link>

        <Link to="/leaderboard" className="panel stack-sm">
          <div className="row-wrap">
            <Trophy size={18} color="var(--accent)" />
            <strong>Leaderboard</strong>
          </div>
          <span className="page-subtitle">
            Bandingkan perolehan skor tertinggi secara berkala bersama pelajar lainnya.
          </span>
        </Link>
      </section>
    </div>
  );
}
