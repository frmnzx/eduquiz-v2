import { describe, expect, it } from 'vitest';
import {
  createEmptyStreak,
  updateStreakOnActivity,
} from '../features/streak/streakEngine';
import { evaluateUnlockedAchievements } from '../features/achievements/achievements';

describe('Streak & achievements (Stage 7)', () => {
  it('tracks consecutive days, same-day idempotency, resets, and tiers', () => {
    const empty = createEmptyStreak();
    const day1 = updateStreakOnActivity(empty, '2026-12-10');
    expect(day1.currentConsecutiveDays).toBe(1);
    expect(day1.totalActiveDays).toBe(1);
    expect(day1.tier).toBe(0);

    // Same day should not increment
    const sameDay = updateStreakOnActivity(day1, '2026-12-10');
    expect(sameDay.currentConsecutiveDays).toBe(1);
    expect(sameDay.totalActiveDays).toBe(1);

    // Consecutive days
    const day2 = updateStreakOnActivity(day1, '2026-12-11');
    const day3 = updateStreakOnActivity(day2, '2026-12-12');
    expect(day3.currentConsecutiveDays).toBe(3);
    expect(day3.totalActiveDays).toBe(3);
    expect(day3.tier).toBe(1);
    expect(day3.multiplier).toBe(1.1);

    // Gap resets consecutive days but preserves totalActiveDays
    const afterGap = updateStreakOnActivity(day3, '2026-12-20');
    expect(afterGap.currentConsecutiveDays).toBe(1);
    expect(afterGap.totalActiveDays).toBe(4);
    expect(afterGap.tier).toBe(0);
  });

  it('evaluates unlocked achievements accurately', () => {
    const unlocked = evaluateUnlockedAchievements({
      totalSessions: 5,
      totalXp: 520,
      consecutiveDays: 3,
      perfectSessions: 1,
      bestScore: 1050,
    });
    expect(unlocked).toEqual([
      'first_session',
      'five_sessions',
      'streak_3',
      'perfect_score',
      'xp_500',
      'high_score_1000',
    ]);
  });
});
