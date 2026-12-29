'use client';
import { useState } from 'react';
import { disciplines } from '@/content/site';

// Four disciplines drawn as one system. Hover, focus or tap a node to read what it covers.
const pos = [
  { x: 50, y: 12, dir: 'col-reverse' }, { x: 88, y: 50, dir: 'right' }, { x: 50, y: 88, dir: 'col' }, { x: 12, y: 50, dir: 'left' },
];
const layout = { 'col-reverse': 'flex-col-reverse', col: 'flex-col', right: 'flex-col', left: 'flex-col' };

export default function SystemMap() {
  const [on, setOn] = useState(0);
  const d = disciplines[on];
  return (
    <figure className="relative" aria-label="How my four disciplines connect">
      <div className="relative mx-auto aspect-square w-full max-w-[520px]">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
          <defs>
            <radialGradient id="core" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#d9c9a8" stopOpacity=".22" /><stop offset="1" stopColor="#d9c9a8" stopOpacity="0" /></radialGradient>
          </defs>
          <circle cx="50" cy="50" r="30" fill="url(#core)" />
          <circle cx="50" cy="50" r="38" fill="none" stroke="#322e28" strokeWidth=".25" />
          <circle cx="50" cy="50" r="38" fill="none" stroke="#d9c9a8" strokeWidth=".35" strokeDasharray="2 3" className="orbit" />
          <circle cx="50" cy="50" r="24" fill="none" stroke="#322e28" strokeWidth=".25" />
          {pos.map((p, i) => (
            <line key={i} x1="50" y1="50" x2={p.x} y2={p.y} stroke={i === on ? '#d9c9a8' : '#4b463e'} strokeWidth={i === on ? '.45' : '.25'}
              style={{ transition: 'stroke .4s, stroke-width .4s' }} />
          ))}
          {pos.map((p, i) => pos[(i + 1) % 4] && (
            <line key={`r${i}`} x1={p.x} y1={p.y} x2={pos[(i + 1) % 4].x} y2={pos[(i + 1) % 4].y} stroke="#322e28" strokeWidth=".2" strokeDasharray=".8 1.2" />
          ))}
          <path d="M2 10V2h8M90 2h8v8M98 90v8h-8M10 98H2v-8" stroke="#4b463e" strokeWidth=".4" fill="none" />
        </svg>
        <div className="absolute left-1/2 top-1/2 grid h-[24%] w-[24%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[color:var(--color-line-strong)] bg-[color:var(--color-surface)] shadow-[var(--shadow-2)]">
          <span className="display text-[clamp(1.1rem,2.4vw,1.7rem)]">SJ</span>
        </div>
        <ul className="contents">
          {disciplines.map((x, i) => (
            <li key={x.key} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${pos[i].x}%`, top: `${pos[i].y}%` }}>
              <button type="button" aria-pressed={on === i} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)}
                className={`group flex ${layout[pos[i].dir]} items-center gap-2 p-2 transition-colors duration-300 ${on === i ? 'text-[color:var(--color-ink)]' : 'text-[color:var(--color-muted)] hover:text-[color:var(--color-ink)]'}`}>
                <span className={`block h-3 w-3 rotate-45 border transition-all duration-300 ${on === i ? 'border-[color:var(--color-accent)] bg-[color:var(--color-accent)] scale-125' : 'border-[color:var(--color-line-strong)] bg-[color:var(--color-bg)]'}`} />
                <span className="mono whitespace-nowrap bg-[color:var(--color-bg)]/80 px-1 text-[10.5px] sm:text-[11.5px]">{x.n} {x.name.split(' ')[0]}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="surface relative mx-auto mt-6 max-w-[520px] p-5" aria-live="polite">
        <p className="idx mb-1">{d.n} / {d.when}</p>
        <p className="display-sm text-[1.15rem]">{d.name}</p>
        <p className="mt-1 text-[14px] muted">{d.where}</p>
        <p className="mt-3 text-[15px] ink-2">{d.line}</p>
      </figcaption>
    </figure>
  );
}
