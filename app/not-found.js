import Link from 'next/link';
export const metadata = { title: 'Page not found' };
export default function NotFound() {
  return (
    <section className="relative rule-b"><div className="grid-lines" />
      <div className="wrap relative py-28">
        <p className="idx mb-6">404 / Not on the plan</p>
        <h1 className="display t-1 max-w-[16ch]">This page isn’t on the drawing.</h1>
        <div className="mt-10 flex flex-wrap gap-3"><Link href="/" className="btn btn-primary">Go home</Link><Link href="/work" className="btn btn-secondary">See the work</Link></div>
      </div>
    </section>
  );
}
