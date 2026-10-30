export default function TextBlock({ block }) {
  return (
    <div className="lesson-block">
      {block.title && <h2>{block.title}</h2>}
      {block.paragraphs?.map((text, i) => (
        <p key={i}>{text}</p>
      ))}
      {block.quote && <blockquote className="lesson-quote">{block.quote}</blockquote>}
    </div>
  );
}
