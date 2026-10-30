import CheckBar from "./CheckBar";

const LETTERS = "ABCDEFGH";

export default function Quiz({ block, api }) {
  const { answers, checked, revealed } = api.state;

  const statuses = block.questions.map((q, i) => {
    const picked = answers[i];
    if (picked === undefined) return "empty";
    return picked === q.answer ? "correct" : "wrong";
  });
  const correct = statuses.filter((s) => s === "correct").length;
  const empty = statuses.filter((s) => s === "empty").length;

  return (
    <div className="lesson-block">
      {block.title && <h2>{block.title}</h2>}
      {block.instructions && <p className="lesson-hint">{block.instructions}</p>}

      {block.questions.map((q, i) => (
        <fieldset className={`lesson-q${checked && statuses[i] === "empty" ? " is-empty" : ""}`} key={i}>
          <legend>
            {i + 1}. {q.prompt}
          </legend>
          {q.options.map((option, j) => {
            const picked = answers[i] === j;
            let state = "";
            if (checked && picked) state = statuses[i] === "correct" ? " is-correct" : " is-wrong";
            if (revealed && j === q.answer) state = " is-correct";
            return (
              <label className={`lesson-opt${picked ? " is-picked" : ""}${state}`} key={j}>
                <input
                  type="radio"
                  name={`${block.id}-${i}`}
                  checked={picked}
                  onChange={() => api.setAnswers({ ...answers, [i]: j })}
                />
                <span className="lesson-opt-letter">{LETTERS[j]}</span>
                <span>{option}</span>
              </label>
            );
          })}
        </fieldset>
      ))}

      <CheckBar
        checked={checked}
        correct={correct}
        total={block.questions.length}
        empty={empty}
        onCheck={api.check}
        onReveal={api.reveal}
      />
    </div>
  );
}
