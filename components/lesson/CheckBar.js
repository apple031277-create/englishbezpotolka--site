export default function CheckBar({ checked, correct, total, empty, onCheck, onReveal }) {
  return (
    <div className="lesson-actions">
      <button type="button" className="btn btn-primary" onClick={onCheck}>
        Check
      </button>
      <button type="button" className="btn btn-ghost" onClick={onReveal}>
        Show answers
      </button>
      {checked && (
        <span className="lesson-result" role="status">
          {correct} / {total} correct
          {empty > 0 && ` · ${empty} not answered`}
        </span>
      )}
    </div>
  );
}
