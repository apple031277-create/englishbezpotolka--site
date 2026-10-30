import { useEffect, useState } from "react";

function format(total) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export default function Timer({ block }) {
  const [remaining, setRemaining] = useState(block.seconds);
  const [started, setStarted] = useState(false);
  const running = started && remaining > 0;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setRemaining((r) => Math.max(0, r - 1)), 1000);
    return () => clearInterval(id);
  }, [running]);

  function start() {
    if (remaining === 0) setRemaining(block.seconds);
    setStarted(true);
  }

  function pause() {
    setStarted(false);
  }

  function reset() {
    setStarted(false);
    setRemaining(block.seconds);
  }

  return (
    <div className="lesson-block lesson-timer">
      <div className="lesson-timer-label">{block.label}</div>
      {block.prompt && <p className="lesson-hint">{block.prompt}</p>}
      <div
        className={`lesson-timer-time${remaining === 0 ? " is-done" : ""}`}
        role="timer"
        aria-live="off"
      >
        {format(remaining)}
      </div>
      <div className="lesson-timer-buttons">
        {running ? (
          <button type="button" className="btn btn-ghost" onClick={pause}>
            Pause
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={start}>
            {started || remaining < block.seconds ? "Resume" : "Start"}
          </button>
        )}
        <button type="button" className="btn btn-ghost" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
}
