import { StudentProgress } from '../types/curriculum';

const STORAGE_KEY = 'exploradores_latam_progress_v1';

export const DEFAULT_PROGRESS: StudentProgress = {
  levels: {},
  games: {
    whoAmIBest: 0,
    blitzBest: 0,
    challengeBest: 0,
    challengeBestPct: 0,
  },
  soundEnabled: true,
};

export function loadProgress(): StudentProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    return {
      levels: parsed.levels ?? {},
      games: {
        whoAmIBest: parsed.games?.whoAmIBest ?? 0,
        blitzBest: parsed.games?.blitzBest ?? 0,
        challengeBest: parsed.games?.challengeBest ?? 0,
        challengeBestPct: parsed.games?.challengeBestPct ?? 0,
      },
      soundEnabled: parsed.soundEnabled ?? true,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: StudentProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetProgress(): StudentProgress {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return { ...DEFAULT_PROGRESS, levels: {}, games: { ...DEFAULT_PROGRESS.games } };
}

export function isLevelUnlocked(progress: StudentProgress, levelId: number): boolean {
  if (levelId <= 1) return true;
  return Boolean(progress.levels[levelId - 1]?.completed);
}

export function computeSummaryStats(progress: StudentProgress, totalLevels = 7) {
  let levelPoints = 0;
  let totalCorrect = 0;
  let totalAttempted = 0;
  let completedCount = 0;

  for (let id = 1; id <= totalLevels; id++) {
    const rec = progress.levels[id];
    if (rec) {
      levelPoints += rec.bestScore;
      totalCorrect += rec.bestCorrect;
      totalAttempted += rec.totalQuestions;
      if (rec.completed) completedCount++;
    }
  }

  const gamePoints =
    progress.games.whoAmIBest +
    progress.games.blitzBest +
    progress.games.challengeBest;

  const totalPoints = levelPoints + gamePoints;
  const accuracyPct =
    totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;

  const levelsToReview: number[] = [];
  for (let id = 1; id <= totalLevels; id++) {
    const rec = progress.levels[id];
    if (rec && rec.totalQuestions > 0) {
      const pct = (rec.bestCorrect / rec.totalQuestions) * 100;
      if (pct < 80) {
        levelsToReview.push(id);
      }
    }
  }

  return {
    totalPoints,
    levelPoints,
    gamePoints,
    completedCount,
    accuracyPct,
    allCompleted: completedCount >= totalLevels,
    levelsToReview,
  };
}
