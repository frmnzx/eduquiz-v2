import { describe, expect, it } from 'vitest';
import { GAME_REGISTRY, getGameById } from '../games/registry/gameRegistry';
import {
  calculateAccuracyPercent,
  calculateAnswerScore,
  calculateSessionXp,
} from '../games/engines/scoring';
import {
  createSessionId,
  getCompletedSession,
  saveCompletedSession,
} from '../games/engines/sessionStore';

describe('Game registry & scoring (Stage 6)', () => {
  it('registers all 6 distinct game engines with unique game_id', () => {
    expect(GAME_REGISTRY).toHaveLength(6);
    const ids = GAME_REGISTRY.map((g) => g.game_id);
    expect(new Set(ids).size).toBe(6);
    expect(ids).toEqual([
      'quiz_classic',
      'time_attack_classic',
      'time_attack_survival',
      'time_attack_endless',
      'mixed_subject_quiz',
      'true_false_blitz',
    ]);
    expect(getGameById('time_attack_survival')?.lives).toBe(3);
    expect(getGameById('mixed_subject_quiz')?.supportsMixedSubjects).toBe(true);
  });

  it('calculates answer score with difficulty, streak, and speed bonuses', () => {
    const classic = getGameById('quiz_classic')!;
    const timeAttack = getGameById('time_attack_classic')!;

    expect(
      calculateAnswerScore({
        game: classic,
        isCorrect: false,
        difficulty: 'hard',
        currentStreak: 3,
        timeRemainingSec: null,
      })
    ).toBe(0);

    const classicPts = calculateAnswerScore({
      game: classic,
      isCorrect: true,
      difficulty: 'medium',
      currentStreak: 2,
      timeRemainingSec: null,
    });
    expect(classicPts).toBe(Math.round((100 + 30) * 1.25));

    const taPts = calculateAnswerScore({
      game: timeAttack,
      isCorrect: true,
      difficulty: 'easy',
      currentStreak: 0,
      timeRemainingSec: 15,
    });
    expect(taPts).toBe(150);
  });

  it('computes XP, accuracy, and stores completed session in memory', () => {
    expect(calculateAccuracyPercent(4, 5)).toBe(80);
    expect(calculateSessionXp(500, 5, 5)).toBe(90);

    const sessionId = createSessionId('quiz_classic');
    saveCompletedSession({
      gameName: 'Quiz Klasik',
      reviews: [],
      result: {
        sessionId,
        gameId: 'quiz_classic',
        subjectId: 'fisika',
        subjectName: 'Fisika',
        level: 'SMA',
        score: 500,
        correct: 5,
        total: 5,
        durationSec: 45,
        xpEarned: 90,
        playedAt: '2026-12-17T00:00:00.000Z',
      },
    });

    const loaded = getCompletedSession(sessionId);
    expect(loaded?.result.score).toBe(500);
    expect(loaded?.gameName).toBe('Quiz Klasik');
  });
});
