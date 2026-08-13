"use client";

import { useRef } from "react";
import { getAllWords } from "@/lib/words/content";
import {
  computeStats,
  exportProgress,
  importProgressFile,
  emptyProgress,
  setDailyGoal,
} from "@/lib/words/progress";

export default function MyProgress({ progress, setProgress }) {
  const fileInputRef = useRef(null);
  const totalWords = getAllWords().length;
  const stats = computeStats(progress, totalWords);
  const completedEntries = Object.entries(progress.completedWords).filter(
    ([, w]) => w.status === "completed"
  );

  async function handleImport(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const next = await importProgressFile(file);
    setProgress(next);
    e.target.value = "";
  }

  function handleReset() {
    if (!window.confirm("Сбросить весь прогресс? Это нельзя отменить.")) return;
    const next = emptyProgress();
    setProgress(next);
  }

  return (
    <div>
      <div className="eyebrow">Мой прогресс</div>
      <div className="quiz-result-card">
        <h2>
          {stats.completed} из {stats.total} слов
        </h2>
        <p>
          Средний балл: {stats.averageScore ?? "—"} · Дней подряд: {stats.streak} · Сегодня:{" "}
          {stats.completedToday} из {stats.dailyGoal}
        </p>
      </div>

      <h3 style={{ marginTop: 24 }}>Дневная цель</h3>
      <label htmlFor="daily-goal">Сколько слов в день — цель</label>
      <input
        id="daily-goal"
        type="number"
        min={1}
        max={100}
        className="trainer-input"
        style={{ maxWidth: 120 }}
        value={progress.settings.dailyGoal}
        onChange={(e) => {
          const value = Math.max(1, Math.min(100, Number(e.target.value) || 1));
          setProgress((p) => setDailyGoal(p, value));
        }}
      />

      <h3 style={{ marginTop: 24 }}>Пройденные слова</h3>
      {completedEntries.length === 0 && <p className="lede">Пока ничего не пройдено.</p>}
      <ul>
        {completedEntries.map(([wordId, w]) => (
          <li key={wordId}>
            {wordId} — {w.score} баллов
          </li>
        ))}
      </ul>

      <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
        <button className="btn btn-primary" onClick={() => exportProgress(progress)}>
          Экспортировать прогресс
        </button>
        <button className="btn btn-primary" onClick={() => fileInputRef.current?.click()}>
          Импортировать прогресс
        </button>
        <input
          type="file"
          accept="application/json"
          ref={fileInputRef}
          onChange={handleImport}
          style={{ display: "none" }}
        />
        <button className="quiz-answer-btn" onClick={handleReset}>
          Сбросить прогресс
        </button>
      </div>
    </div>
  );
}
