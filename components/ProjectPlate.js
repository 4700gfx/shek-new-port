// Blueprint sheet for a project, used until real screenshots are added. It shows the name and category only.
const tones = { limestone: '#d9c9a8', patina: '#8fa89b', ember: '#c4875a', basalt: '#9b9589' };

export default function ProjectPlate({ project, index = 0, size = 'md' }) {
  const c = tones[project.tone] || tones.limestone;
  const big = size === 'lg', sm = size === 'sm';
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 plate-bg" />
      <div className="absolute -right-[20%] -top-[30%] h-[90%] w-[70%] rounded-full blur-3xl" style={{ background: c, opacity: .13 }} />
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 60">
        <line x1="0" y1="44" x2="100" y2="44" stroke={c} strokeOpacity=".25" strokeWidth=".15" />
        <line x1="62" y1="0" x2="62" y2="60" stroke={c} strokeOpacity=".2" strokeWidth=".15" />
        {!sm && <circle cx="62" cy="44" r="9" fill="none" stroke={c} strokeOpacity=".3" strokeWidth=".15" />}
      </svg>
      <div className={`absolute ${sm ? 'inset-x-4 top-5' : 'inset-x-[8%] top-[16%]'}`}>
        <p className="mono text-[10px] sm:text-[11px]" style={{ color: c }}>{String(index + 1).padStart(2, '0')} / {project.category}</p>
        <p className={`display mt-2 text-[color:var(--color-ink)]/92 ${big ? 'text-[clamp(2.2rem,6vw,5rem)]' : sm ? 'text-[1.3rem]' : 'text-[clamp(1.6rem,3.2vw,2.6rem)]'}`}>{project.title}</p>
      </div>
      <div className="absolute bottom-3 left-4 right-4 flex justify-between mono text-[10px] text-[color:var(--color-faint)]">
        <span>{project.stack[0]}</span><span>{project.year}</span>
      </div>
    </div>
  );
}
