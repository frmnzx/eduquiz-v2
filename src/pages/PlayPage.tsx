import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Clock,
  Heart,
  Pause,
  Play,
  RefreshCw,
} from 'lucide-react';
import { getGameById } from '../games/registry/gameRegistry';
import {
  calculateAnswerScore,
  calculateSessionXp,
} from '../games/engines/scoring';
import {
  createSessionId,
  saveCompletedSession,
  type AnswerReviewItem,
} from '../games/engines/sessionStore';
import {
  REGIONAL_LANGUAGES,
  getPopularSubjects,
  getSubjectById,
} from '../config/subjects';
import { generateQuestions } from '../services/ai/questionGenerator';
import type { Difficulty, EducationLevel, Question } from '../types';

const DEFAULT_GRADE: Record<EducationLevel, string> = {
  SD: '5',
  SMP: '8',
  SMA: '10',
  SMK: '10',
  Madrasah: 'MTs 8',
};

export function PlayPage() {
  const { gameId = '' } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const game = getGameById(gameId);

  const subjectIdParam = searchParams.get('subject') || 'matematika-umum';
  const levelParam = (searchParams.get('level') as EducationLevel) || 'SMA';
  const level: EducationLevel = ['SD', 'SMP', 'SMA', 'SMK', 'Madrasah'].includes(levelParam)
    ? levelParam
    : 'SMA';
  const grade = searchParams.get('grade') || DEFAULT_GRADE[level];
  const difficultyParam = (searchParams.get('difficulty') as Difficulty) || 'medium';
  const difficulty: Difficulty = ['easy', 'medium', 'hard'].includes(difficultyParam)
    ? difficultyParam
    : 'medium';
  const topic = searchParams.get('topic') || 'Konsep Dasar';
  const langId = searchParams.get('lang') || '';
  const requestedCount = Math.min(
    20,
    Math.max(1, Number(searchParams.get('count')) || game?.defaultQuestionCount || 8)
  );

  const subject = subjectIdParam === 'campuran' ? null : getSubjectById(subjectIdParam);
  const regionalName =
    subject?.hasRegionalDropdown && langId
      ? REGIONAL_LANGUAGES.find((r) => r.id === langId)?.name ?? 'Bahasa Jawa'
      : undefined;

  const subjectDisplayName = game?.supportsMixedSubjects
    ? 'Campuran Mapel'
    : regionalName
      ? `${subject?.name ?? 'Bahasa Daerah'} (${regionalName})`
      : subject?.name ?? 'Matematika (Umum / Wajib)';

  const [status, setStatus] = useState<'loading' | 'playing' | 'error'>('loading');
  const [errorInfo, setErrorInfo] = useState<{ message: string; code: string } | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number | null>(game?.timePerQuestionSec ?? null);
  const [livesLeft, setLivesLeft] = useState<number | null>(game?.lives ?? null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [reviews, setReviews] = useState<AnswerReviewItem[]>([]);
  const [loadingMore, setLoadingMore] = useState(false);

  const seenFingerprintsRef = useRef<string[]>([]);
  const startedAtRef = useRef<number>(Date.now());
  const abortRef = useRef<AbortController | null>(null);

  const fetchBatch = useCallback(
    async (append: boolean) => {
      if (!game) return;
      if (abortRef.current) abortRef.current.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      if (append) setLoadingMore(true);
      else {
        setStatus('loading');
        setErrorInfo(null);
      }

      const mixedPool = getPopularSubjects(8).filter((s) => s.levels.includes(level));
      const pickedMixed =
        mixedPool[Math.floor(Math.random() * mixedPool.length)] ?? subject;

      const targetSubjectId = game.supportsMixedSubjects
        ? pickedMixed?.id ?? 'matematika-umum'
        : subject?.id ?? 'matematika-umum';

      const targetSubjectName = game.supportsMixedSubjects
        ? `Campuran Mapel (fokus ${pickedMixed?.name ?? 'Pengetahuan Umum'})`
        : subject?.name ?? 'Matematika (Umum / Wajib)';

      const res = await generateQuestions(
        {
          subjectId: targetSubjectId,
          subjectName: targetSubjectName,
          level,
          grade,
          topic: game.supportsMixedSubjects ? 'Lintas mata pelajaran' : topic,
          difficulty,
          gameType: game.game_id,
          count: game.game_id === 'time_attack_endless' ? 5 : requestedCount,
          regionalLanguage: regionalName,
          excludeFingerprints: seenFingerprintsRef.current.slice(-50),
        },
        controller.signal
      );

      if (controller.signal.aborted) return;

      if (!res.ok) {
        if (append) {
          setLoadingMore(false);
          return;
        }
        setErrorInfo({ message: res.error, code: res.code });
        setStatus('error');
        return;
      }

      const newFps = res.questions.map((q) => q.content_fingerprint);
      seenFingerprintsRef.current = [...seenFingerprintsRef.current, ...newFps];

      if (append) {
        setQuestions((prev) => [...prev, ...res.questions]);
        setLoadingMore(false);
      } else {
        setQuestions(res.questions);
        setCurrentIndex(0);
        setSelectedIndex(null);
        setTimedOut(false);
        setScore(0);
        setStreak(0);
        setCorrectCount(0);
        setReviews([]);
        setLivesLeft(game.lives ?? null);
        setTimeLeft(game.timePerQuestionSec ?? null);
        setIsPaused(false);
        startedAtRef.current = Date.now();
        setStatus('playing');
      }
    },
    [game, level, grade, topic, difficulty, requestedCount, regionalName, subject]
  );

  useEffect(() => {
    void fetchBatch(false);
    return () => {
      abortRef.current?.abort();
    };
  }, [fetchBatch]);

  const currentQuestion = questions[currentIndex];
  const hasAnswered = selectedIndex !== null || timedOut;

  const commitAnswer = useCallback(
    (choiceIndex: number | null, wasTimeout: boolean) => {
      if (!game || !currentQuestion || hasAnswered) return;
      const isCorrect = !wasTimeout && choiceIndex === currentQuestion.correct_answer;
      const nextStreak = isCorrect ? streak + 1 : 0;
      const pts = calculateAnswerScore({
        game,
        isCorrect,
        difficulty,
        currentStreak: streak,
        timeRemainingSec: timeLeft,
      });

      setSelectedIndex(choiceIndex);
      setTimedOut(wasTimeout);
      setScore((prev) => prev + pts);
      setStreak(nextStreak);
      if (isCorrect) setCorrectCount((prev) => prev + 1);
      if (!isCorrect && livesLeft !== null) {
        setLivesLeft((prev) => (prev === null ? null : Math.max(0, prev - 1)));
      }
      setReviews((prev) => [
        ...prev,
        {
          question: currentQuestion,
          selectedIndex: choiceIndex,
          isCorrect,
          timedOut: wasTimeout,
          pointsEarned: pts,
        },
      ]);
    },
    [game, currentQuestion, hasAnswered, streak, difficulty, timeLeft, livesLeft]
  );

  // Countdown timer
  useEffect(() => {
    if (
      status !== 'playing' ||
      isPaused ||
      hasAnswered ||
      !game?.timePerQuestionSec ||
      timeLeft === null
    ) {
      return;
    }

    if (timeLeft <= 0) {
      commitAnswer(null, true);
      return;
    }

    const timer = window.setTimeout(() => {
      setTimeLeft((prev) => (prev === null ? null : prev - 1));
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [status, isPaused, hasAnswered, game, timeLeft, commitAnswer]);

  const finishSession = useCallback(
    (finalReviews: AnswerReviewItem[], finalScore: number, finalCorrect: number) => {
      if (!game) return;
      const sessionId = createSessionId(game.game_id);
      const durationSec = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));
      const total = Math.max(1, finalReviews.length);
      const xpEarned = calculateSessionXp(finalScore, finalCorrect, total);

      saveCompletedSession({
        gameName: game.name,
        reviews: finalReviews,
        result: {
          sessionId,
          gameId: game.game_id,
          subjectId: game.supportsMixedSubjects ? 'campuran' : subject?.id ?? 'umum',
          subjectName: subjectDisplayName,
          level,
          score: finalScore,
          correct: finalCorrect,
          total,
          durationSec,
          xpEarned,
          playedAt: new Date().toISOString(),
        },
      });

      navigate(`/hasil/${sessionId}`, { replace: true });
    },
    [game, subject, subjectDisplayName, level, navigate]
  );

  const handleNext = () => {
    if (!game) return;
    const outOfLives = livesLeft !== null && livesLeft <= 0;
    const isLastQuestion = currentIndex + 1 >= questions.length;

    if (outOfLives) {
      finishSession(reviews, score, correctCount);
      return;
    }

    if (game.game_id === 'time_attack_endless' && isLastQuestion) {
      void fetchBatch(true).then(() => {
        setCurrentIndex((prev) => prev + 1);
        setSelectedIndex(null);
        setTimedOut(false);
        setTimeLeft(game.timePerQuestionSec ?? null);
      });
      return;
    }

    if (isLastQuestion) {
      finishSession(reviews, score, correctCount);
      return;
    }

    setCurrentIndex((prev) => prev + 1);
    setSelectedIndex(null);
    setTimedOut(false);
    setTimeLeft(game.timePerQuestionSec ?? null);
  };

  if (!game) {
    return (
      <div className="page-stack">
        <div className="card empty-state">
          <h1 className="page-title">Game tidak ditemukan</h1>
          <Link to="/game" className="btn-primary">
            Kembali ke Game Center
          </Link>
        </div>
      </div>
    );
  }

  if (status === 'loading') {
    return (
      <div className="page-stack">
        <div className="card empty-state">
          <h1 className="page-title">Menyiapkan soal AI...</h1>
          <p className="muted-sm">
            Membuat {game.game_id === 'time_attack_endless' ? 5 : requestedCount} soal{' '}
            <strong>{subjectDisplayName}</strong> ({level}) melalui Gemini API.
          </p>
        </div>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="page-stack">
        <div>
          <Link to={`/game/${game.game_id}`} className="back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Kembali</span>
          </Link>
        </div>
        <section className="card empty-state">
          <AlertTriangle size={28} style={{ color: 'var(--accent)' }} aria-hidden="true" />
          <h1 className="page-title">Soal belum dapat dimuat</h1>
          <p className="muted-sm">{errorInfo?.message}</p>
          {errorInfo?.code === 'GEMINI_KEY_MISSING' && (
            <p className="muted-sm">
              Setel environment variable <code>GEMINI_API_KEY</code> pada Netlify atau file{' '}
              <code>.env</code> lokal (tanpa prefix <code>VITE_</code>).
            </p>
          )}
          <div className="game-card-actions" style={{ width: '100%', maxWidth: 320 }}>
            <button
              type="button"
              className="btn-primary game-btn"
              onClick={() => void fetchBatch(false)}
            >
              <RefreshCw size={15} aria-hidden="true" />
              <span>Coba Lagi</span>
            </button>
            <Link to="/game" className="btn-secondary game-btn">
              Game Center
            </Link>
          </div>
        </section>
      </div>
    );
  }

  if (!currentQuestion) {
    return null;
  }

  const timerPct =
    game.timePerQuestionSec && timeLeft !== null
      ? Math.max(0, Math.min(100, (timeLeft / game.timePerQuestionSec) * 100))
      : 100;

  return (
    <div className="page-stack">
      <div className="play-topbar">
        <div className="play-status-group">
          <span className="meta-pill">
            Soal {currentIndex + 1}
            {game.game_id === 'time_attack_endless' ? '' : `/${questions.length}`}
          </span>
          <span className="meta-pill">Skor: {score}</span>
          {livesLeft !== null && (
            <span className="meta-pill lives-pill" aria-label={`Nyawa tersisa ${livesLeft}`}>
              <Heart size={13} fill="currentColor" aria-hidden="true" />
              {livesLeft}
            </span>
          )}
        </div>

        <button
          type="button"
          className="btn-secondary pause-btn"
          onClick={() => setIsPaused((p) => !p)}
          aria-pressed={isPaused}
        >
          {isPaused ? <Play size={15} /> : <Pause size={15} />}
          <span>{isPaused ? 'Lanjut' : 'Jeda'}</span>
        </button>
      </div>

      {game.timePerQuestionSec && timeLeft !== null && (
        <div className="timer-wrap" aria-label={`Sisa waktu ${timeLeft} detik`}>
          <div className="timer-bar-bg">
            <div
              className={`timer-bar-fill ${timeLeft <= 4 ? 'danger' : ''}`}
              style={{ width: `${timerPct}%` }}
            />
          </div>
          <span className={`timer-label ${timeLeft <= 4 ? 'danger' : ''}`}>
            <Clock size={14} aria-hidden="true" /> {timeLeft}s
          </span>
        </div>
      )}

      {isPaused ? (
        <section className="card empty-state">
          <h2 className="page-title">Permainan Dijeda</h2>
          <p className="muted-sm">Timer dihentikan sementara. Tekan lanjut untuk melanjutkan.</p>
          <button
            type="button"
            className="btn-primary"
            onClick={() => setIsPaused(false)}
          >
            Lanjutkan Bermain
          </button>
        </section>
      ) : (
        <section className="card question-card">
          <span className="detail-category-badge" style={{ color: game.accentColor }}>
            {game.name} · {subjectDisplayName}
          </span>
          <h1 className="question-text">{currentQuestion.question}</h1>

          <div className="options-list">
            {currentQuestion.options.map((option, idx) => {
              let stateClass = '';
              if (hasAnswered) {
                if (idx === currentQuestion.correct_answer) stateClass = 'correct';
                else if (idx === selectedIndex) stateClass = 'wrong';
                else stateClass = 'dimmed';
              }
              return (
                <button
                  key={`${currentQuestion.question_id}_${idx}`}
                  type="button"
                  disabled={hasAnswered}
                  className={`option-btn ${stateClass}`}
                  onClick={() => commitAnswer(idx, false)}
                >
                  <span className="option-letter">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="option-text">{option}</span>
                </button>
              );
            })}
          </div>

          {hasAnswered && (
            <div className="explanation-box">
              <strong>
                {timedOut
                  ? 'Waktu habis!'
                  : selectedIndex === currentQuestion.correct_answer
                    ? 'Jawaban Benar!'
                    : 'Kurang tepat.'}
              </strong>
              <p>{currentQuestion.explanation}</p>
              <button
                type="button"
                className="btn-primary action-btn"
                onClick={handleNext}
                disabled={loadingMore}
              >
                {loadingMore
                  ? 'Memuat soal berikutnya...'
                  : livesLeft !== null && livesLeft <= 0
                    ? 'Lihat Hasil'
                    : currentIndex + 1 >= questions.length &&
                        game.game_id !== 'time_attack_endless'
                      ? 'Selesai & Lihat Hasil'
                      : 'Soal Berikutnya'}
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
