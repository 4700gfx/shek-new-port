import Image from 'next/image';
import { site } from '@/content/site';

// Full-width architecture band. Pass a licensed photo in `src`; without one it draws a stone-and-shadow composition.
export default function ArchBand({ src, alt = '', caption, height = 'h-[42vh] min-h-[260px] max-h-[520px]' }) {
  return (
    <section className={`relative overflow-hidden rule-b ${height}`} aria-label={alt || undefined}>
      <div data-parallax className="absolute inset-[-10%_0]">
        {src ? (
          <Image src={src} alt={alt} fill sizes="100vw" className="object-cover grayscale-[35%] brightness-[.72] contrast-[1.05]" />
        ) : (
          <div aria-hidden="true" className="h-full w-full" style={{
            background:
              'linear-gradient(112deg, #2b2824 0 28%, #1e1c19 28% 47%, #3a362f 47% 48.2%, #191714 48.2% 71%, #24211d 71% 100%),' +
              'repeating-linear-gradient(0deg, rgba(0,0,0,.28) 0 2px, transparent 2px 46px)',
            backgroundBlendMode: 'multiply',
          }} />
        )}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--color-bg)]/70 to-transparent" />
      <div className="wrap relative flex h-full items-end justify-between gap-4 pb-5">
        <span className="idx">{site.coords}</span>
        {caption && <span className="mono text-[12px] muted">{caption}</span>}
      </div>
    </section>
  );
}
