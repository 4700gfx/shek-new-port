import Link from 'next/link';

export default function ContactBand({ index = '07' }) {
  return (
    <section className="bg-[color:var(--color-light)] text-[color:var(--color-on-light)]">
      <div className="wrap flex flex-wrap items-end justify-between gap-8 py-16 sm:py-20">
        <div>
          <p className="mono text-[12px] opacity-70 mb-4">{index} / Contact</p>
          <h2 className="display h-2 max-w-[20ch]">Have a role or a project in mind? Let’s talk.</h2>
        </div>
        <Link href="/contact" className="btn btn-on-light">Start a conversation</Link>
      </div>
    </section>
  );
}
