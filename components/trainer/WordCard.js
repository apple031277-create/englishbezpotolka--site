"use client";

import { useMemo, useState } from "react";
import { getAllWords } from "@/lib/words/content";

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function gapSentence(word) {
  const re = new RegExp(word.word, "i");
  return word.example.replace(re, "_____");
}

function FillGap({ word, onDone }) {
  const [value, setValue] = useState("");
  const [result, setResult] = useState(null); // null | "correct" | "wrong"

  function check(e) {
    e.preventDefault();
    const ok = value.trim().toLowerCase() === word.word.toLowerCase();
    setResult(ok ? "correct" : "wrong");
    onDone(ok ? 100 : 0);
  }

  return (
    <form onSubmit={check}>
      <p>{gapSentence(word)}</p>
      <input
        type="text"
        className="trainer-input"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        disabled={Boolean(result)}
        placeholder="Впишите слово"
      />
      {!result && (
        <button className="btn btn-primary" type="submit">
          Проверить
        </button>
      )}
      {result === "correct" && <p className="leadmagnet-status">Верно!</p>}
      {result === "wrong" && (
        <p className="leadmagnet-status err">Правильный ответ: {word.word}</p>
      )}
    </form>
  );
}

function MultipleChoice({ word, onDone }) {
  const [options] = useState(() => {
    const others = shuffle(getAllWords().filter((w) => w.id !== word.id)).slice(0, 3);
    return shuffle([word.meaning, ...others.map((w) => w.meaning)]);
  });
  const [picked, setPicked] = useState(null);

  function choose(option) {
    if (picked) return;
    setPicked(option);
    onDone(option === word.meaning ? 100 : 0);
  }

  return (
    <div className="quiz-answers">
      {options.map((option) => (
        <button
          key={option}
          className="quiz-answer-btn"
          onClick={() => choose(option)}
          disabled={Boolean(picked)}
          style={picked && option === word.meaning ? { borderColor: "var(--gold-bright)" } : undefined}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

function Rewriting({ word, onDone }) {
  const [text, setText] = useState("");
  const [revealed, setRevealed] = useState(false);

  return (
    <div>
      <p>
        Напишите своё предложение со словом «{word.word}» ({word.meaning}).
      </p>
      <textarea
        rows={2}
        className="trainer-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      {!revealed && (
        <button
          className="btn btn-primary"
          onClick={() => setRevealed(true)}
          disabled={!text.trim()}
        >
          Показать пример для сравнения
        </button>
      )}
      {revealed && (
        <>
          <p>
            <strong>Пример:</strong> &ldquo;{word.example}&rdquo;
          </p>
          <button className="btn btn-primary" onClick={() => onDone(100)}>
            Отметить выполненным
          </button>
        </>
      )}
    </div>
  );
}

const EXERCISES = [
  { key: "fillGap", label: "Впишите слово", Component: FillGap },
  { key: "multipleChoice", label: "Выберите значение", Component: MultipleChoice },
  { key: "rewriting", label: "Составьте предложение", Component: Rewriting },
];

export default function WordCard({ word, savedResults, onExerciseDone }) {
  const [step, setStep] = useState(0);
  const exercise = EXERCISES[step];
  const done = savedResults?.[exercise?.key] !== undefined;

  const allDone = useMemo(
    () => EXERCISES.every((ex) => savedResults?.[ex.key] !== undefined),
    [savedResults]
  );

  return (
    <div className="wb-card">
      <h2>
        {word.word} <span style={{ fontWeight: 400 }}>/{word.ipa}/ ({word.pos})</span>
      </h2>
      <p className="lede">&ldquo;{word.example}&rdquo;</p>
      <p>
        <strong>Значение:</strong> {word.meaning}
      </p>
      <p>
        <strong>Форма:</strong> {word.form}
      </p>
      <p>
        <strong>Семья слова:</strong> {word.family}
      </p>
      <p>
        <strong>Коллокации:</strong> {word.collocations.join(" / ")}
      </p>

      <hr />

      {!allDone && exercise && (
        <div>
          <h3>{exercise.label}</h3>
          {done ? (
            <p className="leadmagnet-status">Уже выполнено ({savedResults[exercise.key]} баллов).</p>
          ) : (
            <exercise.Component
              key={word.id + exercise.key}
              word={word}
              onDone={(score) => onExerciseDone(exercise.key, score)}
            />
          )}
          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
            {EXERCISES.map((ex, i) => (
              <button
                key={ex.key}
                className="quiz-answer-btn"
                style={{ padding: "6px 12px", fontSize: 13 }}
                onClick={() => setStep(i)}
              >
                {i + 1}. {ex.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {allDone && <p className="leadmagnet-status">Слово пройдено полностью.</p>}
    </div>
  );
}
