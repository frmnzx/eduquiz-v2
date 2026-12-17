import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './layouts/AppLayout';
import { HomePage } from './pages/HomePage';

const SubjectsPage = lazy(() =>
  import('./pages/SubjectsPage').then((m) => ({ default: m.SubjectsPage }))
);
const SubjectDetailPage = lazy(() =>
  import('./pages/SubjectDetailPage').then((m) => ({ default: m.SubjectDetailPage }))
);
const GameCenterPage = lazy(() =>
  import('./pages/GameCenterPage').then((m) => ({ default: m.GameCenterPage }))
);
const GameDetailPage = lazy(() =>
  import('./pages/GameDetailPage').then((m) => ({ default: m.GameDetailPage }))
);
const PlayPage = lazy(() =>
  import('./pages/PlayPage').then((m) => ({ default: m.PlayPage }))
);
const ResultPage = lazy(() =>
  import('./pages/ResultPage').then((m) => ({ default: m.ResultPage }))
);
const StatsPage = lazy(() =>
  import('./pages/StatsPage').then((m) => ({ default: m.StatsPage }))
);
const HistoryPage = lazy(() =>
  import('./pages/HistoryPage').then((m) => ({ default: m.HistoryPage }))
);
const LeaderboardPage = lazy(() =>
  import('./pages/LeaderboardPage').then((m) => ({ default: m.LeaderboardPage }))
);
const AchievementsPage = lazy(() =>
  import('./pages/AchievementsPage').then((m) => ({ default: m.AchievementsPage }))
);
const ProfilePage = lazy(() =>
  import('./pages/ProfilePage').then((m) => ({ default: m.ProfilePage }))
);
const SettingsPage = lazy(() =>
  import('./pages/SettingsPage').then((m) => ({ default: m.SettingsPage }))
);

function RouteFallback() {
  return <div className="loading-box">Memuat halaman...</div>;
}

export function App() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/mapel" element={<SubjectsPage />} />
          <Route path="/mapel/:subjectId" element={<SubjectDetailPage />} />
          <Route path="/game" element={<GameCenterPage />} />
          <Route path="/game/:gameId" element={<GameDetailPage />} />
          <Route path="/play/:gameId" element={<PlayPage />} />
          <Route path="/hasil/:sessionId" element={<ResultPage />} />
          <Route path="/statistik" element={<StatsPage />} />
          <Route path="/riwayat" element={<HistoryPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/pencapaian" element={<AchievementsPage />} />
          <Route path="/profil" element={<ProfilePage />} />
          <Route path="/pengaturan" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
