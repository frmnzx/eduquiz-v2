import type { StreakState } from '../../types';

export function createEmptyStreak(): StreakState {
  return {
    totalActiveDays: 0,
    currentConsecutiveDays: 0,
    multiplier: 1,
    lastActiveDate: null,
    tier: 0,
  };
}

export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function dayDiff(fromDateKey: string, toDateKey: string): number {
  const [fy, fm, fd] = fromDateKey.split('-').map(Number);
  const [ty, tm, td] = toDateKey.split('-').map(Number);
  const fromUtc = Date.UTC(fy, fm - 1, fd);
  const toUtc = Date.UTC(ty, tm - 1, td);
  return Math.round((toUtc - fromUtc) / 86_400_000);
}

export function computeStreakTier(consecutiveDays: number): 0 | 1 | 2 | 3 | 4 {
  if (consecutiveDays >= 30) return 4;
  if (consecutiveDays >= 14) return 3;
  if (consecutiveDays >= 7) return 2;
  if (consecutiveDays >= 3) return 1;
  return 0;
}

export function computeStreakMultiplier(consecutiveDays: number): number {
  if (consecutiveDays >= 30) return 2;
  if (consecutiveDays >= 14) return 1.5;
  if (consecutiveDays >= 7) return 1.25;
  if (consecutiveDays >= 3) return 1.1;
  return 1;
}

export function updateStreakOnActivity(
  current: StreakState | null | undefined,
  dateKey: string = getLocalDateKey()
): StreakState {
  const base = current ?? createEmptyStreak();

  if (!base.lastActiveDate) {
    return {
      totalActiveDays: 1,
      currentConsecutiveDays: 1,
      multiplier: computeStreakMultiplier(1),
      lastActiveDate: dateKey,
      tier: computeStreakTier(1),
    };
  }

  const diff = dayDiff(base.lastActiveDate, dateKey);
  if (diff <= 0) {
    return base;
  }

  const nextConsecutive = diff === 1 ? base.currentConsecutiveDays + 1 : 1;
  const nextTotal = base.totalActiveDays + 1;

  return {
    totalActiveDays: nextTotal,
    currentConsecutiveDays: nextConsecutive,
    multiplier: computeStreakMultiplier(nextConsecutive),
    lastActiveDate: dateKey,
    tier: computeStreakTier(nextConsecutive),
  };
}
