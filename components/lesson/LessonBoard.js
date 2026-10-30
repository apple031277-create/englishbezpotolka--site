"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import TextBlock from "./TextBlock";
import FlipSet from "./FlipSet";
import Timer from "./Timer";
import Quiz from "./Quiz";
import GapFill from "./GapFill";
import Matching from "./Matching";
import VocabTable from "./VocabTable";
import { buildAnswersText, parseStoredState } from "@/lib/lessons/state";
import { isUnavailable, readRaw, removeRaw, subscribe, writeRaw } from "@/lib/lessons/storage";

const SCALES = [0.9, 1, 1.15, 1.3, 1.5];
const DEFAULT_SCALE_INDEX = 1;

const BLOCKS = {
  text: TextBlock,
  flipset: FlipSet,
  timer: Timer,
  quiz: Quiz,
  gapfill: GapFill,
  matching: Matching,
  vocab: VocabTable,
};

const EMPTY = { answers: {}, checked: false, revealed: false };

export default function LessonBoard({ lesson }) {
  const storageKey = `lesson:${lesson.slug}:v1`;
  const [scaleIndex, setScaleIndex] = useState(DEFAULT_SCALE_INDEX);
  const [confirmingReset, setConfirmingReset] = useState(false);
  // Смена ключа заново монтирует блоки: сбрасываются и перевёрнутые карточки, и таймеры
  const [resetCount, setResetCount] = useState(0);

  // На сервере и при гидратации ответов нет (null), в браузере подставляются сохранённые
  const raw = useSyncExternalStore(subscribe, () => readRaw(storageKey), () => null);
  const storageBlocked = useSyncExternalStore(subscribe, isUnavailable, () => false);
  // Ответы по блокам: { [blockId]: { answers, checked, revealed } }
  const blockState = useMemo(() => (raw ? parseStoredState(raw, lesson) : {}), [raw, lesson]);

  function apiFor(id) {
    const patch = (change) => {
      // читаем свежее значение, а не из замыкания: два быстрых клика не затрут друг друга
      const current = parseStoredState(readRaw(storageKey) ?? "", lesson);
      writeRaw(storageKey, JSON.stringify({ ...current, [id]: { ...(current[id] || EMPTY), ...change } }));
    };
    return {
      state: blockState[id] || EMPTY,
      // правка ответа сбрасывает проверку: Check нужно нажать заново
      setAnswers: (answers) => patch({ answers, checked: false, revealed: false }),
      check: () => patch({ checked: true }),
      reveal: () => patch({ checked: true, revealed: true }),
    };
  }

  function resetLesson() {
    removeRaw(storageKey);
    setResetCount((n) => n + 1);
    setConfirmingReset(false);
  }

  function downloadAnswers() {
    const text = "﻿" + buildAnswersText(lesson, blockState);
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `${lesson.slug}-answers.txt`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="lesson-board" style={{ "--lesson-scale": SCALES[scaleIndex] }}>
      <div className="lesson-tools">
        <div className="lesson-tools-group">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setScaleIndex((i) => Math.max(0, i - 1))}
            disabled={scaleIndex === 0}
            aria-label="Smaller text"
          >
            A−
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setScaleIndex((i) => Math.min(SCALES.length - 1, i + 1))}
            disabled={scaleIndex === SCALES.length - 1}
            aria-label="Larger text"
          >
            A+
          </button>
        </div>
        <div className="lesson-tools-group">
          <button type="button" className="btn btn-ghost" onClick={downloadAnswers}>
            Download answers
          </button>
          {confirmingReset ? (
            <>
              <span className="lesson-tools-confirm">Clear all answers?</span>
              <button type="button" className="btn btn-primary" onClick={resetLesson}>
                Yes, reset
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => setConfirmingReset(false)}>
                Cancel
              </button>
            </>
          ) : (
            <button type="button" className="btn btn-ghost" onClick={() => setConfirmingReset(true)}>
              Reset lesson
            </button>
          )}
        </div>
      </div>

      {storageBlocked && (
        <p className="lesson-storage-warning" role="alert">
          This browser is blocking storage, so answers will not be saved if you refresh the page.
        </p>
      )}

      <div key={resetCount}>
        {lesson.blocks.map((block, i) => {
          const Block = BLOCKS[block.type];
          return Block ? <Block block={block} api={block.id ? apiFor(block.id) : null} key={block.id || i} /> : null;
        })}
      </div>
    </div>
  );
}
