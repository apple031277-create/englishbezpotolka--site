import { useState } from "react";

function FlipCard({ number, front, back }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      className={`lesson-flip${flipped ? " is-flipped" : ""}`}
      onClick={() => setFlipped((v) => !v)}
      aria-label={flipped ? "Show the question" : "Show the words to use"}
    >
      <span className="lesson-flip-number">{number}</span>
      {flipped ? (
        <span className="lesson-flip-back">
          {back.map((word) => (
            <span className="lesson-chip" key={word}>
              {word}
            </span>
          ))}
        </span>
      ) : (
        <span className="lesson-flip-front">{front}</span>
      )}
    </button>
  );
}

export default function FlipSet({ block }) {
  return (
    <div className="lesson-block">
      {block.title && <h2>{block.title}</h2>}
      {block.hint && <p className="lesson-hint">{block.hint}</p>}
      <div className="lesson-flip-grid">
        {block.cards.map((card, i) => (
          <FlipCard key={i} number={i + 1} front={card.front} back={card.back} />
        ))}
      </div>
    </div>
  );
}
