import { Fragment } from 'react';

// Splits text into words that rise out of their own masks.
export default function Words({ as: Tag = 'p', text, className = '', accent = [] }) {
  const words = text.split(' ');
  return (
    <Tag className={className} data-words>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Fragment key={i}><span className="w"><span className={accent.includes(i) ? 'text-[color:var(--color-accent)]' : undefined}>{w}</span></span>{i < words.length - 1 ? ' ' : ''}</Fragment>
        ))}
      </span>
    </Tag>
  );
}
