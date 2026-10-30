import { useMemo, useState } from "react";
import CheckBar from "./CheckBar";
import { seededOrder } from "@/lib/lessons/check";

const letter = (i) => String.fromCharCode(65 + i);

export default function Matching({ block, api }) {
  const { answers, checked, revealed } = api.state;
  const [selected, setSelected] = useState(null);

  // answers: { [termIndex]: definitionIndex }
  const order = useMemo(() => seededOrder(block.pairs.length, block.id), [block.pairs.length, block.id]);

  const statuses = block.pairs.map((_, t) => {
    if (answers[t] === undefined) return "empty";
    return answers[t] === t ? "correct" : "wrong";
  });
  const correct = statuses.filter((s) => s === "correct").length;
  const empty = statuses.filter((s) => s === "empty").length;

  function pickTerm(t) {
    setSelected(selected === t ? null : t);
  }

  function pickDefinition(d) {
    const owner = Object.keys(answers).find((t) => answers[t] === d);
    if (selected === null) {
      // клик по уже занятому определению снимает пару
      if (owner !== undefined) {
        const { [owner]: _removed, ...rest } = answers;
        api.setAnswers(rest);
      }
      return;
    }
    const next = { ...answers };
    if (owner !== undefined) delete next[owner];
    next[selected] = d;
    api.setAnswers(next);
    setSelected(null);
  }

  return (
    <div className="lesson-block">
      {block.title && <h2>{block.title}</h2>}
      <p className="lesson-hint">
        {block.instructions || "Click a phrase on the left, then its definition on the right. Click a used definition to undo."}
      </p>

      <div className="lesson-match">
        <div className="lesson-match-col">
          {block.pairs.map((pair, t) => {
            const state = checked && answers[t] !== undefined ? ` is-${statuses[t]}` : checked ? " is-empty" : "";
            return (
              <button
                type="button"
                key={t}
                className={`lesson-match-item${selected === t ? " is-selected" : ""}${state}`}
                onClick={() => pickTerm(t)}
              >
                <span className="lesson-match-badge">{letter(t)}</span>
                <span>
                  {pair.term}
                  {revealed && statuses[t] !== "correct" && (
                    <span className="lesson-match-answer"> → {pair.definition}</span>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        <div className="lesson-match-col">
          {order.map((d) => {
            const owner = Object.keys(answers).find((t) => answers[t] === d);
            const state =
              owner !== undefined
                ? checked
                  ? ` is-${statuses[owner]}`
                  : " is-used"
                : "";
            return (
              <button
                type="button"
                key={d}
                className={`lesson-match-item${state}`}
                onClick={() => pickDefinition(d)}
              >
                <span className="lesson-match-badge">{owner !== undefined ? letter(Number(owner)) : "·"}</span>
                <span>{block.pairs[d].definition}</span>
              </button>
            );
          })}
        </div>
      </div>

      <CheckBar
        checked={checked}
        correct={correct}
        total={block.pairs.length}
        empty={empty}
        onCheck={api.check}
        onReveal={api.reveal}
      />
    </div>
  );
}
