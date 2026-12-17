export interface AchievementDefinition {
  id: string;
  title: string;
  description: string;
  category: 'sesi' | 'streak' | 'skor' | 'akurasi';
}

export interface AchievementMetrics {
  totalSessions: number;
  totalXp: number;
  consecutiveDays: number;
  perfectSessions: number;
  bestScore: number;
}

export const ACHIEVEMENT_CATALOG: AchievementDefinition[] = [
  {
    id: 'first_session',
    title: 'Langkah Pertama',
    description: 'Menyelesaikan 1 sesi permainan pertama di EduQuiz.',
    category: 'sesi',
  },
  {
    id: 'five_sessions',
    title: 'Pelajar Konsisten',
    description: 'Menyelesaikan 5 sesi permainan.',
    category: 'sesi',
  },
  {
    id: 'streak_3',
    title: 'Streak 3 Hari',
    description: 'Belajar selama 3 hari berturut-turut.',
    category: 'streak',
  },
  {
    id: 'streak_7',
    title: 'Streak 7 Hari',
    description: 'Belajar selama 7 hari berturut-turut.',
    category: 'streak',
  },
  {
    id: 'perfect_score',
    title: 'Skor Sempurna',
    description: 'Menjawab 100% benar dalam satu sesi permainan.',
    category: 'akurasi',
  },
  {
    id: 'xp_500',
    title: 'Pengumpul XP',
    description: 'Mengumpulkan total 500 XP atau lebih.',
    category: 'skor',
  },
  {
    id: 'high_score_1000',
    title: 'Penakluk Tantangan',
    description: 'Meraih skor minimal 1.000 poin dalam satu sesi.',
    category: 'skor',
  },
];

export function evaluateUnlockedAchievements(metrics: AchievementMetrics): string[] {
  const unlocked: string[] = [];
  if (metrics.totalSessions >= 1) unlocked.push('first_session');
  if (metrics.totalSessions >= 5) unlocked.push('five_sessions');
  if (metrics.consecutiveDays >= 3) unlocked.push('streak_3');
  if (metrics.consecutiveDays >= 7) unlocked.push('streak_7');
  if (metrics.perfectSessions >= 1) unlocked.push('perfect_score');
  if (metrics.totalXp >= 500) unlocked.push('xp_500');
  if (metrics.bestScore >= 1000) unlocked.push('high_score_1000');
  return unlocked;
}
