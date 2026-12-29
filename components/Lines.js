// Splits a headline into lines that rise in one at a time.
export default function Lines({ as: Tag = 'h1', lines, className = '' }) {
  return (
    <Tag className={className} data-lines>
      <span className="sr-only">{lines.join(' ')}</span>
      <span aria-hidden="true">{lines.map((l, i) => <span key={i} className="ln"><span>{l}</span></span>)}</span>
    </Tag>
  );
}
