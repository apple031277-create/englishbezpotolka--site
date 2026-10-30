function Example({ text, mark }) {
  const i = mark ? text.indexOf(mark) : -1;
  if (i === -1) return text;
  return (
    <>
      {text.slice(0, i)}
      <mark className="lesson-mark">{mark}</mark>
      {text.slice(i + mark.length)}
    </>
  );
}

export default function VocabTable({ block }) {
  return (
    <div className="lesson-block">
      {block.title && <h2>{block.title}</h2>}
      {block.items.map((item) => (
        <div className="lesson-vocab-item" key={item.phrase}>
          <div className="lesson-vocab-phrase">{item.phrase}</div>
          <div className="lesson-vocab-def">{item.definition}</div>
          <blockquote className="lesson-vocab-example">
            “<Example text={item.example} mark={item.mark} />”
          </blockquote>
        </div>
      ))}
    </div>
  );
}
