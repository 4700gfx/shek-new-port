import { NextResponse } from 'next/server';

const clean = (s, n) => String(s ?? '').trim().slice(0, n);
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export async function POST(req) {
  let body;
  try { body = await req.json(); } catch { return NextResponse.json({ error: 'Invalid request' }, { status: 400 }); }
  if (body.website) return NextResponse.json({ ok: true }); // honeypot: quietly drop bots

  const msg = {
    name: clean(body.name, 120), email: clean(body.email, 200), company: clean(body.company, 160) || null,
    topic: clean(body.topic, 80), message: clean(body.message, 5000),
  };
  if (!msg.name || !emailOk(msg.email) || !msg.topic || msg.message.length < 20) {
    return NextResponse.json({ error: 'Please check the form fields.' }, { status: 422 });
  }

  const url = process.env.SUPABASE_URL; const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return NextResponse.json({ error: 'Contact form is not configured.' }, { status: 503 });

  const r = await fetch(`${url.replace(/\/$/, '')}/rest/v1/contact_messages`, {
    method: 'POST',
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify(msg),
  });
  if (!r.ok) return NextResponse.json({ error: 'Could not save the message.' }, { status: 502 });
  return NextResponse.json({ ok: true });
}
