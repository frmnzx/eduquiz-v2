import type { Difficulty, GameDefinition } from '../../types';

const DIFFICULTY_MULTIPLIER: Record<Difficulty, number> = {
  easy: 1,
  medium: 1.25,
  hard: 1.5,
};

export interface ScoreStepInput {
  game: GameDefinition;
  isCorrect: boolean;
  difficulty: Difficulty;
  currentStreak: number;
  timeRemainingSec: number | null;
}

export function calculateAnswerScore({
  game,
  isCorrect,
  difficulty,
  currentStreak,
  timeRemainingSec,
}: ScoreStepInput): number {
  if (!isCorrect) return 0;

  const base = 100;
  const streakBonus = Math.min(currentStreak * 15, 75);

  let speedBonus = 0;
  if (game.timePerQuestionSec && timeRemainingSec !== null && timeRemainingSec > 0) {
    const ratio = Math.min(1, timeRemainingSec / game.timePerQuestionSec);
    speedBonus = Math.round(ratio * 50);
  }

  const multiplier = DIFFICULTY_MULTIPLIER[difficulty] ?? 1;
  return Math.round((base + streakBonus + speedBonus) * multiplier);
}

export function calculateSessionXp(score: number, correct: number, total: number): number {
  if (total <= 0) return 0;
  const accuracyBonus = correct === total ? 40 : Math.round((correct / total) * 20);
  return Math.max(5, Math.round(score / 10) + accuracyBonus);
}

export function calculateAccuracyPercent(correct: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((correct / total) * 100);
}
