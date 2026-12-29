'use client';
import { useState } from 'react';
import { categories, sources } from '@/content/skills';

// Pick a project to see which skills it used, or a skill to see where it was used.
export default function SkillsMap() {
  const [src, setSrc] = useState(null);
  const [skill, setSkill] = useState(null);
  const label = (k) => sources.find((s) => s.key === k)?.label;
  const count = (k) => categories.reduce((n, c) => n + c.items.filter(([, w]) => w.includes(k)).length, 0);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 rule-b pb-6" role="group" aria-label="Filter skills by project">
        <span className="idx">Show skills used in</span>
        <div className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={!src} onClick={() => { setSrc(null); setSkill(null); }} className={`filter ${!src ? 'is-on' : ''}`}>Everything</button>
          {sources.map((s) => (
            <button key={s.key} type="button" aria-pressed={src === s.key} onClick={() => { setSrc(src === s.key ? null : s.key); setSkill(null); }} className={`filter ${src === s.key ? 'is-on' : ''}`}>
              {s.label} <span className="opacity-60">{count(s.key)}</span>
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{src ? `Showing skills used in ${label(src)}.` : 'Showing all skills.'}</p>

      <div className="mt-2">
        {categories.map((c, i) => (
          <section key={c.name} className="grid gap-6 rule-b py-10 lg:grid-cols-12" aria-labelledby={`cat${i}`}>
            <div className="lg:col-span-4">
              <p className="idx mb-3">{String(i + 1).padStart(2, '0')}</p>
              <h2 id={`cat${i}`} className="display-sm t-3">{c.name}</h2>
              <p className="mt-2 text-[14px] muted">{c.note}</p>
            </div>
            <ul className="grid gap-px self-start bg-[color:var(--color-line)] sm:grid-cols-2 lg:col-span-8">
              {c.items.map(([name, where]) => {
                const dim = src && !where.includes(src);
                const open = skill === name;
                return (
                  <li key={name} className="bg-[color:var(--color-bg)]">
                    <button type="button" aria-expanded={open} onClick={() => setSkill(open ? null : name)}
                      className={`skill group flex w-full items-start justify-between gap-4 p-4 text-left transition-[opacity,background-color] duration-300 hover:bg-[color:var(--color-surface)] ${dim ? 'opacity-30' : ''} ${open ? 'bg-[color:var(--color-surface)]' : ''}`}>
                      <span>
                        <span className="block font-medium">{name}</span>
                        <span className={`grid transition-[grid-template-rows] duration-400 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                          <span className="overflow-hidden">
                            <span className="mono mt-2 block text-[11.5px] text-[color:var(--color-patina)]">Used in: {where.map(label).join(', ')}</span>
                          </span>
                        </span>
                      </span>
                      <span aria-hidden="true" className="mono mt-0.5 shrink-0 text-[11px] text-[color:var(--color-faint)]">{where.length}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
