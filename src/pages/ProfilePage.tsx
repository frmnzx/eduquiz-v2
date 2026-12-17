import { useState, type FormEvent } from 'react';
import { AlertTriangle, LogIn, LogOut, UserPlus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  loginWithEmail,
  loginWithGoogle,
  logoutUser,
  registerWithEmail,
} from '../services/firebase/auth';

export function ProfilePage() {
  const { user, firebaseReady, settings } = useApp();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      if (mode === 'login') {
        await loginWithEmail(email, password);
      } else {
        await registerWithEmail(name, email, password);
      }
      setPassword('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memproses autentikasi.');
    } finally {
      setBusy(false);
    }
  };

  const handleGoogle = async () => {
    setError(null);
    setBusy(true);
    try {
      await loginWithGoogle();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal masuk dengan Google.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="stack-md">
      <div className="page-header">
        <div>
          <h1 className="page-title">Profil Pengguna</h1>
          <p className="page-subtitle">Kelola akun cloud untuk menyimpan progres belajarmu.</p>
        </div>
      </div>

      {!firebaseReady && (
        <div className="banner-warning" role="status">
          <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            Koneksi Firebase belum aktif. Buat proyek Firebase baru dan isi{' '}
            <code>VITE_FIREBASE_*</code> di file <code>.env</code> untuk menggunakan fitur login.
          </div>
        </div>
      )}

      {user ? (
        <section className="panel stack-md">
          <div>
            <h2 style={{ margin: 0, fontSize: '1.15rem' }}>
              {user.displayName || 'Pelajar EduQuiz'}
            </h2>
            <p className="page-subtitle">{user.email}</p>
          </div>
          <div className="row-wrap">
            <span className="badge badge-accent">Jenjang utama: {settings.preferredLevel}</span>
            <span className="badge badge-success">Akun Cloud Aktif</span>
          </div>
          <div>
            <button type="button" className="btn" onClick={logoutUser}>
              <LogOut size={16} /> Keluar
            </button>
          </div>
        </section>
      ) : (
        <section className="panel stack-md" style={{ maxWidth: 440 }}>
          <div className="row-wrap">
            <button
              type="button"
              className={`btn ${mode === 'login' ? 'btn-primary' : ''}`}
              onClick={() => setMode('login')}
            >
              <LogIn size={16} /> Masuk
            </button>
            <button
              type="button"
              className={`btn ${mode === 'register' ? 'btn-primary' : ''}`}
              onClick={() => setMode('register')}
            >
              <UserPlus size={16} /> Daftar
            </button>
          </div>

          <form onSubmit={handleSubmit} className="stack-sm">
            {mode === 'register' && (
              <div className="field">
                <label htmlFor="profile-name">Nama Lengkap</label>
                <input
                  id="profile-name"
                  className="input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}
            <div className="field">
              <label htmlFor="profile-email">Email</label>
              <input
                id="profile-email"
                type="email"
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="profile-password">Kata Sandi</label>
              <input
                id="profile-password"
                type="password"
                className="input"
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && (
              <p style={{ color: 'var(--danger)', margin: 0, fontSize: '0.86rem' }}>{error}</p>
            )}
            <button type="submit" className="btn btn-primary" disabled={busy || !firebaseReady}>
              {mode === 'login' ? 'Masuk ke Akun' : 'Buat Akun Baru'}
            </button>
          </form>

          <button
            type="button"
            className="btn"
            onClick={handleGoogle}
            disabled={busy || !firebaseReady}
          >
            Masuk dengan Google
          </button>
        </section>
      )}
    </div>
  );
}
