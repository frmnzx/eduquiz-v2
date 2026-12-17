import { NavLink, Outlet } from 'react-router-dom';
import {
  BarChart3,
  BookOpen,
  Gamepad2,
  Home,
  Moon,
  Settings,
  Sun,
  User,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const NAV_ITEMS = [
  { to: '/', label: 'Beranda', icon: Home, end: true },
  { to: '/mapel', label: 'Mapel', icon: BookOpen, end: false },
  { to: '/game', label: 'Game', icon: Gamepad2, end: false },
  { to: '/statistik', label: 'Statistik', icon: BarChart3, end: false },
  { to: '/profil', label: 'Profil', icon: User, end: false },
];

export function AppLayout() {
  const { settings, updateSettings } = useApp();

  const toggleTheme = () => {
    const next = settings.theme === 'dark' ? 'light' : 'dark';
    updateSettings({ theme: next });
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink to="/" className="topbar-brand">
          <span className="brand-mark" aria-hidden="true">E</span>
          <span>EduQuiz</span>
        </NavLink>

        <nav className="desktop-nav" aria-label="Navigasi utama">
          {NAV_ITEMS.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="row-wrap">
          <button
            type="button"
            className="btn btn-icon"
            onClick={toggleTheme}
            aria-label="Ganti tema terang atau gelap"
            title="Ganti tema"
          >
            {settings.theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <NavLink
            to="/pengaturan"
            className="btn btn-icon"
            aria-label="Pengaturan"
            title="Pengaturan"
          >
            <Settings size={18} />
          </NavLink>
        </div>
      </header>

      <main className="main-content">
        <Outlet />
      </main>

      <nav className="bottom-nav" aria-label="Navigasi bawah">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            <Icon size={20} strokeWidth={2} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
