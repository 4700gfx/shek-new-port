'use client';
import { useState } from 'react';

const topics = ['A full-time role', 'A contract or freelance project', 'A website through 4700 GFX Studios', 'Something else'];
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Enter your name.';
  if (!emailOk(v.email)) e.email = 'Enter a full email address, like name@company.com.';
  if (!v.topic) e.topic = 'Choose what this is about.';
  if (v.message.trim().length < 20) e.message = 'Write at least 20 characters so I know how to help.';
  return e;
}

export default function ContactForm({ email }) {
  const [v, setV] = useState({ name: '', email: '', company: '', topic: '', message: '', website: '' });
  const [err, setErr] = useState({});
  const [state, setState] = useState('idle'); // idle | sending | sent | error | offline
  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); if (err[k]) setErr({ ...err, [k]: undefined }); };

  async function submit(e) {
    e.preventDefault();
    const found = validate(v); setErr(found);
    if (Object.keys(found).length) { document.getElementById(`f-${Object.keys(found)[0]}`)?.focus(); return; }
    setState('sending');
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(v) });
      if (r.ok) { setState('sent'); setV({ name: '', email: '', company: '', topic: '', message: '', website: '' }); return; }
      setState(r.status === 503 ? 'offline' : 'error');
    } catch { setState('error'); }
  }

  if (state === 'sent') return (
    <div role="status" className="border border-[color:var(--color-accent)] p-8">
      <p className="idx mb-3">Message received</p>
      <p className="display-sm t-3">Thanks. Your message is in, and I’ll reply by email.</p>
      <button type="button" className="mt-6 link-u" onClick={() => setState('idle')}>Send another message</button>
    </div>
  );

  const field = (k, label, props = {}, el = 'input') => {
    const El = el; const id = `f-${k}`;
    return (
      <div>
        <label htmlFor={id} className="mb-2 block text-[14px] muted">{label}{props.required !== false && k !== 'company' ? '' : ' (optional)'}</label>
        <El id={id} name={k} className="field" value={v[k]} onChange={set(k)} aria-invalid={!!err[k]} aria-describedby={err[k] ? `${id}-e` : undefined} {...props} />
        {err[k] && <p id={`${id}-e`} className="mt-2 text-[14px] text-[color:var(--color-error)]">{err[k]}</p>}
      </div>
    );
  };

  return (
    <form noValidate onSubmit={submit} className="space-y-6" aria-describedby="form-note">
      <div className="grid gap-6 sm:grid-cols-2">
        {field('name', 'Name', { autoComplete: 'name' })}
        {field('email', 'Email', { type: 'email', autoComplete: 'email', inputMode: 'email' })}
      </div>
      {field('company', 'Company', { autoComplete: 'organization', required: false })}
      <div>
        <label htmlFor="f-topic" className="mb-2 block text-[14px] muted">What is this about?</label>
        <select id="f-topic" name="topic" className="field" value={v.topic} onChange={set('topic')} aria-invalid={!!err.topic} aria-describedby={err.topic ? 'f-topic-e' : undefined}>
          <option value="">Choose one</option>
          {topics.map((t) => <option key={t}>{t}</option>)}
        </select>
        {err.topic && <p id="f-topic-e" className="mt-2 text-[14px] text-[color:var(--color-error)]">{err.topic}</p>}
      </div>
      {field('message', 'Message', { rows: 6 }, 'textarea')}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="f-website">Website</label>
        <input id="f-website" name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={set('website')} />
      </div>
      {(state === 'error' || state === 'offline') && (
        <p role="alert" className="border border-[color:var(--color-error)] p-4 text-[15px]">
          {state === 'offline' ? 'The form isn’t connected yet.' : 'Your message didn’t send.'} Please email me directly at{' '}
          <a className="link-u" href={`mailto:${email}`}>{email}</a>.
        </p>
      )}
      <div className="flex flex-wrap items-center gap-5">
        <button type="submit" className="btn btn-primary" disabled={state === 'sending'} aria-busy={state === 'sending'}>
          {state === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p id="form-note" className="text-[13px] muted">Your details are used only to reply to you.</p>
      </div>
    </form>
  );
}
