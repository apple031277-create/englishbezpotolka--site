import CheckBar from "./CheckBar";
import { gapStatus } from "@/lib/lessons/check";

export default function GapFill({ block, api }) {
  const { answers, checked, revealed } = api.state;

  const statuses = block.items.map((item, i) => gapStatus(answers[i], item.answers));
  const correct = statuses.filter((s) => s === "correct").length;
  const empty = statuses.filter((s) => s === "empty").length;

  return (
    <div className="lesson-block">
      {block.title && <h2>{block.title}</h2>}
      {block.instructions && <p className="lesson-hint">{block.instructions}</p>}
      {block.bank && (
        <div className="lesson-bank">
          {block.bank.map((word) => (
            <span className="lesson-chip" key={word}>
              {word}
            </span>
          ))}
        </div>
      )}

      {block.items.map((item, i) => {
        const [before, after = ""] = item.text.split("{}");
        const longest = Math.max(...item.answers.map((a) => a.length));
        return (
          <div className="lesson-gap-item" key={i}>
            <span className="lesson-gap-num">{i + 1}</span>
            <div>
              {item.lead && <p className="lesson-gap-lead">{item.lead}</p>}
              {item.keyword && (
                <p>
                  <span className="lesson-chip lesson-chip-key">{item.keyword}</span>
                </p>
              )}
              <p className="lesson-gap-line">
                {before}
                <input
                  type="text"
                  className={`lesson-gap${checked ? ` is-${statuses[i]}` : ""}`}
                  style={{ width: `${Math.max(7, longest + 2)}ch` }}
                  value={answers[i] ?? ""}
                  onChange={(e) => api.setAnswers({ ...answers, [i]: e.target.value })}
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  aria-label={`Gap ${i + 1}`}
                />
                {after}
                {item.hint && <span className="lesson-gap-hint">({item.hint})</span>}
              </p>
              {revealed && <p className="lesson-gap-answer">✓ {item.answers.join(" / ")}</p>}
            </div>
          </div>
        );
      })}

      <CheckBar
        checked={checked}
        correct={correct}
        total={block.items.length}
        empty={empty}
        onCheck={api.check}
        onReveal={api.reveal}
      />
    </div>
  );
}
