"use client";

import { useMemo, useState } from "react";
import { getAllWords, getUnits } from "@/lib/words/content";
import WordCard from "./WordCard";

export default function WordDatabase({ progress, onExerciseDone }) {
  const allWords = getAllWords();
  const units = getUnits();
  const [query, setQuery] = useState("");
  const [unitFilter, setUnitFilter] = useState("all");
  const [activeWordId, setActiveWordId] = useState(null);

  const filtered = useMemo(() => {
    return allWords.filter((w) => {
      if (unitFilter !== "all" && w.unitId !== unitFilter) return false;
      if (!query.trim()) return true;
      const q = query.trim().toLowerCase();
      return w.word.toLowerCase().includes(q) || w.meaning.toLowerCase().includes(q);
    });
  }, [allWords, unitFilter, query]);

  const activeWord = activeWordId ? allWords.find((w) => w.id === activeWordId) : null;

  if (activeWord) {
    return (
      <div>
        <button className="quiz-answer-btn" style={{ marginBottom: 16 }} onClick={() => setActiveWordId(null)}>
          ← Назад к списку
        </button>
        <WordCard
          word={activeWord}
          savedResults={progress.completedWords[activeWord.id]?.exerciseResults}
          onExerciseDone={(type, score) => onExerciseDone(activeWord.id, type, score)}
        />
      </div>
    );
  }

  return (
    <div>
      <div className="eyebrow">База слов — {allWords.length} слов</div>
      <input
        type="text"
        className="trainer-input"
        placeholder="Поиск по слову или значению"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ marginBottom: 12 }}
      />
      <div className="quiz-answers" style={{ flexDirection: "row", flexWrap: "wrap", marginBottom: 16 }}>
        <button
          className="quiz-answer-btn"
          style={{ padding: "6px 12px", fontSize: 13, borderColor: unitFilter === "all" ? "var(--gold-bright)" : undefined }}
          onClick={() => setUnitFilter("all")}
        >
          Все темы
        </button>
        {units.map((u) => (
          <button
            key={u.id}
            className="quiz-answer-btn"
            style={{ padding: "6px 12px", fontSize: 13, borderColor: unitFilter === u.id ? "var(--gold-bright)" : undefined }}
            onClick={() => setUnitFilter(u.id)}
          >
            {u.title}
          </button>
        ))}
      </div>

      <div className="quiz-answers">
        {filtered.map((w) => {
          const status = progress.completedWords[w.id]?.status;
          return (
            <button key={w.id} className="quiz-answer-btn" onClick={() => setActiveWordId(w.id)}>
              {w.word} <span style={{ opacity: 0.6 }}>— {w.unitTitle}</span>{" "}
              {status === "completed" ? "✓" : ""}
            </button>
          );
        })}
        {filtered.length === 0 && <p>Ничего не найдено.</p>}
      </div>
    </div>
  );
}
