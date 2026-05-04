const KEY = 'reexist_save_v1';

export const DEFAULT_SAVE = {
  playthrough: 1,
  currentRoute: 'chibisuke',
  completedRoutes: [],
  bossDefeated: { boss1: false, boss2: false, bossAll: false },
  unlockedLogs: [1, 2, 3, 4, 5],
  playedLogs: [],
  logOrder: [],
  negationCount: 0,
  acceptedExistence: false,
  affinity: { chibisuke: 0, mirai: 0, kuro: 0 },
  no99Selected: false,
  no99Choice: null,
  no100Unlocked: false,
  flags: { neverDenied: true, allBossDefeated: false },
};

export function loadSave() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...DEFAULT_SAVE, ...JSON.parse(raw) } : structuredClone(DEFAULT_SAVE);
  } catch {
    return structuredClone(DEFAULT_SAVE);
  }
}

export function saveGame(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function resetSave() {
  localStorage.removeItem(KEY);
}
