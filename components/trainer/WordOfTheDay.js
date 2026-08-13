"use client";

import { useEffect } from "react";
import { getAllWords } from "@/lib/words/content";
import { markWordOfTheDayShown } from "@/lib/words/progress";
import WordCard from "./WordCard";

function pickWordOfTheDay(words) {
  const daysSinceEpoch = Math.floor(Date.now() / 86400000);
  return words[daysSinceEpoch % words.length];
}

export default function WordOfTheDay({ progress, setProgress, onExerciseDone }) {
  const words = getAllWords();
  const word = pickWordOfTheDay(words);

  useEffect(() => {
    setProgress((p) => markWordOfTheDayShown(p, word.id));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [word.id]);

  return (
    <div>
      <div className="eyebrow">Слово дня</div>
      <WordCard
        word={word}
        savedResults={progress.completedWords[word.id]?.exerciseResults}
        onExerciseDone={(type, score) => onExerciseDone(word.id, type, score)}
      />
    </div>
  );
}
