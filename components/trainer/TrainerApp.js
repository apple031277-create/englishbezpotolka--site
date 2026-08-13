"use client";

import { useEffect, useRef, useState } from "react";
import { getAllWords } from "@/lib/words/content";
import {
  loadProgress,
  recordExerciseResult,
  computeStats,
  syncProgressToServer,
  fetchProgressFromServer,
} from "@/lib/words/progress";
import WordOfTheDay from "./WordOfTheDay";
import LearningPlan from "./LearningPlan";
import WordDatabase from "./WordDatabase";
import MyProgress from "./MyProgress";

const TABS = [
  { key: "day", label: "Слово дня" },
  { key: "plan", label: "План обучения" },
  { key: "database", label: "База слов" },
  { key: "progress", label: "Мой прогресс" },
];

export default function TrainerApp({ token, product }) {
  const [tab, setTab] = useState("day");
  const [progress, setProgress] = useState(null);
  const isFirstSync = useRef(true);

  useEffect(() => {
    const local = loadProgress();
    const hasLocalData = Object.keys(local.completedWords).length > 0;

    if (hasLocalData) {
      setProgress(local);
      return;
    }

    // Свежее устройство/очищенный кэш — пробуем восстановить бэкап по токену.
    fetchProgressFromServer(token).then((server) => {
      setProgress(server || local);
    });
  }, [token]);

  useEffect(() => {
    if (!progress) return;
    if (isFirstSync.current) {
      isFirstSync.current = false;
      return;
    }
    syncProgressToServer(token, progress);
  }, [progress, token]);

  if (!progress) {
    return <p>Загружаем прогресс…</p>;
  }

  const totalWords = getAllWords().length;
  const stats = computeStats(progress, totalWords);

  function handleExerciseDone(wordId, exerciseType, score) {
    setProgress((p) => recordExerciseResult(p, wordId, exerciseType, score));
  }

  return (
    <div>
      <div className="page-header">
        <div className="eyebrow">{product?.name || "Тренажёр"}</div>
        <h1>
          Пройдено {stats.completed} из {stats.total} слов
        </h1>
        {stats.dailyGoal > 0 && (
          <p className="lede">
            Сегодня: {stats.completedToday} из {stats.dailyGoal} — дневная цель
          </p>
        )}
      </div>

      <div className="quiz-result-need">
        Прогресс сохраняется в вашем браузере. Не очищайте кэш, чтобы не потерять прогресс —
        резервная копия по ссылке доступа восстановит его, только если браузер вообще успел её
        сохранить хотя бы раз.
      </div>

      <div className="quiz-answers" style={{ flexDirection: "row", flexWrap: "wrap", marginBottom: 24, marginTop: 20 }}>
        {TABS.map((t) => (
          <button
            key={t.key}
            className="quiz-answer-btn"
            style={{
              flex: "0 0 auto",
              padding: "8px 16px",
              borderColor: tab === t.key ? "var(--gold-bright)" : undefined,
            }}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "day" && (
        <WordOfTheDay progress={progress} setProgress={setProgress} onExerciseDone={handleExerciseDone} />
      )}
      {tab === "plan" && (
        <LearningPlan progress={progress} setProgress={setProgress} onExerciseDone={handleExerciseDone} />
      )}
      {tab === "database" && <WordDatabase progress={progress} onExerciseDone={handleExerciseDone} />}
      {tab === "progress" && <MyProgress progress={progress} setProgress={setProgress} />}

      <p className="leadmagnet-note" style={{ marginTop: 40 }}>
        Прогресс обучения хранится локально в вашем браузере и дополнительно резервируется на
        сервере по анонимному коду доступа — без email и имени, эти данные не привязаны к вашей
        личности. Не очищайте кэш браузера, чтобы не потерять локальную копию. Подробнее —{" "}
        <a href="/privacy">политика конфиденциальности</a>.
      </p>
    </div>
  );
}
