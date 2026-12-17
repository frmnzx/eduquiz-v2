export type EducationLevel = 'SD' | 'SMP' | 'SMA' | 'SMK' | 'Madrasah';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type ThemeMode = 'light' | 'dark' | 'system';

export type AnimationMode = 'full' | 'min' | 'opt';

export type FontScale = 'sm' | 'md' | 'lg';

export interface SubjectItem {
  id: string;
  name: string;
  categoryId: string;
  levels: EducationLevel[];
  keywords: string[];
  color: string;
  iconName: string;
  contextNote?: string;
  hasRegionalDropdown?: boolean;
  variants?: string[];
  isPopular?: boolean;
}

export interface SubjectCategory {
  id: string;
  order: number;
  name: string;
  description: string;
  levels: EducationLevel[];
  color: string;
}

export interface TopicItem {
  id: string;
  subjectId: string;
  name: string;
  description: string;
  levels: EducationLevel[];
}

export interface Question {
  question_id: string;
  subject_id: string;
  topic_id: string;
  grade_level: string;
  difficulty: Difficulty;
  question: string;
  options: string[];
  correct_answer: number;
  explanation: string;
  created_at: string;
  content_fingerprint: string;
}

export interface GameDefinition {
  game_id: string;
  name: string;
  shortDesc: string;
  rules: string[];
  mechanics: string;
  iconName: string;
  accentColor: string;
  defaultQuestionCount: number;
  timePerQuestionSec: number | null;
  lives: number | null;
  supportsMixedSubjects: boolean;
}

export interface GameSessionResult {
  sessionId: string;
  gameId: string;
  subjectId: string;
  subjectName: string;
  level: EducationLevel;
  score: number;
  correct: number;
  total: number;
  durationSec: number;
  xpEarned: number;
  playedAt: string;
}

export interface StreakState {
  totalActiveDays: number;
  currentConsecutiveDays: number;
  multiplier: number;
  lastActiveDate: string | null;
  tier: 0 | 1 | 2 | 3 | 4;
}

export interface UserSettings {
  theme: ThemeMode;
  animationMode: AnimationMode;
  fontScale: FontScale;
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  preferredLevel: EducationLevel;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string | null;
  photoURL: string | null;
  preferredLevel: EducationLevel;
  totalXp: number;
  streak: StreakState;
}
