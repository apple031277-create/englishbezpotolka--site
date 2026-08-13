"use client";

import { useState } from "react";
import { getUnits, getAllWords } from "@/lib/words/content";
import { setCurrentUnit } from "@/lib/words/progress";
import WordCard from "./WordCard";

export default function LearningPlan({ progress, setProgress, onExerciseDone }) {
  const units = getUnits();
  const allWords = getAllWords();
  const [openUnitIndex, setOpenUnitIndex] = useState(progress.learningPlan.currentUnitIndex);
  const [activeWordId, setActiveWordId] = useState(null);

  const activeWord = activeWordId ? allWords.find((w) => w.id === activeWordId) : null;

  function openUnit(i) {
    setOpenUnitIndex(i);
    setActiveWordId(null);
    setProgress((p) => setCurrentUnit(p, i, p.learningPlan.completedUnits.includes(i)));
  }

  if (activeWord) {
    return (
      <div>
        <button className="quiz-answer-btn" style={{ marginBottom: 16 }} onClick={() => setActiveWordId(null)}>
          ← Назад к юниту
        </button>
        <WordCard
          word={activeWord}
          savedResults={progress.completedWords[activeWord.id]?.exerciseResults}
          onExerciseDone={(type, score) => onExerciseDone(activeWord.id, type, score)}
        />
      </div>
    );
  }

  const unit = units[openUnitIndex];
  const unitWords = allWords.filter((w) => w.unitId === unit.id);
  const unitCompletedCount = unitWords.filter(
    (w) => progress.completedWords[w.id]?.status === "completed"
  ).length;
  const unitFullyDone = unitCompletedCount === unitWords.length;

  return (
    <div>
      <div className="eyebrow">План обучения — {units.length} юнитов</div>
      <div className="quiz-answers" style={{ flexDirection: "row", flexWrap: "wrap", marginBottom: 20 }}>
        {units.map((u, i) => {
          const isDone = progress.learningPlan.completedUnits.includes(i);
          return (
            <button
              key={u.id}
              className="quiz-answer-btn"
              style={{
                flex: "0 0 auto",
                padding: "8px 14px",
                borderColor: i === openUnitIndex ? "var(--gold-bright)" : undefined,
                opacity: isDone ? 1 : 0.85,
              }}
              onClick={() => openUnit(i)}
            >
              {i + 1}. {u.title} {isDone ? "✓" : ""}
            </button>
          );
        })}
      </div>

      <h2>{unit.title}</h2>
      <p className="lede">
        {unitCompletedCount} из {unitWords.length} слов пройдено
        {unitFullyDone && !progress.learningPlan.completedUnits.includes(openUnitIndex)
          ? " — юнит завершён!"
          : ""}
      </p>
      <div className="quiz-answers">
        {unitWords.map((w) => {
          const status = progress.completedWords[w.id]?.status;
          return (
            <button key={w.id} className="quiz-answer-btn" onClick={() => setActiveWordId(w.id)}>
              {w.word} {status === "completed" ? "✓" : status === "in_progress" ? "…" : ""}
            </button>
          );
        })}
      </div>
    </div>
  );
}
