"use client";

import { useState } from "react";
import { getFreeWords } from "@/lib/words/content";

const WORDS = getFreeWords();

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildQuiz(words) {
  return words.map((word) => {
    const distractors = shuffle(words.filter((w) => w.id !== word.id))
      .slice(0, 3)
      .map((w) => w.meaning);
    const options = shuffle([word.meaning, ...distractors]);
    return { word, options, correct: word.meaning };
  });
}

export default function WordsTrainer() {
  const [phase, setPhase] = useState("intro"); // intro | cards | quiz | result
  const [cardIndex, setCardIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [quiz] = useState(() => buildQuiz(WORDS));
  const [quizIndex, setQuizIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState(null);

  if (phase === "intro") {
    return (
      <div className="quiz-box quiz-intro">
        <p className="lede">
          10 слов уровня B2→C2 по теме «Эмоции и отношения» — с карточками и мини-тестом.
          Пара минут, без регистрации.
        </p>
        <button className="btn btn-primary" onClick={() => setPhase("cards")}>
          Начать
        </button>
      </div>
    );
  }

  if (phase === "cards") {
    const word = WORDS[cardIndex];
    const isLast = cardIndex + 1 === WORDS.length;

    function next() {
      if (isLast) {
        setPhase("quiz");
        return;
      }
      setCardIndex((i) => i + 1);
      setRevealed(false);
    }

    return (
      <div className="quiz-box">
        <div className="quiz-progress">
          Слово {cardIndex + 1} из {WORDS.length}
          <div className="quiz-progress-bar">
            <div
              className="quiz-progress-fill"
              style={{ width: `${((cardIndex + 1) / WORDS.length) * 100}%` }}
            />
          </div>
        </div>
        <div className="quiz-question">
          <h2>
            {word.word} <span style={{ fontWeight: 400 }}>/{word.ipa}/ ({word.pos})</span>
          </h2>
          <p className="lede">&ldquo;{word.example}&rdquo;</p>

          {!revealed && (
            <button className="btn btn-primary" onClick={() => setRevealed(true)}>
              Показать значение
            </button>
          )}

          {revealed && (
            <>
              <p>
                <strong>Значение:</strong> {word.meaning}
              </p>
              <p>
                <strong>Форма:</strong> {word.form}
              </p>
              <p>
                <strong>Коллокации:</strong> {word.collocations.join(" / ")}
              </p>
              <button className="btn btn-primary" onClick={next}>
                {isLast ? "К тесту" : "Дальше"}
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  if (phase === "quiz") {
    const item = quiz[quizIndex];

    function choose(option) {
      if (picked) return;
      setPicked(option);
      if (option === item.correct) setScore((s) => s + 1);
      setTimeout(() => {
        setPicked(null);
        if (quizIndex + 1 < quiz.length) {
          setQuizIndex((i) => i + 1);
        } else {
          setPhase("result");
        }
      }, 700);
    }

    return (
      <div className="quiz-box">
        <div className="quiz-progress">
          Вопрос {quizIndex + 1} из {quiz.length}
          <div className="quiz-progress-bar">
            <div
              className="quiz-progress-fill"
              style={{ width: `${((quizIndex + 1) / quiz.length) * 100}%` }}
            />
          </div>
        </div>
        <div className="quiz-question">
          <h2>Что значит &laquo;{item.word.word}&raquo;?</h2>
          <div className="quiz-answers">
            {item.options.map((option) => (
              <button
                key={option}
                className="quiz-answer-btn"
                onClick={() => choose(option)}
                disabled={Boolean(picked)}
                style={
                  picked && option === item.correct
                    ? { borderColor: "var(--gold-bright)" }
                    : undefined
                }
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-box">
      <div className="quiz-result-card">
        <div className="eyebrow">Результат</div>
        <h2>
          {score} из {quiz.length}
        </h2>
        <p>
          Это только первые 10 слов. Дальше — ещё 10 слов и PDF-гайд (Tripwire) или сразу
          полный тренажёр на 100 слов с сохранением прогресса.
        </p>
        <a className="btn btn-primary" href="/words#tripwire">
          Получить ещё 20 слов за 490 ₽
        </a>
      </div>
    </div>
  );
}
