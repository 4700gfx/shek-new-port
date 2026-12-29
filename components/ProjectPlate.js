// Drawing-sheet graphic for a project until real screenshots are added.
export default function ProjectPlate({ project, index, large = false }) {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <div className="absolute inset-0" style={{ background:
        'repeating-linear-gradient(90deg, rgba(217,201,168,.06) 0 1px, transparent 1px 32px), repeating-linear-gradient(0deg, rgba(217,201,168,.06) 0 1px, transparent 1px 32px), linear-gradient(160deg, #24211d, #171513)' }} />
      <div className="absolute inset-[9%] border border-[color:var(--color-line-strong)]">
        <div className="absolute left-0 right-0 top-0 h-7 border-b border-[color:var(--color-line-strong)] flex items-center gap-1.5 px-3">
          <i className="h-1.5 w-1.5 bg-[color:var(--color-line-strong)]" /><i className="h-1.5 w-1.5 bg-[color:var(--color-line-strong)]" /><i className="h-1.5 w-1.5 bg-[color:var(--color-line-strong)]" />
        </div>
        <div className="absolute inset-x-[8%] top-[22%]">
          <p className={`display ${large ? 'text-[clamp(2rem,6vw,4.5rem)]' : 'text-[clamp(1.6rem,3.4vw,2.6rem)]'} text-[color:var(--color-ink)]/90`}>{project.title}</p>
          <p className="mono mt-2 text-[11px] text-[color:var(--color-accent)]">{project.kind}</p>
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex justify-between mono text-[10px] text-[color:var(--color-muted)]">
          <span>Sheet {String(index + 1).padStart(2, '0')}</span><span>{project.year}</span>
        </div>
      </div>
    </div>
  );
}
