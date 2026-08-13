const STORAGE_KEY = "wordsTrainerProgress";

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

export function emptyProgress() {
  return {
    completedWords: {},
    learningPlan: { currentUnitIndex: 0, completedUnits: [] },
    wordOfTheDay: { lastShown: null, history: [] },
    streak: { count: 0, lastActiveDate: null },
    settings: { dailyGoal: 5 },
  };
}

// Минимальная защита от битого/чужого JSON (импорт файла, бэкап с сервера)
// — не даём кривой форме уронить рендер на Object.values/.every и т.п.
function sanitizeProgress(raw) {
  const base = emptyProgress();
  if (!raw || typeof raw !== "object") return base;

  const completedWords =
    raw.completedWords && typeof raw.completedWords === "object" ? raw.completedWords : base.completedWords;
  const learningPlan =
    raw.learningPlan && typeof raw.learningPlan === "object"
      ? { ...base.learningPlan, ...raw.learningPlan }
      : base.learningPlan;
  const wordOfTheDay =
    raw.wordOfTheDay && typeof raw.wordOfTheDay === "object"
      ? { ...base.wordOfTheDay, ...raw.wordOfTheDay }
      : base.wordOfTheDay;
  const streak =
    raw.streak && typeof raw.streak === "object" ? { ...base.streak, ...raw.streak } : base.streak;
  const settings =
    raw.settings && typeof raw.settings === "object" ? { ...base.settings, ...raw.settings } : base.settings;

  return { completedWords, learningPlan, wordOfTheDay, streak, settings };
}

export function loadProgress() {
  if (typeof window === "undefined") return emptyProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress();
    return sanitizeProgress(JSON.parse(raw));
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(progress) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function bumpStreak(progress) {
  const today = todayStr();
  const { lastActiveDate, count } = progress.streak;
  if (lastActiveDate === today) return progress.streak;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  const nextCount = lastActiveDate === yesterday ? count + 1 : 1;
  return { count: nextCount, lastActiveDate: today };
}

// exerciseType: "fillGap" | "multipleChoice" | "rewriting"
export function recordExerciseResult(progress, wordId, exerciseType, score) {
  const prevWord = progress.completedWords[wordId] || {
    status: "in_progress",
    exerciseResults: {},
  };
  const exerciseResults = { ...prevWord.exerciseResults, [exerciseType]: score };
  const scores = Object.values(exerciseResults);
  const allDone = ["fillGap", "multipleChoice", "rewriting"].every((k) => k in exerciseResults);
  const avg = Math.round(scores.reduce((s, v) => s + v, 0) / scores.length);

  const nextWord = {
    status: allDone ? "completed" : "in_progress",
    score: avg,
    completedAt: allDone ? new Date().toISOString() : prevWord.completedAt || null,
    exerciseResults,
  };

  const next = {
    ...progress,
    completedWords: { ...progress.completedWords, [wordId]: nextWord },
    streak: bumpStreak(progress),
  };
  saveProgress(next);
  return next;
}

export function markWordOfTheDayShown(progress, wordId) {
  const today = todayStr();
  if (progress.wordOfTheDay.lastShown === today) return progress;
  const next = {
    ...progress,
    wordOfTheDay: {
      lastShown: today,
      history: [...progress.wordOfTheDay.history, wordId].slice(-30),
    },
  };
  saveProgress(next);
  return next;
}

export function setCurrentUnit(progress, unitIndex, completed) {
  const next = {
    ...progress,
    learningPlan: {
      currentUnitIndex: unitIndex,
      completedUnits: completed
        ? [...new Set([...progress.learningPlan.completedUnits, unitIndex])]
        : progress.learningPlan.completedUnits,
    },
  };
  saveProgress(next);
  return next;
}

export function computeStats(progress, totalWords) {
  const entries = Object.values(progress.completedWords);
  const completedEntries = entries.filter((w) => w.status === "completed");
  const completed = completedEntries.length;
  const scores = completedEntries.map((w) => w.score);
  const averageScore = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
  const today = todayStr();
  const completedToday = completedEntries.filter((w) => w.completedAt?.slice(0, 10) === today).length;
  return {
    completed,
    total: totalWords,
    averageScore,
    streak: progress.streak.count,
    completedToday,
    dailyGoal: progress.settings.dailyGoal,
  };
}

export function setDailyGoal(progress, dailyGoal) {
  const next = { ...progress, settings: { ...progress.settings, dailyGoal } };
  saveProgress(next);
  return next;
}

export function exportProgress(progress) {
  const blob = new Blob([JSON.stringify(progress, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `words-progress-${todayStr()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export async function importProgressFile(file) {
  const text = await file.text();
  const parsed = JSON.parse(text); // бросит понятную ошибку, если файл не JSON
  const next = sanitizeProgress(parsed);
  saveProgress(next);
  return next;
}

// Бэкап по токену — без email/имени, см. D:\ClaudeShared\plans\словарная-платформа-тарифы.md
export async function syncProgressToServer(token, progress) {
  try {
    await fetch("/api/words/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, data: progress }),
    });
  } catch {
    // Бэкап best-effort — localStorage остаётся источником истины на клиенте.
  }
}

export async function fetchProgressFromServer(token) {
  try {
    const res = await fetch(`/api/words/progress?token=${encodeURIComponent(token)}`);
    if (!res.ok) return null;
    const { data } = await res.json();
    return data ? sanitizeProgress(data) : null;
  } catch {
    return null;
  }
}
