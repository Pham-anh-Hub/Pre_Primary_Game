// ===== StorageManager.js – LocalStorage Persistence =====
const STORAGE_KEY = 'hanh_trinh_vao_lop_1_progress';

const DEFAULT_PROGRESS = {
  character: null,
  currentWorld: null,
  stars: 0,
  xp: 0,
  level: 1,
  unlockedWorlds: ['preschool_a', 'preschool_b', 'grade_1'],
  achievements: [],
  gameResults: {},    // { gameId: { played: N, correct: N, bestStars: N } }
  mathCorrect: 0,
  mathTotal: 0,
  vnCorrect: 0,
  vnTotal: 0,
  totalPlayTime: 0,   // seconds
  lastPlayed: null,
  dailyStreak: 0,
};

export default class StorageManager {
  static loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_PROGRESS };
      return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
    } catch {
      return { ...DEFAULT_PROGRESS };
    }
  }

  static saveProgress(data) {
    try {
      const merged = { ...DEFAULT_PROGRESS, ...data, lastPlayed: new Date().toISOString() };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    } catch (e) {
      console.warn('StorageManager: Could not save', e);
    }
  }

  static updateProgress(partial) {
    const current = StorageManager.loadProgress();
    StorageManager.saveProgress({ ...current, ...partial });
  }

  static addStars(count) {
    const p = StorageManager.loadProgress();
    p.stars += count;
    StorageManager.saveProgress(p);
    return p.stars;
  }

  static addXP(amount) {
    const p = StorageManager.loadProgress();
    p.xp += amount;
    p.level = Math.floor(p.xp / 100) + 1;
    // Unlock worlds based on stars
    if (p.stars >= 20 && !p.unlockedWorlds.includes('preschool_b')) {
      p.unlockedWorlds.push('preschool_b');
    }
    if (p.stars >= 50 && !p.unlockedWorlds.includes('grade_1')) {
      p.unlockedWorlds.push('grade_1');
    }
    StorageManager.saveProgress(p);
    return p;
  }

  static recordGameResult(gameId, subject, correct, total) {
    const p = StorageManager.loadProgress();
    if (!p.gameResults[gameId]) {
      p.gameResults[gameId] = { played: 0, correct: 0, bestStars: 0 };
    }
    p.gameResults[gameId].played += 1;
    p.gameResults[gameId].correct += correct;

    if (subject === 'math') {
      p.mathCorrect += correct;
      p.mathTotal += total;
    } else if (subject === 'vietnamese') {
      p.vnCorrect += correct;
      p.vnTotal += total;
    }

    StorageManager.saveProgress(p);
    return p;
  }

  static resetProgress() {
    localStorage.removeItem(STORAGE_KEY);
  }
}
